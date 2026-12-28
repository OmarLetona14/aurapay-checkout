const fs = require('fs');

const indexHtml = fs.readFileSync('index.html', 'utf8');
const s = indexHtml.indexOf('id="user-modal-content"');
console.log(indexHtml.substring(s - 50, s + 300));

