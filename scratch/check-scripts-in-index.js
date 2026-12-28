const fs = require('fs');

const indexHtml = fs.readFileSync('index.html', 'utf8');

const scriptTags = indexHtml.match(/<script\b[^>]*>/gi);
console.log('Script tags in index.html:', scriptTags);

console.log('Does index.html have inline openDrawer?');
console.log(indexHtml.includes('function openDrawer('));

console.log('Does index.html have inline renderTransactionsReport?');
console.log(indexHtml.includes('function renderTransactionsReport('));

