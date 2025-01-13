const { Router } = require("express");
const { validate } = require("express-validation");

const userMiddleware = require("./user.middleware");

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
          status: "email_error",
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

module.exports = router;
