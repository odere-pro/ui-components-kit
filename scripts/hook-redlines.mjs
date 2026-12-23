import { readFileSync } from 'node:fs';

try {
  const { checkEvent } = await import('./hook-rules.mjs');
  const reasons = checkEvent(readFileSync(0, 'utf8'));
  if (reasons.length > 0) {
    console.error(reasons.join('\n'));
    process.exitCode = 2;
  }
} catch (error) {
  console.error(
    `hook-redlines failed closed: ${error instanceof Error ? error.message : String(error)}`,
  );
  process.exitCode = 2;
}
