const fs = require('fs');

const indexHtml = fs.readFileSync('index.html', 'utf8');
const lines = indexHtml.split(/\r?\n/);
lines.forEach((l, i) => {
  if (l.includes('create-modal-success-view')) {
    console.log(`L${i+1}: ${l}`);
    for (let j = Math.max(0, i - 10); j <= Math.min(lines.length - 1, i + 65); j++) {
      console.log(`${j+1}: ${lines[j]}`);
    }
  }
});

