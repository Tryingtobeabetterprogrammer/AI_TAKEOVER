import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config({ path: '../../.env' });

// Supported LLM providers
const providers = {
  openai: {
    name: 'OpenAI',
    models: ['gpt-4', 'gpt-3.5-turbo', 'dall-e-3', 'dall-e-2'],
    baseUrl: 'https://api.openai.com/v1',
    requiredEnvVars: ['OPENAI_API_KEY']
  },
  anthropic: {
    name: 'Anthropic',
    models: ['claude-2', 'claude-instant-1'],
    baseUrl: 'https://api.anthropic.com/v1',
    requiredEnvVars: ['ANTHROPIC_API_KEY']
  },
  // Add more providers as needed
};

// Get active provider configuration
const getActiveProvider = () => {
  const activeProvider = process.env.LLM_PROVIDER || 'openai';
  const provider = providers[activeProvider];
  
  if (!provider) {
    throw new Error(`Unsupported LLM provider: ${activeProvider}`);
  }

  // Check for required environment variables
  provider.requiredEnvVars.forEach(envVar => {
    if (!process.env[envVar]) {
      throw new Error(`Missing required environment variable: ${envVar} for provider ${activeProvider}`);
    }
  });

  return {
    ...provider,
    id: activeProvider
  };
};

export default {
  providers,
  getActiveProvider,
  // Default model configurations
  defaultModels: {
    chat: 'gpt-4',
    image: 'dall-e-3'
  }
};