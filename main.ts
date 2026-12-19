import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
// Retro-futuristic mission patch for an autonomous night-shift operator.
const here = dirname(fileURLToPath(import.meta.url));
const bot = process.env.MAKEFUN_BOT_DIR ?? here;
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
copyFileSync(join(bot, 'art.jpg'), join(out, 'entry.png'));
