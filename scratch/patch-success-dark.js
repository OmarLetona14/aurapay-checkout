const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

const oldCard = `<div class="bg-gradient-to-br from-amber-50/40 via-white to-gray-50/60 border border-gray-200/90 rounded-xl p-3.5 space-y-3 shadow-2xs text-left">
          <div class="flex items-center justify-between text-xs pb-1.5 border-b border-gray-100">
            <div class="flex items-center gap-1.5">
              <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span class="font-mono text-gray-600 font-semibold" id="create-success-tx-id">chk_...</span>
            </div>
            <span class="font-bold text-gray-900 text-sm" id="create-success-amount">Q 0.00</span>
          </div>`;

const newCard = `<div class="bg-gradient-to-br from-amber-50/40 via-white to-gray-50/60 dark:from-slate-800/80 dark:via-slate-800 dark:to-slate-900 border border-gray-200/90 dark:border-slate-700/80 rounded-xl p-3.5 space-y-3 shadow-2xs text-left">
          <div class="flex items-center justify-between text-xs pb-1.5 border-b border-gray-100 dark:border-slate-700/60">
            <div class="flex items-center gap-1.5">
              <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span class="font-mono text-gray-600 dark:text-slate-300 font-semibold" id="create-success-tx-id">chk_...</span>
            </div>
            <span class="font-bold text-gray-900 dark:text-white text-sm" id="create-success-amount">Q 0.00</span>
          </div>`;

console.log('Includes oldCard (normalized):', html.replace(/\r\n/g, '\n').includes(oldCard.replace(/\r\n/g, '\n')));

let norm = html.replace(/\r\n/g, '\n');
norm = norm.replace(oldCard.replace(/\r\n/g, '\n'), newCard.replace(/\r\n/g, '\n'));

const oldDownload = `class="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-1.5 px-2 rounded-md text-[11px] font-semibold transition-colors flex items-center justify-center gap-1 active:scale-98 cursor-pointer"`;
const newDownload = `class="flex-1 bg-gray-100 hover:bg-gray-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-gray-700 dark:text-slate-200 py-1.5 px-2 rounded-md text-[11px] font-semibold transition-colors flex items-center justify-center gap-1 active:scale-98 cursor-pointer"`;
norm = norm.replace(oldDownload, newDownload);

const oldInput = `<div class="bg-gray-50 border border-gray-200 rounded-lg p-2.5 flex items-center justify-between gap-2">
          <input type="text" id="generated-link-input" readonly
            class="flex-1 bg-transparent border-none p-0 text-[11px] text-gray-700 focus:ring-0 focus:outline-none select-all font-mono font-medium min-w-0 overflow-x-auto">
          <button onclick="copyGeneratedLink(this)"
            id="btn-copy-generated-link"
            class="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 hover:text-gray-900 rounded-md border border-gray-200 transition-colors font-bold text-xs flex items-center gap-1 focus:outline-none shrink-0 cursor-pointer"`;

const newInput = `<div class="bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg p-2.5 flex items-center justify-between gap-2">
          <input type="text" id="generated-link-input" readonly
            class="flex-1 bg-transparent border-none p-0 text-[11px] text-gray-700 dark:text-slate-200 focus:ring-0 focus:outline-none select-all font-mono font-medium min-w-0 overflow-x-auto">
          <button onclick="copyGeneratedLink(this)"
            id="btn-copy-generated-link"
            class="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-gray-700 hover:text-gray-900 dark:text-slate-200 dark:hover:text-white rounded-md border border-gray-200 dark:border-slate-600 transition-colors font-bold text-xs flex items-center gap-1 focus:outline-none shrink-0 cursor-pointer"`;

norm = norm.replace(oldInput, newInput);

fs.writeFileSync('index.html', norm, 'utf8');
console.log('Successfully patched index.html');

