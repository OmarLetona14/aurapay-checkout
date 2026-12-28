const fs = require('fs');

const mainJs = fs.readFileSync('main.js', 'utf8');
const lines = mainJs.split(/\r?\n/);
for (let i = 3520; i < 3560; i++) {
  if (lines[i]) console.log(`${i+1}: ${lines[i]}`);
}

