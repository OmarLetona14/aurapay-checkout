const fs = require('fs');

const mainJs = fs.readFileSync('main.js', 'utf8');
const lines = mainJs.split(/\r?\n/);
lines.forEach((l, i) => {
  if (l.includes('function copyGeneratedLink') || l.includes('activeSuccessUrl')) {
    console.log(`L${i+1}: ${l}`);
    for (let j = Math.max(0, i - 3); j <= Math.min(lines.length - 1, i + 20); j++) {
      console.log(`  ${j+1}: ${lines[j]}`);
    }
  }
});

