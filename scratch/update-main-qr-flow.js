const fs = require('fs');

let mainJs = fs.readFileSync('main.js', 'utf8');
const isCRLF = mainJs.includes('\r\n');
const eol = isCRLF ? '\r\n' : '\n';

// 1. Update copyGeneratedLink and add new creation helper functions
const targetCopyGenLink = `    function copyGeneratedLink() {
      const input = document.getElementById('generated-link-input');
      if (!input) return;
      navigator.clipboard.writeText(input.value).then(() => {
        showToast('Enlace Copiado', 'Se copió el link de pago al portapapeles.', 'success');
      }).catch(err => {
        console.error('Could not copy text: ', err);
      });
    }`;

const newCopyGenLink = `    function copyGeneratedLink(btn) {
      const input = document.getElementById('generated-link-input');
      if (!input) return;
      const url = input.value;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(() => {
          if (btn) {
            const orig = btn.innerHTML;
            btn.innerHTML = \`<span class="text-emerald-600 font-bold">✓ ¡Copiado!</span>\`;
            setTimeout(() => { btn.innerHTML = orig; }, 2000);
          }
          showToast('Enlace Copiado', 'Se copió el link de pago al portapapeles.', 'success');
        }).catch(err => {
          console.error('Could not copy text: ', err);
        });
      }
    }
    window.copyGeneratedLink = copyGeneratedLink;

    function copyCreatedQrImage(btn) {
      copyQrImageToClipboard('create-success-qr-img', btn);
    }
    window.copyCreatedQrImage = copyCreatedQrImage;

    function shareCreatedViaWhatsApp() {
      const tx = window.activeCreatedTransaction;
      if (tx) {
        shareQrViaWhatsApp(tx);
      } else if (window.activeSuccessUrl) {
        const url = window.activeSuccessUrl;
        const msg = \`¡Hola! Te comparto tu código y enlace de pago seguro:\\n\\n\${url}\\n\\n¡Puedes escanear el código QR o abrir el enlace para pagar en segundos!\`;
        window.open(\`https://api.whatsapp.com/send?text=\${encodeURIComponent(msg)}\`, '_blank');
      }
    }
    window.shareCreatedViaWhatsApp = shareCreatedViaWhatsApp;

    function downloadCreatedQrImage() {
      const tx = window.activeCreatedTransaction;
      const txId = tx ? tx.transaction_id : 'nuevo_enlace';
      downloadQrImage(document.getElementById('create-success-qr-img'), \`QR_\${txId}.png\`);
    }
    window.downloadCreatedQrImage = downloadCreatedQrImage;`;

if (mainJs.includes(targetCopyGenLink.replace(/\n/g, eol))) {
  mainJs = mainJs.replace(targetCopyGenLink.replace(/\n/g, eol), newCopyGenLink.replace(/\n/g, eol));
  console.log('1. Updated copyGeneratedLink and added creation QR helpers');
} else {
  console.log('1. targetCopyGenLink NOT found');
}

// 2. Update handleCreateLink view swap and QR population
const targetHandleCreateEnd = `      document.getElementById('generated-link-input').value = fullUrl;
      window.activeSuccessUrl = fullUrl;

      // Swap views in the modal
      document.getElementById('create-modal-form-view').classList.add('hidden');
      document.getElementById('create-modal-success-view').classList.remove('hidden');`;

const newHandleCreateEnd = `      document.getElementById('generated-link-input').value = fullUrl;
      window.activeSuccessUrl = fullUrl;
      window.activeCreatedTransaction = newTransaction;

      // Populate QR code & details in the link creation success view
      const successQrImg = document.getElementById('create-success-qr-img');
      const successTxId = document.getElementById('create-success-tx-id');
      const successAmt = document.getElementById('create-success-amount');

      if (successQrImg) {
        setQrImageWithFallback(successQrImg, fullUrl);
      }
      if (successTxId) {
        successTxId.innerText = newTransaction.transaction_id;
      }
      if (successAmt) {
        successAmt.innerText = formatCurrency(amount, newTransaction.currency || 'GTQ');
      }

      // Swap views in the modal
      document.getElementById('create-modal-form-view').classList.add('hidden');
      document.getElementById('create-modal-success-view').classList.remove('hidden');`;

