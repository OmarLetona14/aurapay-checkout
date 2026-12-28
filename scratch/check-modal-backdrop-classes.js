const fs = require('fs');

const indexHtml = fs.readFileSync('index.html', 'utf8');
const idx = indexHtml.indexOf('id="modal-backdrop"');
console.log(indexHtml.substring(idx - 50, idx + 250));

