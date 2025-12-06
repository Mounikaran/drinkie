const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, PutCommand, GetCommand, QueryCommand, UpdateCommand, DeleteCommand, ScanCommand } = require('@aws-sdk/lib-dynamodb');

// Configure DynamoDB client
const dynamoClient = new DynamoDBClient({
  region: process.env.AWS_REGION || 'us-east-1',
  ...(process.env.STAGE === 'local' && {
    endpoint: 'http://localhost:8000',
    credentials: {
      accessKeyId: 'local',
      secretAccessKey: 'local'
    }
  })
});

const docClient = DynamoDBDocumentClient.from(dynamoClient, {
  marshallOptions: {
    removeUndefinedValues: true
  }
});

// Table names from environment
const TABLES = {
  USERS: process.env.USERS_TABLE || 'aqua-chopper-users-dev',
  WATER_LOGS: process.env.WATER_LOGS_TABLE || 'aqua-chopper-water-logs-dev',
  REMINDERS: process.env.REMINDERS_TABLE || 'aqua-chopper-reminders-dev',
  AI_MESSAGE_LOGS: process.env.AI_MESSAGE_LOGS_TABLE || 'aqua-chopper-ai-message-logs-dev'
};

/**
 * Put an item into DynamoDB
 */
const putItem = async (tableName, item) => {
  const command = new PutCommand({
    TableName: tableName,
    Item: item
  });
  return docClient.send(command);
};

/**
 * Get an item from DynamoDB by primary key
 */
const getItem = async (tableName, key) => {
  const command = new GetCommand({
    TableName: tableName,
    Key: key
  });
  const result = await docClient.send(command);
  return result.Item;
};

/**
 * Query items using GSI or primary key
 */
const queryItems = async (tableName, indexName, keyConditionExpression, expressionAttributeValues, expressionAttributeNames = null) => {
  const params = {
    TableName: tableName,
    KeyConditionExpression: keyConditionExpression,
    ExpressionAttributeValues: expressionAttributeValues
  };

  if (indexName) {
    params.IndexName = indexName;
  }

  if (expressionAttributeNames) {
    params.ExpressionAttributeNames = expressionAttributeNames;
  }

  const command = new QueryCommand(params);
  const result = await docClient.send(command);
  return result.Items || [];
};

/**
 * Update an item in DynamoDB
 */
const updateItem = async (tableName, key, updateExpression, expressionAttributeValues, expressionAttributeNames = null) => {
  const params = {
    TableName: tableName,
    Key: key,
    UpdateExpression: updateExpression,
    ExpressionAttributeValues: expressionAttributeValues,
    ReturnValues: 'ALL_NEW'
  };

  if (expressionAttributeNames) {
    params.ExpressionAttributeNames = expressionAttributeNames;
  }

  const command = new UpdateCommand(params);
  const result = await docClient.send(command);
  return result.Attributes;
};

/**
 * Delete an item from DynamoDB
 */
const deleteItem = async (tableName, key) => {
  const command = new DeleteCommand({
    TableName: tableName,
    Key: key
  });
  return docClient.send(command);
};

module.exports = {
  docClient,
  TABLES,
  putItem,
  getItem,
  queryItems,
  updateItem,
  deleteItem
};
