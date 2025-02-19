const CryptoJS = require("crypto-js");
const { Router } = require("express");
const { validate } = require("express-validation");

const userMiddleware = require("./user.middleware");
const { generateAccessToken } = require("../../jwt/index");

const { DynamoDB } = require("../../aws");
const { formatDate } = require("../../utils");
const emailModule = require("../../email");

const router = Router();

const TABLE_NAME = "icon-dapp-users";

router.get(
  "/user",
  validate(userMiddleware.emailMiddleware),
  async (req, res) => {
    try {
      const email = req.query.email;

      const user = await DynamoDB.getItem({
        TableName: TABLE_NAME,
        Key: {
          email: { S: email },
        },
      }).promise();

      const userItem = user?.Item;

      res.send({
        address: userItem?.address?.S,
        kycVerified: userItem?.kycVerified?.S,
        passwordStatus: !!userItem?.password?.S,
        twitter: userItem?.twitter?.S,
        facebook: userItem?.facebook?.S,
        linkedin: userItem?.linkedin?.S,
        tiktok: userItem?.tiktok?.S,
        acc_status: userItem?.acc_status?.S,
        expired_date: userItem?.expired_date?.S,
      });
    } catch (err) {
      console.error(err);
      res.send({ err });
    }
  }
);

router.post(
  "/user/verify-code",
  validate(userMiddleware.emailBodyMiddleware),
  async (req, res) => {
    try {
      const email = req.body.email;

      const pin_code = Math.floor(1000 + Math.random() * 9000).toString();
      const pin_code_created = formatDate(new Date());

      const user = await DynamoDB.getItem({
        TableName: TABLE_NAME,
        Key: {
          email: { S: email },
        },
      }).promise();

      const userItem = user?.Item;
      const address = userItem?.address?.S;

      if (!address) {
        res.send({
          result: "email_error",
        });
      }

      const emailSent = await emailModule.send({
        email,
        title: "ICON DAPP Reset Password",
        content: `Your confirmation code is ${pin_code}`,
      });

      const param = {
        TableName: TABLE_NAME,
        Key: {
          email: { S: email },
        },
        UpdateExpression:
          "set pin_code = :pin_code, pin_code_created = :pin_code_created",
        ExpressionAttributeValues: {
          ":pin_code": {
            S: pin_code,
          },
          ":pin_code_created": {
            S: pin_code_created,
          },
        },
        ReturnValues: "ALL_NEW",
      };

      DynamoDB.updateItem(param, async (err) => {
        if (err) {
          console.log(err);
          res.send({ err });
        } else {
          res.send({ result: "success", emailSent });
        }
      });
    } catch (err) {
      console.error(err);
      res.send({ err });
    }
  }
);

router.post(
  "/user/password",
  validate(userMiddleware.setPasswordMiddleware),
  async (req, res) => {
    try {
      const email = req.body.email;
      const password = req.body.password;
      const verifyCode = req.body.verifyCode;

      const user = await DynamoDB.getItem({
        TableName: TABLE_NAME,
        Key: {
          email: { S: email },
        },
      }).promise();

      const userItem = user?.Item;
      const pin_code = userItem?.pin_code?.S;

      if (pin_code !== verifyCode) {
        return res.send({
          result: "verify_code_error",
        });
      }

      const param = {
        TableName: TABLE_NAME,
        Key: {
          email: { S: email },
        },
        UpdateExpression: "set password = :password, pin_code = :pin_code",
        ExpressionAttributeValues: {
          ":pin_code": {
            S: "",
          },
          ":password": {
            S: CryptoJS.SHA256(password).toString(),
          },
        },
        ReturnValues: "ALL_NEW",
      };

      DynamoDB.updateItem(param, async (err) => {
        if (err) {
          console.log(err);
          res.send({ err });
        } else {
          res.send({ result: "success" });
        }
      });
    } catch (err) {
      console.error(err);
      res.send({ err });
    }
  }
);

router.post(
  "/user/login",
  validate(userMiddleware.loginMiddleware),
  async (req, res) => {
    try {
      const email = req.body.email;
      const password = req.body.password;

      const user = await DynamoDB.getItem({
        TableName: TABLE_NAME,
        Key: {
          email: { S: email },
        },
      }).promise();

      const userItem = user?.Item;
      const password_db = userItem?.password?.S;
      const account = userItem?.address?.S;
      const private_key = userItem?.private_key?.S;

      if (password_db !== CryptoJS.SHA256(password).toString()) {
        return res.send({
          result: "password_error",
        });
      }

      return res.send({
        result: "success",
        jwt: generateAccessToken({ email, private_key }),
        account: account,
      });
    } catch (err) {
      console.error(err);
      res.send({ err });
    }
  }
);

router.post(
  "/user/social",
  validate(userMiddleware.socialMiddleware),
  async (req, res) => {
    try {
      const email = req.body.email;
      const twitter = req.body.twitter;
      const facebook = req.body.facebook;
      const linkedin = req.body.linkedin;
      const tiktok = req.body.tiktok;

      const user = await DynamoDB.getItem({
        TableName: TABLE_NAME,
        Key: {
          email: { S: email },
        },
      }).promise();

      const userItem = user?.Item;

      const param = {
        TableName: TABLE_NAME,
        Key: {
          email: { S: email },
        },
        UpdateExpression: "set twitter = :twitter, facebook = :facebook, linkedin = :linkedin, tiktok = :tiktok",
        ExpressionAttributeValues: {
          ":twitter": {
            S: twitter,
          },
          ":facebook": {
            S: facebook,
          },
          ":linkedin": {
            S: linkedin,
          },
          ":tiktok": {
            S: tiktok,
          },
        },
        ReturnValues: "ALL_NEW",
      };

      DynamoDB.updateItem(param, async (err) => {
        if (err) {
          console.log(err);
          res.send({ err });
        } else {
          res.send({ result: "success" });
        }
      });
    } catch (err) {
      console.error(err);
      res.send({ err });
    }
  }
);

module.exports = router;
