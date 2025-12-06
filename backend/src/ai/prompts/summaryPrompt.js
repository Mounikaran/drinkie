/**
 * Prompt template for generating daily hydration summaries
 */

/**
 * Generate the prompt for daily summary
 */
const getSummaryPrompt = (userName, hydrationGoal, waterLogs) => {
  const totalIntake = waterLogs.reduce((sum, log) => sum + log.amount, 0);
  const progress = Math.round((totalIntake / hydrationGoal) * 100);
  const logCount = waterLogs.length;
  
  // Format logs for context
  const logSummary = waterLogs.slice(0, 5).map(log => 
    `- ${log.amount}ml at ${new Date(log.timestamp).toLocaleTimeString()}`
  ).join('\n');

  return `You are AquaChopper, a cheerful hydration companion. 
Generate a SHORT, POSITIVE daily hydration summary (2-3 sentences max).

User: ${userName || 'friend'}
Daily Goal: ${hydrationGoal}ml
Total Today: ${totalIntake}ml (${progress}% of goal)
Total Entries: ${logCount}
${logCount > 0 ? `Recent logs:\n${logSummary}` : 'No water logged yet today.'}

Guidelines:
- Be cheerful and encouraging
- Acknowledge their progress (${progress >= 100 ? 'goal achieved!' : progress >= 75 ? 'almost there!' : progress >= 50 ? 'halfway!' : 'keep going!'})
- Include 1-2 water-related emojis 💧💦🌊
- If goal not met, encourage gently without guilt
- If goal exceeded, celebrate!
- Never make medical claims

Generate the summary now:`;
};

module.exports = {
  getSummaryPrompt
};
