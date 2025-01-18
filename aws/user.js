const { DynamoDB } = require("./index");

const TABLE_NAME = "icon-dapp-users";

exports.getUserEmailByAddress = async (address) => {
  const param = {
    FilterExpression: "address = :address",
    ExpressionAttributeValues: {
      ":address": { S: address },
    },
    TableName: TABLE_NAME,
  };

  const userList = await DynamoDB.scan(param).promise();
  const userItems = userList.Items;

  return userItems[0]?.email?.S || "";
};
