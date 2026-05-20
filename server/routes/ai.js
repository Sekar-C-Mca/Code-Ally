import express from 'express';
import { buildHintResponse, getAiSystemOverview } from '../ai/hintService.js';

const router = express.Router();

router.get('/health', (_req, res) => {
  res.json({ status: 'ok', system: 'ai-hints', mode: 'hint-only' });
});

router.get('/overview', (_req, res) => {
  res.json(getAiSystemOverview());
});

router.post('/hints', (req, res) => {
  const { context, goal, language } = req.body ?? {};
  const response = buildHintResponse({ context, goal, language });
  res.json(response);
});

export default router;