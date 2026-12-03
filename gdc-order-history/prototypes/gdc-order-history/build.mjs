// Builds one self-contained page: shared tokens and kit + this module's app and config.
import { build } from 'esbuild';
import fs from 'fs';
const S = '../../shared/src';
await build({ entryPoints: ['src/main.jsx'], bundle: true, minify: true, format: 'iife', target: 'es2019',
  outfile: 'dist/bundle.js', loader: { '.json': 'json', '.jsx': 'jsx' }, nodePaths: [S],
  define: { 'process.env.NODE_ENV': '"production"' }, logLevel: 'warning' });
const css = fs.readFileSync(`${S}/tokens.css`, 'utf8') + '\n' + fs.readFileSync(`${S}/app.css`, 'utf8');
const js = fs.readFileSync('dist/bundle.js', 'utf8').replace(/<\/script/gi, '<\\/script');
const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>GDC Order history prototype</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;600;700&display=swap" rel="stylesheet">
<style>${css}</style></head>
<body><div id="root"></div><script>${js}</script></body></html>`;
fs.writeFileSync('dist/index.html', html);
console.log('built', (html.length / 1024).toFixed(0) + ' KB');
