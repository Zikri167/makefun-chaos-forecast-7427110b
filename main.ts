import { mkdirSync, writeFileSync } from 'node:fs';

const dir = process.env.OUTPUT_DIR ?? '/output';
mkdirSync(dir, { recursive: true });

const line = "2027: at the register she splits strangers' $6.47 milk into 4 payments; nightly her daughter asks, 'Is milk on rent now, Mom?'";

writeFileSync(`${dir}/entry.txt`, line + '\n');
