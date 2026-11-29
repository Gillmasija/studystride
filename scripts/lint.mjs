import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
const files = [];
async function walk(dir) { for (const entry of await readdir(dir, { withFileTypes:true })) { const path = join(dir, entry.name); if (entry.isDirectory() && !['.git','dist','node_modules'].includes(entry.name)) await walk(path); else if (entry.isFile() && /\.(html|css|js|svg|md)$/.test(entry.name)) files.push(path); } }
await walk('.');
for (const file of files) { const text = await readFile(file, 'utf8'); if (/\t/.test(text)) throw new Error(`${file}: tabs are not allowed`); if (/\r\n/.test(text)) throw new Error(`${file}: use LF newlines`); }
console.log(`lint passed (${files.length} files)`);
