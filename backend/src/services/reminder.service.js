const { v4: uuidv4 } = require('uuid');
const { SNSClient, PublishCommand, SubscribeCommand } = require('@aws-sdk/client-sns');
const { TABLES, putItem, getItem, queryItems, updateItem, deleteItem } = require('../db/dynamodb');

const snsClient = new SNSClient({
  region: process.env.AWS_REGION || 'us-east-1'
});

const REMINDER_TOPIC_ARN = process.env.SNS_REMINDER_TOPIC_ARN;

/**
 * Create a new reminder
 */
const createReminder = async (userId, reminderData) => {
  const reminderId = uuidv4();
  const timestamp = new Date().toISOString();

  const reminder = {
    reminderId,
    userId,
    type: reminderData.type,
    schedule: reminderData.schedule,
    message: reminderData.message || '',
    active: reminderData.active !== false,
    createdAt: timestamp,
    updatedAt: timestamp
  };

  await putItem(TABLES.REMINDERS, reminder);
  
  return reminder;
};

/**
 * Get all reminders for a user
 */
const getReminders = async (userId) => {
  const reminders = await queryItems(
    TABLES.REMINDERS,
    'userId-index',
    'userId = :userId',
    { ':userId': userId }
  );

  return reminders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
};

/**
 * Update a reminder
 */
const updateReminder = async (userId, reminderId, updates) => {
  // Verify ownership
  const reminder = await getItem(TABLES.REMINDERS, { reminderId });
  
  if (!reminder) {
    const error = new Error('Reminder not found');
    error.status = 404;
    throw error;
  }

  if (reminder.userId !== userId) {
    const error = new Error('Not authorized to update this reminder');
    error.status = 403;
    throw error;
  }

  const updateExpressions = [];
  const expressionAttributeValues = {};

  if (updates.schedule) {
    updateExpressions.push('schedule = :schedule');
    expressionAttributeValues[':schedule'] = updates.schedule;
  }

  if (updates.message !== undefined) {
    updateExpressions.push('message = :message');
    expressionAttributeValues[':message'] = updates.message;
  }

  if (updates.active !== undefined) {
    updateExpressions.push('active = :active');
    expressionAttributeValues[':active'] = updates.active;
  }

  updateExpressions.push('updatedAt = :updatedAt');
  expressionAttributeValues[':updatedAt'] = new Date().toISOString();

  return await updateItem(
    TABLES.REMINDERS,
    { reminderId },
    `SET ${updateExpressions.join(', ')}`,
    expressionAttributeValues
  );
};

/**
 * Delete a reminder
 */
const deleteReminder = async (userId, reminderId) => {
  const reminder = await getItem(TABLES.REMINDERS, { reminderId });
  
  if (!reminder) {
    const error = new Error('Reminder not found');
    error.status = 404;
    throw error;
  }

  if (reminder.userId !== userId) {
    const error = new Error('Not authorized to delete this reminder');
    error.status = 403;
    throw error;
  }

  await deleteItem(TABLES.REMINDERS, { reminderId });
  return { success: true };
};

/**
 * Send a reminder notification via SNS
 */
const sendReminderNotification = async (userId, message) => {
  if (!REMINDER_TOPIC_ARN) {
    console.log('SNS Topic not configured, skipping notification');
    return { success: false, reason: 'SNS not configured' };
  }

  try {
    const command = new PublishCommand({
      TopicArn: REMINDER_TOPIC_ARN,
      Message: message,
      Subject: '💧 AquaChopper Reminder',
      MessageAttributes: {
        userId: {
          DataType: 'String',
          StringValue: userId
        }
      }
    });

    await snsClient.send(command);
    return { success: true };
  } catch (error) {
    console.error('SNS publish error:', error);
    return { success: false, error: error.message };
  }
};

module.exports = {
  createReminder,
  getReminders,
  updateReminder,
  deleteReminder,
  sendReminderNotification
};
