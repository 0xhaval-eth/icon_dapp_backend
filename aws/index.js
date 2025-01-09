const AWS = require("aws-sdk");

exports.DynamoDB = new AWS.DynamoDB({
  region: process.env.AWSREGION,
  endpoint: process.env.AWSENDPOINT,
  accessKeyId: process.env.AWSACCESSKEYID,
  secretAccessKey: process.env.AWSSECRETKEY,
});