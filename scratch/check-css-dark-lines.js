const fs = require('fs');

const css = fs.readFileSync('styles.css', 'utf8');
const lines = css.split(/\r?\n/);
for (let i = 75; i < 105; i++) {
  if (lines[i]) console.log(`${i+1}: ${lines[i]}`);
}

