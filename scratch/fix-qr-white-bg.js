const fs = require('fs');

let indexHtml = fs.readFileSync('index.html', 'utf8');

// Ensure QR image container has background-color: #ffffff !important
indexHtml = indexHtml.replace(
  'class="w-28 h-28 bg-white border border-gray-200 rounded-lg p-1.5 flex items-center justify-center shrink-0 shadow-2xs"',
  'class="w-28 h-28 bg-white border border-gray-200 rounded-lg p-1.5 flex items-center justify-center shrink-0 shadow-2xs" style="background-color: #ffffff !important;"'
);

fs.writeFileSync('index.html', indexHtml, 'utf8');
console.log('Added white bg style to QR image container in index.html');

