import { jest, describe, it, expect, beforeEach } from "@jest/globals";

// Mock DynamoDB module before importing
const mockGetItem = jest.fn();
const mockUpdateItem = jest.fn();
const mockQueryItems = jest.fn();

jest.unstable_mockModule("../src/db/dynamodb.js", () => ({
  TABLES: {
    USERS: "test-users-table",
  },
  getItem: mockGetItem,
  updateItem: mockUpdateItem,
  queryItems: mockQueryItems,
}));

// Import after mocking
const { getProfile, updateSettings, getUserByEmail } = await import(
  "../src/services/user.service.js"
);

describe("User Service", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("getProfile", () => {
    it("should return user profile", async () => {
      const mockUser = {
        userId: "user-123",
        email: "test@example.com",
        name: "Test User",
        hydrationGoal: 2000,
        preferences: { reminderTone: "friendly" },
      };

      mockGetItem.mockResolvedValue(mockUser);

      const result = await getProfile("user-123");

      expect(result).toEqual(mockUser);
      expect(mockGetItem).toHaveBeenCalledWith("test-users-table", {
        userId: "user-123",
      });
    });

    it("should throw error when user not found", async () => {
      mockGetItem.mockResolvedValue(null);

      await expect(getProfile("nonexistent")).rejects.toThrow("User not found");
    });
  });

  describe("updateSettings", () => {
    it("should update hydration goal", async () => {
      const userId = "user-123";
      const updates = { hydrationGoal: 2500 };

      mockUpdateItem.mockResolvedValue({
        userId,
        hydrationGoal: 2500,
        updatedAt: expect.any(String),
      });

      const result = await updateSettings(userId, updates);

      expect(result.hydrationGoal).toBe(2500);
      expect(mockUpdateItem).toHaveBeenCalled();
    });

    it("should update preferences", async () => {
      const userId = "user-123";
      const updates = {
        preferences: {
          reminderTone: "encouraging",
          notificationEnabled: true,
        },
      };

      mockUpdateItem.mockResolvedValue({
        userId,
        preferences: updates.preferences,
        updatedAt: expect.any(String),
      });

      const result = await updateSettings(userId, updates);

      expect(result.preferences.reminderTone).toBe("encouraging");
    });

    it("should update name", async () => {
      const userId = "user-123";
      const updates = { name: "New Name" };

      mockUpdateItem.mockResolvedValue({
        userId,
        name: "New Name",
        updatedAt: expect.any(String),
      });

      const result = await updateSettings(userId, updates);

      expect(result.name).toBe("New Name");
    });

    it("should handle empty updates", async () => {
      const userId = "user-123";
      const mockUser = { userId, email: "test@example.com" };

      mockGetItem.mockResolvedValue(mockUser);

      const result = await updateSettings(userId, {});

      // Should return existing profile when nothing to update
      expect(result).toEqual(mockUser);
    });
  });

  describe("getUserByEmail", () => {
    it("should find user by email", async () => {
      const mockUser = { userId: "user-123", email: "test@example.com" };

      mockQueryItems.mockResolvedValue([mockUser]);

      const result = await getUserByEmail("test@example.com");

      expect(result).toEqual(mockUser);
    });

    it("should return null when user not found", async () => {
      mockQueryItems.mockResolvedValue([]);

      const result = await getUserByEmail("nonexistent@example.com");

      expect(result).toBeNull();
    });
  });
});
