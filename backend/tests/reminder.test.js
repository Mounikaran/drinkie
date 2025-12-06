const reminderService = require('../src/services/reminder.service');
const { TABLES, putItem, getItem, queryItems, deleteItem } = require('../src/db/dynamodb');

// Mock DynamoDB
jest.mock('../src/db/dynamodb', () => ({
  TABLES: {
    REMINDERS: 'test-reminders-table'
  },
  putItem: jest.fn(),
  getItem: jest.fn(),
  queryItems: jest.fn(),
  updateItem: jest.fn(),
  deleteItem: jest.fn()
}));

// Mock SNS
jest.mock('@aws-sdk/client-sns', () => ({
  SNSClient: jest.fn().mockImplementation(() => ({
    send: jest.fn()
  })),
  PublishCommand: jest.fn()
}));

describe('Reminder Service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('createReminder', () => {
    it('should create a reminder with all required fields', async () => {
      const userId = 'user-123';
      const reminderData = {
        type: 'hydration',
        schedule: {
          times: ['09:00', '12:00', '15:00'],
          frequency: 'daily'
        },
        message: 'Drink water!',
        active: true
      };

      putItem.mockResolvedValue({});

      const result = await reminderService.createReminder(userId, reminderData);

      expect(result).toHaveProperty('reminderId');
      expect(result.userId).toBe(userId);
      expect(result.type).toBe('hydration');
      expect(result.schedule.times).toEqual(['09:00', '12:00', '15:00']);
      expect(result.active).toBe(true);
      expect(putItem).toHaveBeenCalledWith(
        TABLES.REMINDERS,
        expect.objectContaining({
          userId,
          type: 'hydration'
        })
      );
    });

    it('should set active to true by default', async () => {
      const userId = 'user-123';
      const reminderData = {
        type: 'wellness',
        schedule: { times: ['10:00'] }
      };

      putItem.mockResolvedValue({});

      const result = await reminderService.createReminder(userId, reminderData);

      expect(result.active).toBe(true);
    });

    it('should generate unique reminderId', async () => {
      const userId = 'user-123';
      const reminderData = {
        type: 'hydration',
        schedule: { times: ['09:00'] }
      };

      putItem.mockResolvedValue({});

      const result1 = await reminderService.createReminder(userId, reminderData);
      const result2 = await reminderService.createReminder(userId, reminderData);

      expect(result1.reminderId).not.toBe(result2.reminderId);
    });
  });

  describe('getReminders', () => {
    it('should return reminders sorted by creation date', async () => {
      const userId = 'user-123';
      const mockReminders = [
        { reminderId: '1', createdAt: '2024-01-01T10:00:00Z' },
        { reminderId: '2', createdAt: '2024-01-02T10:00:00Z' }
      ];

      queryItems.mockResolvedValue(mockReminders);

      const result = await reminderService.getReminders(userId);

      expect(result).toHaveLength(2);
      expect(result[0].reminderId).toBe('2'); // More recent first
    });

    it('should return empty array when no reminders exist', async () => {
      queryItems.mockResolvedValue([]);

      const result = await reminderService.getReminders('user-123');

      expect(result).toEqual([]);
    });
  });

  describe('deleteReminder', () => {
    it('should delete a reminder owned by the user', async () => {
      const userId = 'user-123';
      const reminderId = 'reminder-456';

      getItem.mockResolvedValue({ reminderId, userId });
      deleteItem.mockResolvedValue({});

      const result = await reminderService.deleteReminder(userId, reminderId);

      expect(result).toEqual({ success: true });
      expect(deleteItem).toHaveBeenCalledWith(TABLES.REMINDERS, { reminderId });
    });

    it('should throw error when reminder not found', async () => {
      getItem.mockResolvedValue(null);

      await expect(
        reminderService.deleteReminder('user-123', 'nonexistent')
      ).rejects.toThrow('Reminder not found');
    });

    it('should throw error when user does not own the reminder', async () => {
      getItem.mockResolvedValue({ reminderId: '1', userId: 'other-user' });

      await expect(
        reminderService.deleteReminder('user-123', '1')
      ).rejects.toThrow('Not authorized');
    });
  });
});
