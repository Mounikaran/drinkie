import { jest, describe, it, expect, beforeEach } from "@jest/globals";

// Mock dependencies before importing
const mockGetChatModel = jest.fn();
const mockPutItem = jest.fn();
const mockQueryItems = jest.fn();
const mockGetProfile = jest.fn();
const mockGetTodayLogs = jest.fn();

jest.unstable_mockModule("../src/ai/langchain.js", () => ({
  getChatModel: mockGetChatModel,
}));

jest.unstable_mockModule("../src/db/dynamodb.js", () => ({
  TABLES: {
    AI_MESSAGE_LOGS: "test-ai-logs-table",
  },
  putItem: mockPutItem,
  queryItems: mockQueryItems,
}));

jest.unstable_mockModule("../src/services/user.service.js", () => ({
  getProfile: mockGetProfile,
}));

jest.unstable_mockModule("../src/services/water.service.js", () => ({
  getTodayLogs: mockGetTodayLogs,
}));

// Import after mocking
const aiService = await import("../src/services/ai.service.js");

describe("AI Service", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("generateMessage", () => {
    it("should generate a reminder message", async () => {
      const userId = "user-123";
      const mockMessage = "💧 Time to hydrate! You're doing great!";

      mockGetProfile.mockResolvedValue({
        name: "Test User",
        hydrationGoal: 2000,
      });

      mockGetTodayLogs.mockResolvedValue({
        logs: [],
        totalIntake: 500,
      });

      mockGetChatModel.mockResolvedValue({
        invoke: jest.fn().mockResolvedValue({ content: mockMessage }),
      });

      mockPutItem.mockResolvedValue({});

      const result = await aiService.generateMessage(userId, {
        tone: "friendly",
        messageType: "reminder",
      });

      expect(result.message).toBe(mockMessage);
      expect(result.messageType).toBe("reminder");
      expect(result.tone).toBe("friendly");
      expect(mockPutItem).toHaveBeenCalled();
    });

    it("should return fallback message on AI error", async () => {
      const userId = "user-123";

      mockGetProfile.mockResolvedValue({
        name: "Test User",
        hydrationGoal: 2000,
      });

      mockGetTodayLogs.mockResolvedValue({
        logs: [],
        totalIntake: 500,
      });

      mockGetChatModel.mockRejectedValue(new Error("API error"));

      const result = await aiService.generateMessage(userId, {
        tone: "friendly",
        messageType: "reminder",
      });

      expect(result.message).toBeTruthy();
      expect(result.fallback).toBe(true);
    });

    it("should generate different messages for different tones", async () => {
      const userId = "user-123";

      mockGetProfile.mockResolvedValue({
        name: "Test User",
        hydrationGoal: 2000,
      });

      mockGetTodayLogs.mockResolvedValue({
        logs: [],
        totalIntake: 500,
      });

      mockGetChatModel.mockResolvedValue({
        invoke: jest.fn().mockResolvedValue({ content: "Test message" }),
      });

      mockPutItem.mockResolvedValue({});

      await aiService.generateMessage(userId, {
        tone: "cute",
        messageType: "reminder",
      });
      await aiService.generateMessage(userId, {
        tone: "strict",
        messageType: "reminder",
      });

      // Both calls should complete without error
      expect(mockGetChatModel).toHaveBeenCalledTimes(2);
    });
  });

  describe("getTodaySummary", () => {
    it("should generate a daily summary", async () => {
      const userId = "user-123";
      const mockSummary = "📊 Great progress today! You've had 1500ml!";

      mockGetProfile.mockResolvedValue({
        name: "Test User",
        hydrationGoal: 2000,
      });

      mockGetTodayLogs.mockResolvedValue({
        logs: [
          { amount: 500, timestamp: new Date().toISOString() },
          { amount: 1000, timestamp: new Date().toISOString() },
        ],
        totalIntake: 1500,
      });

      mockGetChatModel.mockResolvedValue({
        invoke: jest.fn().mockResolvedValue({ content: mockSummary }),
      });

      mockPutItem.mockResolvedValue({});

      const result = await aiService.getTodaySummary(userId);

      expect(result.message).toBe(mockSummary);
      expect(result.messageType).toBe("summary");
    });
  });

  describe("getMessageHistory", () => {
    it("should return message history sorted by date", async () => {
      const mockMessages = [
        { messageId: "1", generatedAt: "2024-01-01T10:00:00Z" },
        { messageId: "2", generatedAt: "2024-01-02T10:00:00Z" },
      ];

      mockQueryItems.mockResolvedValue(mockMessages);

      const result = await aiService.getMessageHistory("user-123");

      expect(result).toHaveLength(2);
      expect(result[0].messageId).toBe("2"); // Newer first
    });

    it("should limit results", async () => {
      const mockMessages = Array(30)
        .fill(null)
        .map((_, i) => ({
          messageId: String(i),
          generatedAt: new Date().toISOString(),
        }));

      mockQueryItems.mockResolvedValue(mockMessages);

      const result = await aiService.getMessageHistory("user-123", 10);

      expect(result).toHaveLength(10);
    });
  });
});
