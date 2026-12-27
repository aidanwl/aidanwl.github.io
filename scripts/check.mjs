// Verify every local page and file link. Also protect the original public
// asset paths independently of links that might get removed during editing.
import { parse } from 'parse5';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, sep } from 'node:path';
import { createHash } from 'node:crypto';
const out = process.argv[2] || 'dist';
const host = 'https://aidanwl.github.io';
const original = JSON.parse(readFileSync('migration/original-sha256.json','utf8'));
const missing = new Set();
const linked = new Set();
let pages = 0;
let count = 0;
function walk(node, page) {
  for (const attr of node.attrs ?? []) {
    if (!['href','src','poster'].includes(attr.name)) continue;
    const value = attr.value;
    if (!value || value.startsWith('#')) continue;
    const url = new URL(value, host + '/' + page);
    if (url.origin !== host) continue;
    let path = decodeURIComponent(url.pathname).slice(1);
    if (!path || path.endsWith('/')) path += 'index.html';
    if (!existsSync(join(out,path))) missing.add(page + ' → ' + path);
    if (['a','img','video','source'].includes(node.tagName)) linked.add(path);
    count++;
  }
  for (const child of node.childNodes ?? []) walk(child,page);
}
for (const file of readdirSync(out,{recursive:true})) {
  if (!file.endsWith('.html')) continue;
  pages++;
  walk(parse(readFileSync(join(out,file),'utf8')),file.split(sep).join('/'));
}
let verified = 0;
for (const [file,hash] of Object.entries(original)) {
  // The previous portrait was deliberately retired. Check the new one via its page links.
  if (file === 'assets/Headshot.jpg') continue;
  if (!/^(reports|assets)\//.test(file)) continue;
  if (!linked.has(file)) missing.add('Unlinked original file ' + file);
  if (!existsSync(join(out,file))) { missing.add(file); continue; }
  const actual = createHash('sha256').update(readFileSync(join(out,file))).digest('hex');
  if (hash === actual) verified++;
  else console.warn('Changed since the original site — check this was intended: ' + file);
}
for (const page of ['index.html','projects/index.html']) if (!existsSync(join(out,page))) missing.add(page);
if (missing.size) throw Error([...missing].join('\n'));
console.log(pages + ' pages, ' + count + ' local references checked, ' + verified + ' original files byte-identical.');
