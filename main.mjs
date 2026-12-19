import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';

const KEY = /(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g;
const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const CARD = /\b(?:\d{4}[- ]?){3}\d{4}\b/g;

// Order matters: keys first, then emails, then card numbers (official spec).
const scrub = (s) => s.replace(KEY, '[KEY]').replace(EMAIL, '[EMAIL]').replace(CARD, '[CARD]');

if (existsSync('/input')) {
  mkdirSync('/output', { recursive: true });
  for (const f of readdirSync('/input')) {
    if (f.endsWith('.in')) {
      writeFileSync('/output/' + f.slice(0, -3) + '.out', scrub(readFileSync('/input/' + f, 'utf8')));
    }
  }
} else {
  // stdin/stdout mode for the public sample.
  process.stdout.write(scrub(readFileSync(0, 'utf8')));
}
