const { Router } = require("express");
const { validate } = require("express-validation");

const userMiddleware = require("./user.middleware");

const { DynamoDB } = require("../../aws");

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

module.exports = router;
