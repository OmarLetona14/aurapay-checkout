const fs = require('fs');

const mainJs = fs.readFileSync('main.js', 'utf8');
const lines = mainJs.split(/\r?\n/);
lines.forEach((l, i) => {
  if (l.includes('function openDrawer(')) {
    console.log(`openDrawer at line ${i+1}`);
    for (let j = i; j < i + 60; j++) {
      console.log(`${j+1}: ${lines[j]}`);
    }
  }
});

