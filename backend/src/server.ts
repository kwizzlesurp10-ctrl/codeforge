import express from 'express';
import dotenv from 'dotenv';
import { generateText } from './agents/textGenerator.js';
import { errorHandler } from './middleware/errorHandler.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Text generation endpoint
app.post('/api/generate', async (req, res, next) => {
  try {
    const { prompt, model } = req.body;

    if (!prompt || typeof prompt !== 'string') {
      return res.status(400).json({ 
        error: 'Invalid request: prompt is required and must be a string' 
      });
    }

    const result = await generateText(prompt, model);
    res.json({ 
      response: result,
      model: model || process.env.DEFAULT_MODEL || 'Qwen/Qwen2.5-7B-Instruct'
    });
  } catch (error) {
    next(error);
  }
});

// Error handling middleware
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 CodeForge Agent server running at http://localhost:${PORT}`);
  console.log(`📝 Health check: http://localhost:${PORT}/health`);
});

