const { ChatOpenAI } = require('@langchain/openai');
const { ChatGoogleGenerativeAI } = require('@langchain/google-genai');
const { SSMClient, GetParameterCommand } = require('@aws-sdk/client-ssm');

let openAIApiKey = null;

const ssmClient = new SSMClient({
  region: process.env.AWS_REGION || 'us-east-1'
});

/**
 * Get OpenAI API key from SSM Parameter Store or environment
 */
const getApiKey = async () => {
  if (openAIApiKey) return openAIApiKey;
  
  // Try environment variable first (for local dev)
  if (process.env.OPENAI_API_KEY) {
    openAIApiKey = process.env.OPENAI_API_KEY;
    return openAIApiKey;
  }

  // Get from SSM Parameter Store
  try {
    const command = new GetParameterCommand({
      Name: `/drinkie/${process.env.STAGE || 'dev'}/openai-api-key`,
      WithDecryption: true
    });
    const response = await ssmClient.send(command);
    openAIApiKey = response.Parameter.Value;
    return openAIApiKey;
  } catch (error) {
    console.error('Failed to get API key from SSM:', error);
    throw new Error('OpenAI API key not configured');
  }
};

/**
 * Create and return a configured ChatOpenAI instance
 */
const getChatModel = async (options = {}) => {
  const apiKey = await getApiKey();
  
  return new ChatOpenAI({
    openAIApiKey: apiKey,
    modelName: options.model || 'gpt-3.5-turbo',
    temperature: options.temperature ?? 0.7,
    maxTokens: options.maxTokens || 150
  });
};

module.exports = {
  getApiKey,
  getChatModel
};
