function compactContext(detected) {
  return detected.hasCodeLikeStructure ? 'code context received' : 'no code context received';
}

export function createIntuitionHints(analysis) {
  const { detected } = analysis;
  const hints = [
    `I can see ${compactContext(detected)} and about ${detected.lineCount} line(s) of input.`,
    'Trace the data flow first, then inspect the branch that decides the output.',
    'If the output looks wrong, check for missing validation before any transformation step.',
  ];

  if (detected.asyncCount > 0) {
    hints.push('Watch the async boundary: a promise or network call may be resolving later than the UI expects.');
  }

  if (detected.apiCount > 0) {
    hints.push('For external calls, verify request shape, response shape, and fallback behavior.');
  }

  if (detected.loopCount > 0) {
    hints.push('A loop or collection transform may be over-processing items or skipping an edge case.');
  }

  if (detected.stateCount > 0) {
    hints.push('If this is React, stale state or an effect dependency can explain inconsistent hints.');
  }

  hints.push('I will keep the answer at intuition level: no exact code, no copy-paste solution.');

  return hints;
}