import { jest, describe, it, expect, beforeEach } from "@jest/globals";

// Mock DynamoDB module before importing
const mockPutItem = jest.fn();
const mockGetItem = jest.fn();
const mockQueryItems = jest.fn();
const mockUpdateItem = jest.fn();
const mockDeleteItem = jest.fn();

jest.unstable_mockModule("../src/db/dynamodb.js", () => ({
  TABLES: {
    REMINDERS: "test-reminders-table",
  },
  putItem: mockPutItem,
  getItem: mockGetItem,
  queryItems: mockQueryItems,
  updateItem: mockUpdateItem,
  deleteItem: mockDeleteItem,
}));

// Mock SNS
jest.unstable_mockModule("@aws-sdk/client-sns", () => ({
  SNSClient: jest.fn().mockImplementation(() => ({
    send: jest.fn(),
  })),
  PublishCommand: jest.fn(),
  SubscribeCommand: jest.fn(),
}));

// Import after mocking
const { createReminder, getReminders, deleteReminder } = await import(
  "../src/services/reminder.service.js"
);

describe("Reminder Service", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("createReminder", () => {
    it("should create a reminder with all required fields", async () => {
      const userId = "user-123";
      const reminderData = {
        type: "hydration",
        schedule: {
          times: ["09:00", "12:00", "15:00"],
          frequency: "daily",
        },
        message: "Drink water!",
        active: true,
      };

      mockPutItem.mockResolvedValue({});

      const result = await createReminder(userId, reminderData);

      expect(result).toHaveProperty("reminderId");
      expect(result.userId).toBe(userId);
      expect(result.type).toBe("hydration");
      expect(result.schedule.times).toEqual(["09:00", "12:00", "15:00"]);
      expect(result.active).toBe(true);
      expect(mockPutItem).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({
          userId,
          type: "hydration",
        })
      );
    });

    it("should set active to true by default", async () => {
      const userId = "user-123";
      const reminderData = {
        type: "wellness",
        schedule: { times: ["10:00"] },
      };

      mockPutItem.mockResolvedValue({});

      const result = await createReminder(userId, reminderData);

      expect(result.active).toBe(true);
    });

    it("should generate unique reminderId", async () => {
      const userId = "user-123";
      const reminderData = {
        type: "hydration",
        schedule: { times: ["09:00"] },
      };

      mockPutItem.mockResolvedValue({});

      const result1 = await createReminder(userId, reminderData);
      const result2 = await createReminder(userId, reminderData);

      expect(result1.reminderId).not.toBe(result2.reminderId);
    });
  });

  describe("getReminders", () => {
    it("should return reminders sorted by creation date", async () => {
      const userId = "user-123";
      const mockReminders = [
        { reminderId: "1", createdAt: "2024-01-01T10:00:00Z" },
        { reminderId: "2", createdAt: "2024-01-02T10:00:00Z" },
      ];

      mockQueryItems.mockResolvedValue(mockReminders);

      const result = await getReminders(userId);

      expect(result).toHaveLength(2);
      expect(result[0].reminderId).toBe("2"); // More recent first
    });

    it("should return empty array when no reminders exist", async () => {
      mockQueryItems.mockResolvedValue([]);

      const result = await getReminders("user-123");

      expect(result).toEqual([]);
    });
  });

  describe("deleteReminder", () => {
    it("should delete a reminder owned by the user", async () => {
      const userId = "user-123";
      const reminderId = "reminder-456";

      mockGetItem.mockResolvedValue({ reminderId, userId });
      mockDeleteItem.mockResolvedValue({});

      const result = await deleteReminder(userId, reminderId);

      expect(result).toEqual({ success: true });
      expect(mockDeleteItem).toHaveBeenCalledWith(expect.any(String), {
        reminderId,
      });
    });

    it("should throw error when reminder not found", async () => {
      mockGetItem.mockResolvedValue(null);

      await expect(deleteReminder("user-123", "nonexistent")).rejects.toThrow(
        "Reminder not found"
      );
    });

    it("should throw error when user does not own the reminder", async () => {
      mockGetItem.mockResolvedValue({ reminderId: "1", userId: "other-user" });

      await expect(deleteReminder("user-123", "1")).rejects.toThrow(
        "Not authorized"
      );
    });
  });
});
