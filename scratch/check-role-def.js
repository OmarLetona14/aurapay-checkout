const fs = require('fs');

const mainJs = fs.readFileSync('main.js', 'utf8');
const lines = mainJs.split(/\r?\n/);
for (let i = 2985; i < 3020; i++) {
  if (lines[i]) console.log(`${i+1}: ${lines[i]}`);
}

