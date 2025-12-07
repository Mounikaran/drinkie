import { jest, describe, it, expect, beforeEach } from "@jest/globals";

// Mock DynamoDB module before importing
const mockPutItem = jest.fn();
const mockQueryItems = jest.fn();

jest.unstable_mockModule("../src/db/dynamodb.js", () => ({
  TABLES: {
    WATER_LOGS: "test-water-logs-table",
  },
  putItem: mockPutItem,
  queryItems: mockQueryItems,
}));

// Import after mocking
const { logWaterIntake, getTodayLogs } = await import(
  "../src/services/water.service.js"
);

describe("Water Service", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("logWaterIntake", () => {
    it("should log water intake in ml", async () => {
      const userId = "user-123";
      const amount = 250;

      mockPutItem.mockResolvedValue({});

      const result = await logWaterIntake(userId, { amount });

      expect(result).toHaveProperty("logId");
      expect(result.userId).toBe(userId);
      expect(result.amount).toBe(250);
      expect(result.unit).toBe("ml");
      expect(mockPutItem).toHaveBeenCalled();
    });

    it("should convert oz to ml", async () => {
      const userId = "user-123";
      const amount = 8; // 8 oz ≈ 237ml

      mockPutItem.mockResolvedValue({});

      const result = await logWaterIntake(userId, {
        amount,
        unit: "oz",
      });

      expect(result.amount).toBe(237); // 8 * 29.5735 ≈ 237
      expect(result.originalAmount).toBe(8);
      expect(result.unit).toBe("oz");
    });

    it("should include optional note", async () => {
      const userId = "user-123";
      const data = { amount: 500, note: "Post workout" };

      mockPutItem.mockResolvedValue({});

      const result = await logWaterIntake(userId, data);

      expect(result.note).toBe("Post workout");
    });

    it("should generate unique logId", async () => {
      mockPutItem.mockResolvedValue({});

      const result1 = await logWaterIntake("user-1", {
        amount: 250,
      });
      const result2 = await logWaterIntake("user-1", {
        amount: 250,
      });

      expect(result1.logId).not.toBe(result2.logId);
    });
  });

  describe("getTodayLogs", () => {
    it("should return today's logs with total intake", async () => {
      const mockLogs = [
        { logId: "1", amount: 250, timestamp: new Date().toISOString() },
        { logId: "2", amount: 500, timestamp: new Date().toISOString() },
      ];

      mockQueryItems.mockResolvedValue(mockLogs);

      const result = await getTodayLogs("user-123");

      expect(result.logs).toHaveLength(2);
      expect(result.totalIntake).toBe(750);
      expect(result.count).toBe(2);
    });

    it("should return empty logs when no water logged today", async () => {
      mockQueryItems.mockResolvedValue([]);

      const result = await getTodayLogs("user-123");

      expect(result.logs).toEqual([]);
      expect(result.totalIntake).toBe(0);
      expect(result.count).toBe(0);
    });

    it("should sort logs by timestamp (newest first)", async () => {
      const now = new Date();
      const earlier = new Date(now.getTime() - 3600000);

      const mockLogs = [
        { logId: "1", amount: 250, timestamp: earlier.toISOString() },
        { logId: "2", amount: 500, timestamp: now.toISOString() },
      ];

      mockQueryItems.mockResolvedValue(mockLogs);

      const result = await getTodayLogs("user-123");

      expect(result.logs[0].logId).toBe("2"); // Newer log first
    });
  });
});
