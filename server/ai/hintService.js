import { analyzeCodeContext } from './contextAnalyzer.js';
import { createIntuitionHints } from './hintRules.js';

export function getAiSystemOverview() {
  return {
    name: 'Code Ally AI hints',
    purpose: 'Turn user-provided code context into intuition hints without revealing exact code.',
    pipeline: [
      'collect context',
      'normalize and inspect structure',
      'detect likely intent and risk areas',
      'generate hint-only guidance',
    ],
    guarantees: [
      'no exact code output',
      'no full solution synthesis',
      'focus on reasoning, direction, and debugging cues',
    ],
  };
}

export function buildHintResponse({ context = '', goal = '', language = '' }) {
  const analysis = analyzeCodeContext({ context, goal, language });
  const hints = createIntuitionHints(analysis);

  return {
    mode: 'hint-only',
    summary: analysis.summary,
    detected: analysis.detected,
    hints,
    nextQuestions: analysis.nextQuestions,
  };
}