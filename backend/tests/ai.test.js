const aiService = require('../src/services/ai.service');
const { getChatModel } = require('../src/ai/langchain');
const { TABLES, putItem, queryItems } = require('../src/db/dynamodb');
const userService = require('../src/services/user.service');
const waterService = require('../src/services/water.service');

// Mock dependencies
jest.mock('../src/ai/langchain', () => ({
  getChatModel: jest.fn()
}));

jest.mock('../src/db/dynamodb', () => ({
  TABLES: {
    AI_MESSAGE_LOGS: 'test-ai-logs-table'
  },
  putItem: jest.fn(),
  queryItems: jest.fn()
}));

jest.mock('../src/services/user.service', () => ({
  getProfile: jest.fn()
}));

jest.mock('../src/services/water.service', () => ({
  getTodayLogs: jest.fn()
}));

describe('AI Service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('generateMessage', () => {
    it('should generate a reminder message', async () => {
      const userId = 'user-123';
      const mockMessage = '💧 Time to hydrate! You\'re doing great!';

      userService.getProfile.mockResolvedValue({
        name: 'Test User',
        hydrationGoal: 2000
      });

      waterService.getTodayLogs.mockResolvedValue({
        logs: [],
        totalIntake: 500
      });

      getChatModel.mockResolvedValue({
        invoke: jest.fn().mockResolvedValue({ content: mockMessage })
      });

      putItem.mockResolvedValue({});

      const result = await aiService.generateMessage(userId, { 
        tone: 'friendly', 
        messageType: 'reminder' 
      });

      expect(result.message).toBe(mockMessage);
      expect(result.messageType).toBe('reminder');
      expect(result.tone).toBe('friendly');
      expect(putItem).toHaveBeenCalled();
    });

    it('should return fallback message on AI error', async () => {
      const userId = 'user-123';

      userService.getProfile.mockResolvedValue({
        name: 'Test User',
        hydrationGoal: 2000
      });

      waterService.getTodayLogs.mockResolvedValue({
        logs: [],
        totalIntake: 500
      });

      getChatModel.mockRejectedValue(new Error('API error'));

      const result = await aiService.generateMessage(userId, { 
        tone: 'friendly', 
        messageType: 'reminder' 
      });

      expect(result.message).toBeTruthy();
      expect(result.fallback).toBe(true);
    });

    it('should generate different messages for different tones', async () => {
      const userId = 'user-123';

      userService.getProfile.mockResolvedValue({
        name: 'Test User',
        hydrationGoal: 2000
      });

      waterService.getTodayLogs.mockResolvedValue({
        logs: [],
        totalIntake: 500
      });

      getChatModel.mockResolvedValue({
        invoke: jest.fn().mockResolvedValue({ content: 'Test message' })
      });

      putItem.mockResolvedValue({});

      await aiService.generateMessage(userId, { tone: 'cute', messageType: 'reminder' });
      await aiService.generateMessage(userId, { tone: 'strict', messageType: 'reminder' });

      // Both calls should complete without error
      expect(getChatModel).toHaveBeenCalledTimes(2);
    });
  });

  describe('getTodaySummary', () => {
    it('should generate a daily summary', async () => {
      const userId = 'user-123';
      const mockSummary = '📊 Great progress today! You\'ve had 1500ml!';

      userService.getProfile.mockResolvedValue({
        name: 'Test User',
        hydrationGoal: 2000
      });

      waterService.getTodayLogs.mockResolvedValue({
        logs: [
          { amount: 500, timestamp: new Date().toISOString() },
          { amount: 1000, timestamp: new Date().toISOString() }
        ],
        totalIntake: 1500
      });

      getChatModel.mockResolvedValue({
        invoke: jest.fn().mockResolvedValue({ content: mockSummary })
      });

      putItem.mockResolvedValue({});

      const result = await aiService.getTodaySummary(userId);

      expect(result.message).toBe(mockSummary);
      expect(result.messageType).toBe('summary');
    });
  });

  describe('getMessageHistory', () => {
    it('should return message history sorted by date', async () => {
      const mockMessages = [
        { messageId: '1', generatedAt: '2024-01-01T10:00:00Z' },
        { messageId: '2', generatedAt: '2024-01-02T10:00:00Z' }
      ];

      queryItems.mockResolvedValue(mockMessages);

      const result = await aiService.getMessageHistory('user-123');

      expect(result).toHaveLength(2);
      expect(result[0].messageId).toBe('2'); // Newer first
    });

    it('should limit results', async () => {
      const mockMessages = Array(30).fill(null).map((_, i) => ({
        messageId: String(i),
        generatedAt: new Date().toISOString()
      }));

      queryItems.mockResolvedValue(mockMessages);

      const result = await aiService.getMessageHistory('user-123', 10);

      expect(result).toHaveLength(10);
    });
  });
});
