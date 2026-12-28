const fs = require('fs');

const mainJs = fs.readFileSync('main.js', 'utf8');
const lines = mainJs.split(/\r?\n/);
for (let i = 3400; i < 3450; i++) {
  if (lines[i]) console.log(`${i+1}: ${lines[i]}`);
}

