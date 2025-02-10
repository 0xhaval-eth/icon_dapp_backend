const { DynamoDB } = require(".");

class DynamoDBCRUD {

  async createItem(tableName, params) {
      return DynamoDB.putItem(
        {
            TableName: tableName,
            Item: params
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