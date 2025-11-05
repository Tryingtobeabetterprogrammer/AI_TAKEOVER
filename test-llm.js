// Load environment variables first
import dotenv from 'dotenv';
dotenv.config({ path: './.env' });

// Then import other modules
import llmService from './src/services/llmServices.js';

async function testImageGeneration() {
  try {
    console.log('Testing OpenAI image generation...');
    console.log('Environment:', process.env.NODE_ENV || 'development');
    
    // Verify API key is loaded
    if (!process.env.OPENAI_API_KEY) {
      throw new Error('OPENAI_API_KEY is not set in environment variables');
    }
    console.log('API Key:', process.env.OPENAI_API_KEY ? '***' + process.env.OPENAI_API_KEY.slice(-4) : 'Not found');
    
    // Simple test prompt
    const prompt = 'A simple red apple on a white background';
    console.log('Using prompt:', prompt);
    
    // Test with minimal parameters
    const images = await llmService.generateImage(prompt, {
      size: '256x256',  // Smallest possible size
      model: 'dall-e-2',
      n: 1
    });
    
    console.log('\n✅ Success! Generated image URL:');
    console.log(images[0].url);
    
    if (images[0].revisedPrompt) {
      console.log('\nRevised prompt used:');
      console.log(images[0].revisedPrompt);
    }
  } catch (error) {
    console.error('\n❌ Test failed with error:');
    console.error('Message:', error.message);
    
    if (error.response) {
      console.error('\nResponse status:', error.response.status);
      console.error('Response data:', JSON.stringify(error.response.data, null, 2));
    }
    
    if (error.request) {
      console.error('\nRequest made but no response received');
      console.error('Request config:', {
        url: error.config?.url,
        method: error.config?.method,
        data: error.config?.data
      });
    }
    
    console.error('\nStack trace:', error.stack);
  }
}

// Run the test
testImageGeneration();