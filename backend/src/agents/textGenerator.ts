import { HfInference } from '@huggingface/inference';
import dotenv from 'dotenv';

dotenv.config();

const HF_API_KEY = process.env.HF_API_KEY;

if (!HF_API_KEY) {
  throw new Error('HF_API_KEY environment variable is required');
}

const hf = new HfInference(HF_API_KEY);

/**
 * Generate text using Hugging Face inference API
 * @param prompt - The input prompt for text generation
 * @param model - Optional model override (defaults to Qwen2.5-7B-Instruct)
 * @returns Generated text response
 */
export async function generateText(
  prompt: string,
  model?: string
): Promise<string> {
  const modelId = model || process.env.DEFAULT_MODEL || 'Qwen/Qwen2.5-7B-Instruct';

  try {
    const response = await hf.textGeneration({
      model: modelId,
      inputs: prompt,
      parameters: {
        max_new_tokens: 512,
        temperature: 0.7,
        top_p: 0.9,
        return_full_text: false,
      },
    });

    // Handle different response formats
    if (typeof response === 'string') {
      return response;
    }

    if (Array.isArray(response) && response.length > 0) {
      return response[0].generated_text || '';
    }

    if (response && typeof response === 'object' && 'generated_text' in response) {
      return (response as { generated_text: string }).generated_text;
    }

    throw new Error('Unexpected response format from Hugging Face API');
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Hugging Face inference error: ${error.message}`);
    }
    throw new Error('Unknown error occurred during text generation');
  }
}