if (mainJs.includes(targetHandleCreateEnd.replace(/\n/g, eol))) {
  mainJs = mainJs.replace(targetHandleCreateEnd.replace(/\n/g, eol), newHandleCreateEnd.replace(/\n/g, eol));
  console.log('2. Updated handleCreateLink with success QR population');
} else {
  console.log('2. targetHandleCreateEnd NOT found');
}

// 3. Remove QR icon from renderTransactionsReport
const targetReportQr = `          <td class="px-6 py-4 whitespace-nowrap">
            <div class="flex items-center gap-1.5">
              <button type="button" onclick="event.stopPropagation(); openDrawerFromReport('\${t.transaction_id}')" class="text-xs text-aura-primary font-bold hover:underline font-mono focus:outline-none">\${t.transaction_id}</button>
              <button type="button" onclick="event.stopPropagation(); openLinkQrModal('\${t.transaction_id}')" class="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-aura-primary transition-colors cursor-pointer" title="Ver y compartir código QR de este pedido">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 013.75 9.375v-4.5zM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 01-1.125-1.125v-4.5zM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0113.5 9.375v-4.5zM6.75 6.75h.008v.008H6.75V6.75zM6.75 16.5h.008v.008H6.75V16.5zM16.5 6.75h.008v.008H16.5V6.75zM13.5 13.5h.008v.008H13.5V13.5zM13.5 19.5h.008v.008H13.5V19.5zM19.5 13.5h.008v.008H19.5V13.5zM19.5 19.5h.008v.008H19.5V19.5zM16.5 16.5h.008v.008H16.5V16.5z"/></svg>
              </button>
            </div>
          </td>`;

const newReportQr = `          <td class="px-6 py-4 whitespace-nowrap">
            <button type="button" onclick="event.stopPropagation(); openDrawerFromReport('\${t.transaction_id}')" class="text-xs text-aura-primary font-bold hover:underline font-mono focus:outline-none">\${t.transaction_id}</button>
          </td>`;

if (mainJs.includes(targetReportQr.replace(/\n/g, eol))) {
  mainJs = mainJs.replace(targetReportQr.replace(/\n/g, eol), newReportQr.replace(/\n/g, eol));
  console.log('3. Removed QR button from renderTransactionsReport');
} else {
  console.log('3. targetReportQr NOT found');
}

// 4. Update openDrawer to only show QR for pending links, hiding it for paid transactions
const targetOpenDrawerQr = `      // Populate Order QR code & sharing section in drawer
      const drawerQrImg = document.getElementById('drawer-qr-img');
      const drawerQrAmount = document.getElementById('drawer-qr-amount');
      const drawerQrId = document.getElementById('drawer-qr-id');
      const txOrderUrl = getCheckoutUrlForTx(transaction);
      
      if (drawerQrImg) {
        setQrImageWithFallback(drawerQrImg, txOrderUrl);
      }
      if (drawerQrAmount) {
        drawerQrAmount.innerText = formatCurrency(transaction.amount, transaction.currency || 'GTQ');
      }
      if (drawerQrId) {
        drawerQrId.innerText = transaction.transaction_id || '-';
      }`;

