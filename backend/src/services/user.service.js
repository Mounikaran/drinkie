const { TABLES, getItem, updateItem, queryItems } = require('../db/dynamodb');

/**
 * Get user profile by userId
 */
const getProfile = async (userId) => {
  const user = await getItem(TABLES.USERS, { userId });
  
  if (!user) {
    const error = new Error('User not found');
    error.status = 404;
    throw error;
  }

  // Remove sensitive data
  const { password, ...profile } = user;
  return profile;
};

/**
 * Get user by email (using GSI)
 */
const getUserByEmail = async (email) => {
  const users = await queryItems(
    TABLES.USERS,
    'email-index',
    'email = :email',
    { ':email': email }
  );
  
  return users.length > 0 ? users[0] : null;
};

/**
 * Update user settings
 */
const updateSettings = async (userId, updates) => {
  const updateExpressions = [];
  const expressionAttributeValues = {};
  const expressionAttributeNames = {};

  if (updates.hydrationGoal !== undefined) {
    updateExpressions.push('#hg = :hydrationGoal');
    expressionAttributeValues[':hydrationGoal'] = updates.hydrationGoal;
    expressionAttributeNames['#hg'] = 'hydrationGoal';
  }

  if (updates.preferences) {
    updateExpressions.push('#pref = :preferences');
    expressionAttributeValues[':preferences'] = updates.preferences;
    expressionAttributeNames['#pref'] = 'preferences';
  }

  if (updates.name) {
    updateExpressions.push('#name = :name');
    expressionAttributeValues[':name'] = updates.name;
    expressionAttributeNames['#name'] = 'name';
  }

  // Always update updatedAt
  updateExpressions.push('updatedAt = :updatedAt');
  expressionAttributeValues[':updatedAt'] = new Date().toISOString();

  if (updateExpressions.length === 1) {
    // Only updatedAt, nothing to update
    return await getProfile(userId);
  }

  const updatedUser = await updateItem(
    TABLES.USERS,
    { userId },
    `SET ${updateExpressions.join(', ')}`,
    expressionAttributeValues,
    Object.keys(expressionAttributeNames).length > 0 ? expressionAttributeNames : null
  );

  const { password, ...profile } = updatedUser;
  return profile;
};

module.exports = {
  getProfile,
  getUserByEmail,
  updateSettings
};
