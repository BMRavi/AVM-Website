import fs from 'fs';
import { JSDOM } from 'jsdom';

const html = fs.readFileSync('/tmp/lmggt.html', 'utf-8');
const dom = new JSDOM(html);
const document = dom.window.document;

function clean(text) {
  return text.replace(/\s+/g, ' ').trim();
}

const data = {
  headings: Array.from(document.querySelectorAll('h1, h2, h3')).map(el => clean(el.textContent)).filter(t => t.length > 0),
  paragraphs: Array.from(document.querySelectorAll('p')).map(el => clean(el.textContent)).filter(t => t.length > 0),
  images: Array.from(document.querySelectorAll('img')).map(el => {
    let src = el.src;
    if (src.startsWith('/')) src = 'https://lmggt.com' + src;
    return { alt: clean(el.alt || ''), src };
  }).filter(img => img.src)
};

console.log(JSON.stringify(data, null, 2));
