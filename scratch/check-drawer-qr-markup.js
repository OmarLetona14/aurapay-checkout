const fs = require('fs');

const indexHtml = fs.readFileSync('index.html', 'utf8');
const lines = indexHtml.split(/\r?\n/);
lines.forEach((l, i) => {
  if (l.includes('drawer-header-qr-btn') || l.includes('drawer-qr-section')) {
    console.log(`L${i+1}: ${l}`);
    for (let j = Math.max(0, i - 5); j <= Math.min(lines.length - 1, i + 10); j++) {
      console.log(`  ${j+1}: ${lines[j]}`);
    }
  }
});

