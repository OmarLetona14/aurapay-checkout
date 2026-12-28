const fs = require('fs');

const indexHtml = fs.readFileSync('index.html', 'utf8');
const s = indexHtml.indexOf('id="create-success-tx-id"');
console.log(indexHtml.substring(s - 150, s + 350));

