const fs = require('fs');

const indexHtml = fs.readFileSync('index.html', 'utf8');

const sIdx = indexHtml.indexOf('id="create-modal-success-view"');
const eIdx = indexHtml.indexOf('</div>', indexHtml.indexOf('closeCreateModal()', sIdx));
console.log('Current create-modal-success-view:');
console.log(indexHtml.substring(sIdx, eIdx + 20));

