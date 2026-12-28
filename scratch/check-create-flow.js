const fs = require('fs');

const mainJs = fs.readFileSync('main.js', 'utf8');
const lines = mainJs.split(/\r?\n/);

console.log('--- Lines 3240-3360 ---');
for (let i = 3240; i < 3360; i++) {
  if (lines[i]) console.log(`${i+1}: ${lines[i]}`);
}

console.log('--- Lines 3570-3630 ---');
for (let i = 3570; i < 3630; i++) {
  if (lines[i]) console.log(`${i+1}: ${lines[i]}`);
}

