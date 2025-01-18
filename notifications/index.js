const { v4: uuidv4 } = require("uuid");

const { DynamoDB } = require("../aws");
const { formatDate } = require("../utils");
const { getUserEmailByAddress } = require("../aws/user");
const { send: emailSend } = require("../email");

const NOTIFICATION_TABLE_NAME = "icon-dapp-notifications";

exports.sendNotificationByAddress = async ({ address, title, content }) => {
  const email = await getUserEmailByAddress(address);

  if (email) {
    await emailSend({ email, title, content });
  }

  try {
    const id = uuidv4();

    const params = {
      id: { S: id },
      account: { S: address || "" },
      email: { S: email || "" },
      title: { S: title || "" },
      content: { S: content || "" },
      createdAt: { S: formatDate(new Date()) || "" },
    };

    await DynamoDB.putItem(
      {
        TableName: NOTIFICATION_TABLE_NAME,
        Item: params,
      },
      async (err) => {
        if (err) {
          console.error(err);
          return false;
        } else {
          return true;
        }
      }
    );
  } catch (e) {
    console.error(e);
    return false;
  }
};
