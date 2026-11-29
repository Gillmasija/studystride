import { cp, rm, mkdir } from 'node:fs/promises';
await rm('dist', { recursive:true, force:true }); await mkdir('dist');
for (const file of ['index.html','planner.html','review.html','styles.css','favicon.svg']) await cp(file, `dist/${file}`);
await cp('js', 'dist/js', { recursive:true });
console.log('build passed (3 pages)');
