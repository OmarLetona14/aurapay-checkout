const fs = require('fs');

const mainJs = fs.readFileSync('main.js', 'utf8');
const lines = mainJs.split(/\r?\n/);
lines.forEach((l, i) => {
  if (l.includes('function handleCreateLink(')) {
    for (let j = i; j < i + 35; j++) {
      console.log(`${j+1}: ${lines[j]}`);
    }
  }
});

