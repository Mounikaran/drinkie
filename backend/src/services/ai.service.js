const { v4: uuidv4 } = require('uuid');
const { getChatModel } = require('../ai/langchain');
const { getReminderPrompt } = require('../ai/prompts/reminderPrompt');
const { getSummaryPrompt } = require('../ai/prompts/summaryPrompt');
const { getMotivationalPrompt } = require('../ai/prompts/motivationalPrompt');
const { TABLES, putItem, queryItems } = require('../db/dynamodb');
const { getProfile } = require('./user.service');
const { getTodayLogs } = require('./water.service');

/**
 * Generate a personalized AI message
 */
const generateMessage = async (userId, { tone = 'friendly', messageType = 'reminder' }) => {
  try {
    // Get user profile for context
    const profile = await getProfile(userId);
    const { name, hydrationGoal } = profile;

    // Get today's water data for context
    const todayData = await getTodayLogs(userId);
    
    // Select prompt based on message type
    let prompt;
    switch (messageType) {
      case 'summary':
        prompt = getSummaryPrompt(name, hydrationGoal, todayData.logs);
        break;
      case 'motivational':
        prompt = getMotivationalPrompt(name);
        break;
      case 'reminder':
      default:
        prompt = getReminderPrompt(name, hydrationGoal, todayData.totalIntake, tone);
        break;
    }

    // Generate message using LangChain
    const chatModel = await getChatModel({ temperature: 0.8 });
    const response = await chatModel.invoke(prompt);
    const content = response.content.trim();

    // Log the generated message
    const messageLog = {
      messageId: uuidv4(),
      userId,
      messageType,
      tone,
      content,
      generatedAt: new Date().toISOString(),
      context: {
        hydrationGoal,
        currentIntake: todayData.totalIntake
      }
    };

    await putItem(TABLES.AI_MESSAGE_LOGS, messageLog);

    return {
      message: content,
      messageId: messageLog.messageId,
      messageType,
      tone
    };
  } catch (error) {
    console.error('AI generation error:', error);
    
    // Return a fallback message if AI fails
    return {
      message: getFallbackMessage(messageType),
      messageId: null,
      messageType,
      tone,
      fallback: true
    };
  }
};

/**
 * Get today's AI summary
 */
const getTodaySummary = async (userId) => {
  return await generateMessage(userId, { messageType: 'summary', tone: 'friendly' });
};

/**
 * Get AI message history for a user
 */
const getMessageHistory = async (userId, limit = 20) => {
  const startOfWeek = new Date();
  startOfWeek.setDate(startOfWeek.getDate() - 7);
  
  const messages = await queryItems(
    TABLES.AI_MESSAGE_LOGS,
    'userId-generatedAt-index',
    'userId = :userId AND generatedAt >= :startDate',
    { 
      ':userId': userId,
      ':startDate': startOfWeek.toISOString()
    }
  );

  return messages
    .sort((a, b) => new Date(b.generatedAt) - new Date(a.generatedAt))
    .slice(0, limit);
};

/**
 * Fallback messages when AI is unavailable
 */
const getFallbackMessage = (messageType) => {
  const fallbacks = {
    reminder: "💧 Time for a water break! Stay hydrated, stay healthy! 🌊",
    summary: "💙 Great job staying on track with your hydration today! Keep it up!",
    motivational: "✨ Every sip counts towards a healthier you! You're doing amazing! 💧"
  };
  return fallbacks[messageType] || fallbacks.reminder;
};

module.exports = {
  generateMessage,
  getTodaySummary,
  getMessageHistory
};
