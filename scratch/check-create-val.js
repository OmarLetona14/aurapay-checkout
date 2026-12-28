const fs = require('fs');

const mainJs = fs.readFileSync('main.js', 'utf8');
const lines = mainJs.split(/\r?\n/);
for (let i = 3450; i < 3500; i++) {
  if (lines[i]) console.log(`${i+1}: ${lines[i]}`);
}

