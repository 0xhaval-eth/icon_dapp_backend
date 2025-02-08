const AWS = require("aws-sdk");

exports.DynamoDB = new AWS.DynamoDB({
  region: process.env.AWSREGION,
  endpoint: process.env.AWSENDPOINT,
  accessKeyId: process.env.AWSACCESSKEYID,
  secretAccessKey: process.env.AWSSECRETKEY,
});

class DynamoDBCRUD {
  constructor(tableName) {
      this.tableName = tableName;
  }

  async createItem(item) {
      const params = {
          TableName: this.tableName,
          Item: item,
      };
      return DynamoDB.putItem(
        {
          TableName: this.tableName,
          Item: item
        }
      ).promise();
  }

  async readItem(key) {
      const params = {
          TableName: this.tableName,
          Key: key,
      };
      return this.dynamoDB.get(params).promise();
  }

  async updateItem(key, updatedAttributes) {
      const params = {
          TableName: this.tableName,
          Key: key,
          UpdateExpression: 'set ' + Object.keys(updatedAttributes).map((k) => `${k} = :${k}`).join(', '),
          ExpressionAttributeValues: Object.fromEntries(Object.entries(updatedAttributes).map(([k, v]) => [`:${k}`, v])),
          ReturnValues: 'UPDATED_NEW',
      };
      return this.dynamoDB.update(params).promise();
  }

  async deleteItem(key) {
      const params = {
          TableName: this.tableName,
          Key: key,
      };
      return this.dynamoDB.delete(params).promise();
  }
}

module.exports = DynamoDBCRUD;
