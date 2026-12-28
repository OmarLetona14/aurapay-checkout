const fs = require('fs');

let mainJs = fs.readFileSync('main.js', 'utf8');

// Replace the td in renderTransactionsReport
const regex = /<td class="px-6 py-4 whitespace-nowrap">\s*<div class="flex items-center gap-1\.5">\s*<button type="button" onclick="event\.stopPropagation\(\); openDrawerFromReport\('\$\{t\.transaction_id\}'\)" class="text-xs text-aura-primary font-bold hover:underline font-mono focus:outline-none">\$\{t\.transaction_id\}<\/button>\s*<button type="button" onclick="event\.stopPropagation\(\); openLinkQrModal\('\$\{t\.transaction_id\}'\)"[\s\S]*?<\/button>\s*<\/div>\s*<\/td>/;

if (regex.test(mainJs)) {
  mainJs = mainJs.replace(regex, `<td class="px-6 py-4 whitespace-nowrap">\n            <button type="button" onclick="event.stopPropagation(); openDrawerFromReport('\${t.transaction_id}')" class="text-xs text-aura-primary font-bold hover:underline font-mono focus:outline-none">\${t.transaction_id}</button>\n          </td>`);
  fs.writeFileSync('main.js', mainJs, 'utf8');
  console.log('Successfully removed QR button from renderTransactionsReport');
} else {
  console.log('Regex did not match');
}

