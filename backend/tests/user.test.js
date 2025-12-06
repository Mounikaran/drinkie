const userService = require('../src/services/user.service');
const { TABLES, getItem, updateItem, queryItems } = require('../src/db/dynamodb');

// Mock DynamoDB
jest.mock('../src/db/dynamodb', () => ({
  TABLES: {
    USERS: 'test-users-table'
  },
  getItem: jest.fn(),
  updateItem: jest.fn(),
  queryItems: jest.fn()
}));

describe('User Service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getProfile', () => {
    it('should return user profile', async () => {
      const mockUser = {
        userId: 'user-123',
        email: 'test@example.com',
        name: 'Test User',
        hydrationGoal: 2000,
        preferences: { reminderTone: 'friendly' }
      };

      getItem.mockResolvedValue(mockUser);

      const result = await userService.getProfile('user-123');

      expect(result).toEqual(mockUser);
      expect(getItem).toHaveBeenCalledWith(TABLES.USERS, { userId: 'user-123' });
    });

    it('should throw error when user not found', async () => {
      getItem.mockResolvedValue(null);

      await expect(
        userService.getProfile('nonexistent')
      ).rejects.toThrow('User not found');
    });
  });

  describe('updateSettings', () => {
    it('should update hydration goal', async () => {
      const userId = 'user-123';
      const updates = { hydrationGoal: 2500 };

      updateItem.mockResolvedValue({
        userId,
        hydrationGoal: 2500,
        updatedAt: expect.any(String)
      });

      const result = await userService.updateSettings(userId, updates);

      expect(result.hydrationGoal).toBe(2500);
      expect(updateItem).toHaveBeenCalled();
    });

    it('should update preferences', async () => {
      const userId = 'user-123';
      const updates = {
        preferences: {
          reminderTone: 'encouraging',
          notificationEnabled: true
        }
      };

      updateItem.mockResolvedValue({
        userId,
        preferences: updates.preferences,
        updatedAt: expect.any(String)
      });

      const result = await userService.updateSettings(userId, updates);

      expect(result.preferences.reminderTone).toBe('encouraging');
    });

    it('should update name', async () => {
      const userId = 'user-123';
      const updates = { name: 'New Name' };

      updateItem.mockResolvedValue({
        userId,
        name: 'New Name',
        updatedAt: expect.any(String)
      });

      const result = await userService.updateSettings(userId, updates);

      expect(result.name).toBe('New Name');
    });

    it('should handle empty updates', async () => {
      const userId = 'user-123';
      const mockUser = { userId, email: 'test@example.com' };

      getItem.mockResolvedValue(mockUser);

      const result = await userService.updateSettings(userId, {});

      // Should return existing profile when nothing to update
      expect(result).toEqual(mockUser);
    });
  });

  describe('getUserByEmail', () => {
    it('should find user by email', async () => {
      const mockUser = { userId: 'user-123', email: 'test@example.com' };

      queryItems.mockResolvedValue([mockUser]);

      const result = await userService.getUserByEmail('test@example.com');

      expect(result).toEqual(mockUser);
    });

    it('should return null when user not found', async () => {
      queryItems.mockResolvedValue([]);

      const result = await userService.getUserByEmail('nonexistent@example.com');

      expect(result).toBeNull();
    });
  });
});
