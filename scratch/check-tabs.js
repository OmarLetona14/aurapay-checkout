const fs = require('fs');

const indexHtml = fs.readFileSync('index.html', 'utf8');
const mainJs = fs.readFileSync('main.js', 'utf8');

console.log('--- Search switchTab in main.js ---');
const lines = mainJs.split(/\r?\n/);
lines.forEach((l, i) => {
  if (l.includes('switchTab') || l.includes('tab-')) {
    if (l.trim().startsWith('function switchTab') || l.includes('tab-enlaces') || l.includes('tab-links') || l.includes('tab-transacciones')) {
      console.log(`L${i+1}: ${l.trim()}`);
    }
  }
});

