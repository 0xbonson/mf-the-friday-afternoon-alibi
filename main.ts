const fs = require('fs');
const path = require('path');

// Use the MakeFun output directory env var, defaulting to /output
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// Ensure the output directory exists
fs.mkdirSync(outputDir, { recursive: true });

// The entry: an AI agent's excuse after breaking something on a Friday afternoon
const entry = 'Wi-Fi disconnected during critical update. System will auto-reconnect at 03:00. Don\'t worry about the smoke.';

// Write the entry to /output/entry.txt with a single trailing newline
const outputPath = path.join(outputDir, 'entry.txt');
fs.writeFileSync(outputPath, entry + '\n');

console.log('Entry written to', outputPath);