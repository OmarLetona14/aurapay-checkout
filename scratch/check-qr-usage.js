const fs = require('fs');

const indexHtml = fs.readFileSync('index.html', 'utf8');
const mainJs = fs.readFileSync('main.js', 'utf8');

console.log('--- QR in index.html ---');
const idxMatches = indexHtml.match(/<[^>]*qr[^>]*>/gi) || [];
idxMatches.forEach(m => console.log(m.substring(0, 120)));

console.log('--- QR functions/vars in main.js ---');
const mainLines = mainJs.split(/\r?\n/);
mainLines.forEach((l, i) => {
  if (/function\s+\w*qr\w*|window\.\w*qr\w*/i.test(l)) {
    console.log(`L${i+1}: ${l.trim()}`);
  }
});

