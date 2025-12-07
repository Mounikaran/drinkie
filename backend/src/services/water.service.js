import { v4 as uuidv4 } from "uuid";
import { TABLES, putItem, queryItems, deleteItem } from "../db/dynamodb.js";

/**
 * Log a water intake event
 */
const logWaterIntake = async (userId, { amount, unit = "ml", note }) => {
  // Convert oz to ml if needed
  const amountInMl = unit === "oz" ? Math.round(amount * 29.5735) : amount;

  const logId = uuidv4();
  const timestamp = new Date().toISOString();

  const waterLog = {
    logId,
    userId,
    amount: amountInMl,
    originalAmount: amount,
    unit,
    note: note || "",
    timestamp,
    createdAt: timestamp,
  };

  await putItem(TABLES.WATER_LOGS, waterLog);

  return waterLog;
};

/**
 * Get water logs for today
 */
const getTodayLogs = async (userId) => {
  // Get start and end of today in ISO format
  const now = new Date();
  const startOfDay = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  ).toISOString();
  const endOfDay = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1
  ).toISOString();

  const logs = await queryItems(
    TABLES.WATER_LOGS,
    "userId-timestamp-index",
    "userId = :userId AND #ts BETWEEN :startOfDay AND :endOfDay",
    {
      ":userId": userId,
      ":startOfDay": startOfDay,
      ":endOfDay": endOfDay,
    },
    { "#ts": "timestamp" }
  );

  // Calculate total intake
  const totalIntake = logs.reduce((sum, log) => sum + log.amount, 0);

  return {
    logs: logs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)),
    totalIntake,
    count: logs.length,
    date: startOfDay.split("T")[0],
  };
};

/**
 * Get water logs for a date range
 */
const getLogsByDateRange = async (userId, startDate, endDate) => {
  const logs = await queryItems(
    TABLES.WATER_LOGS,
    "userId-timestamp-index",
    "userId = :userId AND #ts BETWEEN :startDate AND :endDate",
    {
      ":userId": userId,
      ":startDate": startDate,
      ":endDate": endDate,
    },
    { "#ts": "timestamp" }
  );

  return logs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
};

/**
 * Update a water log
 */
const updateWaterLog = async (userId, logId, updateData) => {
  const { amount, unit = "ml", note } = updateData;
  
  // Convert oz to ml if needed
  const amountInMl = unit === "oz" ? Math.round(amount * 29.5735) : amount;
  
  const updatedLog = {
    logId,
    userId,
    amount: amountInMl,
    originalAmount: amount,
    unit,
    note: note || "",
    updatedAt: new Date().toISOString()
  };

  await putItem(TABLES.WATER_LOGS, updatedLog);
  return updatedLog;
};

/**
 * Delete a water log
 */
const deleteWaterLog = async (userId, logId) => {
  await deleteItem(TABLES.WATER_LOGS, {
    logId,
    userId
  });
  
  return { success: true };
};

export { logWaterIntake, getTodayLogs, getLogsByDateRange, updateWaterLog, deleteWaterLog };
