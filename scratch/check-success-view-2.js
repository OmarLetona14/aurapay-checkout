const fs = require('fs');

const indexHtml = fs.readFileSync('index.html', 'utf8');
const idx = indexHtml.indexOf('id="create-modal-success-view"');
console.log(indexHtml.substring(idx + 1200, idx + 2800));

