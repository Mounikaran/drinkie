const waterService = require('../src/services/water.service');
const { TABLES, putItem, queryItems } = require('../src/db/dynamodb');

// Mock DynamoDB
jest.mock('../src/db/dynamodb', () => ({
  TABLES: {
    WATER_LOGS: 'test-water-logs-table'
  },
  putItem: jest.fn(),
  queryItems: jest.fn()
}));

describe('Water Service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('logWaterIntake', () => {
    it('should log water intake in ml', async () => {
      const userId = 'user-123';
      const amount = 250;

      putItem.mockResolvedValue({});

      const result = await waterService.logWaterIntake(userId, { amount });

      expect(result).toHaveProperty('logId');
      expect(result.userId).toBe(userId);
      expect(result.amount).toBe(250);
      expect(result.unit).toBe('ml');
      expect(putItem).toHaveBeenCalled();
    });

    it('should convert oz to ml', async () => {
      const userId = 'user-123';
      const amount = 8; // 8 oz ≈ 237ml

      putItem.mockResolvedValue({});

      const result = await waterService.logWaterIntake(userId, { amount, unit: 'oz' });

      expect(result.amount).toBe(237); // 8 * 29.5735 ≈ 237
      expect(result.originalAmount).toBe(8);
      expect(result.unit).toBe('oz');
    });

    it('should include optional note', async () => {
      const userId = 'user-123';
      const data = { amount: 500, note: 'Post workout' };

      putItem.mockResolvedValue({});

      const result = await waterService.logWaterIntake(userId, data);

      expect(result.note).toBe('Post workout');
    });

    it('should generate unique logId', async () => {
      putItem.mockResolvedValue({});

      const result1 = await waterService.logWaterIntake('user-1', { amount: 250 });
      const result2 = await waterService.logWaterIntake('user-1', { amount: 250 });

      expect(result1.logId).not.toBe(result2.logId);
    });
  });

  describe('getTodayLogs', () => {
    it('should return today\'s logs with total intake', async () => {
      const mockLogs = [
        { logId: '1', amount: 250, timestamp: new Date().toISOString() },
        { logId: '2', amount: 500, timestamp: new Date().toISOString() }
      ];

      queryItems.mockResolvedValue(mockLogs);

      const result = await waterService.getTodayLogs('user-123');

      expect(result.logs).toHaveLength(2);
      expect(result.totalIntake).toBe(750);
      expect(result.count).toBe(2);
    });

    it('should return empty logs when no water logged today', async () => {
      queryItems.mockResolvedValue([]);

      const result = await waterService.getTodayLogs('user-123');

      expect(result.logs).toEqual([]);
      expect(result.totalIntake).toBe(0);
      expect(result.count).toBe(0);
    });

    it('should sort logs by timestamp (newest first)', async () => {
      const now = new Date();
      const earlier = new Date(now.getTime() - 3600000);
      
      const mockLogs = [
        { logId: '1', amount: 250, timestamp: earlier.toISOString() },
        { logId: '2', amount: 500, timestamp: now.toISOString() }
      ];

      queryItems.mockResolvedValue(mockLogs);

      const result = await waterService.getTodayLogs('user-123');

      expect(result.logs[0].logId).toBe('2'); // Newer log first
    });
  });
});
