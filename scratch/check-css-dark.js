const fs = require('fs');

const css = fs.readFileSync('styles.css', 'utf8');
const lines = css.split(/\r?\n/);
lines.forEach((l, i) => {
  if (l.includes('modal') || l.includes('card') || l.includes('dark')) {
    if (l.includes('{') || l.includes('color')) {
      console.log(`L${i+1}: ${l.trim()}`);
    }
  }
});

