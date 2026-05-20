function countMatches(value, pattern) {
  const matches = value.match(pattern);
  return matches ? matches.length : 0;
}

function cleanContext(context) {
  return String(context ?? '').trim();
}

export function analyzeCodeContext({ context = '', goal = '', language = '' }) {
  const normalizedContext = cleanContext(context);
  const normalizedGoal = String(goal ?? '').trim();
  const normalizedLanguage = String(language ?? '').trim();

  const lines = normalizedContext ? normalizedContext.split('\n') : [];
  const functionCount = countMatches(normalizedContext, /\bfunction\b|\b=>\s*\{|\bdef\b/g);
  const loopCount = countMatches(normalizedContext, /\bfor\b|\bwhile\b|\bmap\(|\bfilter\(|\breduce\(/g);
  const asyncCount = countMatches(normalizedContext, /\basync\b|\bawait\b|Promise\./g);
  const importCount = countMatches(normalizedContext, /\bimport\b|\brequire\(/g);
  const stateCount = countMatches(normalizedContext, /useState\(|useEffect\(|useMemo\(|useCallback\(/g);
  const apiCount = countMatches(normalizedContext, /fetch\(|axios\.|http\.|express\./g);

  const detected = {
    language: normalizedLanguage || inferLanguage(normalizedContext),
    hasCodeLikeStructure: normalizedContext.length > 0,
    functionCount,
    loopCount,
    asyncCount,
    importCount,
    stateCount,
    apiCount,
    lineCount: lines.length,
  };

  const summaryParts = [];
  if (normalizedGoal) summaryParts.push(`goal: ${normalizedGoal}`);
  if (normalizedLanguage) summaryParts.push(`language: ${normalizedLanguage}`);
  summaryParts.push(`lines: ${lines.length}`);
  summaryParts.push(`functions: ${functionCount}`);
  summaryParts.push(`async calls: ${asyncCount}`);

  return {
    summary: summaryParts.join(' | '),
    detected,
    nextQuestions: buildFollowUpQuestions(detected),
  };
}

function inferLanguage(context) {
  if (/import\s+.*from\s+['"][^'"]+['"]/.test(context)) return 'javascript-or-typescript';
  if (/\bdef\b/.test(context)) return 'python';
  if (/\bfunc\b|package\s+main/.test(context)) return 'go';
  if (/\bclass\b/.test(context) && /\bpublic\b|\bprivate\b/.test(context)) return 'java-or-csharp';
  return 'unknown';
}

function buildFollowUpQuestions(detected) {
  const questions = [];

  if (detected.functionCount === 0) {
    questions.push('Where is the main decision point or handler for this flow?');
  }

  if (detected.asyncCount > 0) {
    questions.push('Which async boundary could fail or return stale data?');
  }

  if (detected.apiCount > 0) {
    questions.push('Is the external request validated, rate-limited, and error-handled?');
  }

  if (detected.stateCount > 0) {
    questions.push('Could state updates or stale closures change the outcome?');
  }

  if (questions.length === 0) {
    questions.push('What assumption in the control flow is most fragile?');
  }

  return questions;
}