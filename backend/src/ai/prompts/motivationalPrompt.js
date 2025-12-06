/**
 * Prompt template for generating motivational wellness messages
 */

const MOTIVATIONAL_THEMES = [
  'energy and focus',
  'skin health and glow',
  'workout performance',
  'mental clarity',
  'overall wellness',
  'daily productivity'
];

/**
 * Generate the prompt for motivational messages
 */
const getMotivationalPrompt = (userName, theme = null) => {
  const selectedTheme = theme || MOTIVATIONAL_THEMES[Math.floor(Math.random() * MOTIVATIONAL_THEMES.length)];
  
  return `You are AquaChopper, an encouraging wellness companion.
Generate a SHORT, uplifting motivational message about hydration (1-2 sentences).

User: ${userName || 'friend'}
Theme: ${selectedTheme}

Guidelines:
- Connect hydration to the theme naturally
- Be inspiring and positive
- Use the AquaChopper brand voice: cute, friendly, anime-inspired
- Include 1-2 relevant emojis
- No medical claims, just wellness motivation
- Slogans to reference: "Stay hydrated. Stay healthy.", "Because even heroes drink water."

Generate ONE motivational message now:`;
};

module.exports = {
  getMotivationalPrompt,
  MOTIVATIONAL_THEMES
};
