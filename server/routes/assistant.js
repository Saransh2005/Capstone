import express from 'express';
import { generateAssistantResponse } from '../services/assistantRAG.js';
import { Scheme } from '../models/Scheme.js';
import { INITIAL_SCHEMES } from '../data/schemes.js';

export const assistantRouter = express.Router();

// POST /api/assistant/chat
assistantRouter.post('/chat', async (req, res) => {
  try {
    const { query, language = 'en', activeScheme = null, profile = null } = req.body;
    if (!query || typeof query !== 'string') {
      return res.status(400).json({ success: false, message: 'query is required' });
    }

    let schemes = INITIAL_SCHEMES;
    try {
      const dbSchemes = await Scheme.find().lean();
      if (dbSchemes && dbSchemes.length > 0) {
        schemes = dbSchemes;
      }
    } catch (e) {
      schemes = INITIAL_SCHEMES;
    }

    const response = generateAssistantResponse({ query, language, activeScheme, profile, schemes });
    return res.json({
      success: true,
      data: response
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

