const { Router } = require("express");

const { authenticateToken } = require("../../jwt/jwt.middleware");

const { DynamoDB } = require("../../aws");
const router = Router();

const NOTIFICATION_TABLE_NAME = "icon-dapp-notifications";

router.get("/notifications", [authenticateToken], async (req, res) => {
  try {
    const email = req.user.email;

    const param = {
      FilterExpression: "email = :email",
      ExpressionAttributeValues: {
        ":email": { S: email },
      },
      TableName: NOTIFICATION_TABLE_NAME,
    };

    const notificationList = await DynamoDB.scan(param).promise();

    const data = notificationList.Items.map((proposal) => {
      return {
        id: proposal.id?.S,
        account: proposal.account?.S,
        email: proposal.email?.S,
        title: proposal.title?.S,
        content: proposal.content?.S,
        createdAt: proposal.createdAt?.S,
      };
    });
    res.status(200).send(data);
  } catch (e) {
    console.error(error);
    res.status(500).send({ error });
  }
});

module.exports = router;