const newOpenDrawerQr = `      // QR Section: ONLY show for pending/generated links, NOT for completed paid transactions!
      const drawerQrSec = document.getElementById('drawer-qr-section');
      const headerQrBtn = document.getElementById('drawer-header-qr-btn');

      if (isPaid) {
        if (drawerQrSec) drawerQrSec.classList.add('hidden');
        if (headerQrBtn) headerQrBtn.classList.add('hidden');
      } else {
        if (drawerQrSec) drawerQrSec.classList.remove('hidden');
        if (headerQrBtn) headerQrBtn.classList.remove('hidden');

        const drawerQrImg = document.getElementById('drawer-qr-img');
        const drawerQrAmount = document.getElementById('drawer-qr-amount');
        const drawerQrId = document.getElementById('drawer-qr-id');
        const txOrderUrl = getCheckoutUrlForTx(transaction);
        
        if (drawerQrImg) {
          setQrImageWithFallback(drawerQrImg, txOrderUrl);
        }
        if (drawerQrAmount) {
          drawerQrAmount.innerText = formatCurrency(transaction.amount, transaction.currency || 'GTQ');
        }
        if (drawerQrId) {
          drawerQrId.innerText = transaction.transaction_id || '-';
        }
      }`;

if (mainJs.includes(targetOpenDrawerQr.replace(/\n/g, eol))) {
  mainJs = mainJs.replace(targetOpenDrawerQr.replace(/\n/g, eol), newOpenDrawerQr.replace(/\n/g, eol));
  console.log('4. Updated openDrawer to hide QR for paid transactions');
} else {
  console.log('4. targetOpenDrawerQr NOT found');
}

// 5. In renderTable, only show QR icon for non-paid links
const targetRenderTableTd = `          <td class="px-6 py-4 font-semibold font-mono text-xs text-gray-900 whitespace-nowrap">
            <div class="flex items-center gap-1.5">
              <span>\${t.transaction_id}</span>
              <button type="button" onclick="event.stopPropagation(); openLinkQrModal('\${t.transaction_id}')" class="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-aura-primary transition-colors" title="Ver y descargar código QR de este link">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 013.75 9.375v-4.5zM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 01-1.125-1.125v-4.5zM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0113.5 9.375v-4.5zM6.75 6.75h.008v.008H6.75V6.75zM6.75 16.5h.008v.008H6.75V16.5zM16.5 6.75h.008v.008H16.5V6.75zM13.5 13.5h.008v.008H13.5V13.5zM13.5 19.5h.008v.008H13.5V19.5zM19.5 13.5h.008v.008H19.5V13.5zM19.5 19.5h.008v.008H19.5V19.5zM16.5 16.5h.008v.008H16.5V16.5z" /></svg>
              </button>
            </div>
          </td>`;

const newRenderTableTd = `          <td class="px-6 py-4 font-semibold font-mono text-xs text-gray-900 whitespace-nowrap">
            <div class="flex items-center gap-1.5">
              <span>\${t.transaction_id}</span>
              \${t.status !== 'PAID' ? \`<button type="button" onclick="event.stopPropagation(); openLinkQrModal('\${t.transaction_id}')" class="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-aura-primary transition-colors cursor-pointer" title="Ver y descargar código QR de este link">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 013.75 9.375v-4.5zM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 01-1.125-1.125v-4.5zM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0113.5 9.375v-4.5zM6.75 6.75h.008v.008H6.75V6.75zM6.75 16.5h.008v.008H6.75V16.5zM16.5 6.75h.008v.008H16.5V6.75zM13.5 13.5h.008v.008H13.5V13.5zM13.5 19.5h.008v.008H13.5V19.5zM19.5 13.5h.008v.008H19.5V13.5zM19.5 19.5h.008v.008H19.5V19.5zM16.5 16.5h.008v.008H16.5V16.5z" /></svg>
              </button>\` : ''}
            </div>
          </td>`;

if (mainJs.includes(targetRenderTableTd.replace(/\n/g, eol))) {
  mainJs = mainJs.replace(targetRenderTableTd.replace(/\n/g, eol), newRenderTableTd.replace(/\n/g, eol));
  console.log('5. Updated renderTable to only show QR for non-paid links');
} else {
  console.log('5. targetRenderTableTd NOT found');
}

fs.writeFileSync('main.js', mainJs, 'utf8');
console.log('Finished updating main.js');

