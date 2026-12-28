const fs = require('fs');
const { spawnSync } = require('child_process');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const artDir = 'C:\\Users\\Omar Letona\\.gemini\\antigravity\\brain\\dd5af267-0200-4dee-964c-123a46ef81e6';
const indexHtml = fs.readFileSync('index.html', 'utf8');

// Test 1: Link creation success view with QR options
const testScriptCreate = `
<script>
window.addEventListener('load', () => {
  const style = document.createElement('style');
  style.textContent = '* { transition: none !important; animation: none !important; }';
  document.head.appendChild(style);

  currentUser = users[0];
  document.getElementById('app-login').classList.add('hidden');
  document.getElementById('app-dashboard').classList.remove('hidden');
  loadMerchantBranding();
  renderTable();

  // Open create modal
  openCreateModal();

  // Fill in form values
  document.getElementById('link-amount').value = '250.00';
  document.getElementById('link-product-title').value = 'Café Geisha Especial';
  document.getElementById('link-client').value = 'Mariana Gómez';
  document.getElementById('link-phone').value = '5555-4433';

  // Trigger form submit
  const form = document.getElementById('create-link-form');
  const evt = new Event('submit', { cancelable: true });
  form.dispatchEvent(evt);

  // Check state
  const qrImg = document.getElementById('create-success-qr-img');
  const txIdEl = document.getElementById('create-success-tx-id');
  const amtEl = document.getElementById('create-success-amount');
  const linkInp = document.getElementById('generated-link-input');

  const check = {
    formHidden: document.getElementById('create-modal-form-view').classList.contains('hidden'),
    successVisible: !document.getElementById('create-modal-success-view').classList.contains('hidden'),
    qrImgSrc: qrImg ? qrImg.src : null,
    txId: txIdEl ? txIdEl.innerText : null,
    amount: amtEl ? amtEl.innerText : null,
    linkVal: linkInp ? linkInp.value : null,
    hasCopyQrBtn: !!document.getElementById('btn-create-copy-qr-img')
  };

  const out = document.createElement('pre');
  out.id = 'CREATE_CHECK';
  out.textContent = JSON.stringify(check, null, 2);
  document.body.appendChild(out);
});
</script>
`;

let htmlCreate = indexHtml.replace('</body>', testScriptCreate + '</body>');
fs.writeFileSync('scratch/snap-create-qr.html', htmlCreate, 'utf8');

const shotCreatePath = path.join(artDir, 'create-modal-success-qr.png');
const urlCreate = 'file:///' + path.resolve('scratch/snap-create-qr.html').replace(/\\/g, '/');

const resCreate = spawnSync(chromePath, [
  '--headless=new',
  '--no-sandbox',
  '--disable-gpu',
  '--window-size=1400,900',
  '--virtual-time-budget=2000',
  '--screenshot=' + shotCreatePath,
  '--dump-dom',
  urlCreate
]);

const domCreate = resCreate.stdout.toString();
const mCreate = domCreate.match(/<pre id="CREATE_CHECK">([\s\S]*?)<\/pre>/);
console.log('Create Check Result:');
console.log(mCreate ? mCreate[1] : 'Not found');
console.log('Create Screenshot saved:', fs.existsSync(shotCreatePath));

// Test 2: Paid transaction in Drawer (QR should be HIDDEN)
const testScriptPaidDrawer = `
<script>
window.addEventListener('load', () => {
  const style = document.createElement('style');
  style.textContent = '* { transition: none !important; animation: none !important; }';
  document.head.appendChild(style);

  currentUser = users[0];
  document.getElementById('app-login').classList.add('hidden');
  document.getElementById('app-dashboard').classList.remove('hidden');
  loadMerchantBranding();
  renderTable();

  // Find a PAID transaction (e.g. chk_5y62bc)
  const paidTx = transactions.find(t => t.status === 'PAID');
  openDrawer(paidTx);

  const backdrop = document.getElementById('drawer-backdrop');
  const container = document.getElementById('drawer-container');
  backdrop.classList.remove('hidden', 'opacity-0');
  backdrop.classList.add('opacity-100');
  container.classList.remove('translate-x-full');
  container.classList.add('translate-x-0');

  const qrSec = document.getElementById('drawer-qr-section');
  const headerQr = document.getElementById('drawer-header-qr-btn');

  const check = {
    isPaid: true,
    txId: paidTx.transaction_id,
    qrSectionHidden: qrSec ? qrSec.classList.contains('hidden') : null,
    headerQrHidden: headerQr ? headerQr.classList.contains('hidden') : null
  };

  const out = document.createElement('pre');
  out.id = 'PAID_DRAWER_CHECK';
  out.textContent = JSON.stringify(check, null, 2);
  document.body.appendChild(out);
});
</script>
`;

let htmlPaidDrawer = indexHtml.replace('</body>', testScriptPaidDrawer + '</body>');
fs.writeFileSync('scratch/snap-paid-drawer.html', htmlPaidDrawer, 'utf8');

const shotPaidDrawerPath = path.join(artDir, 'drawer-paid-no-qr.png');
const urlPaidDrawer = 'file:///' + path.resolve('scratch/snap-paid-drawer.html').replace(/\\/g, '/');

const resPaid = spawnSync(chromePath, [
  '--headless=new',
  '--no-sandbox',
  '--disable-gpu',
  '--window-size=1400,900',
  '--virtual-time-budget=2000',
  '--screenshot=' + shotPaidDrawerPath,
  '--dump-dom',
  urlPaidDrawer
]);

const domPaid = resPaid.stdout.toString();
const mPaid = domPaid.match(/<pre id="PAID_DRAWER_CHECK">([\s\S]*?)<\/pre>/);
console.log('Paid Drawer Check Result:');
console.log(mPaid ? mPaid[1] : 'Not found');
console.log('Paid Drawer Screenshot saved:', fs.existsSync(shotPaidDrawerPath));

// Test 3: Pending link in Drawer (QR should be VISIBLE)
const testScriptPendingDrawer = `
<script>
window.addEventListener('load', () => {
  const style = document.createElement('style');
  style.textContent = '* { transition: none !important; animation: none !important; }';
  document.head.appendChild(style);

  currentUser = users[0];
  document.getElementById('app-login').classList.add('hidden');
  document.getElementById('app-dashboard').classList.remove('hidden');
  loadMerchantBranding();
  renderTable();

  // Find a PENDING link (e.g. chk_7x89ab)
  const pendingTx = transactions.find(t => t.status === 'PENDING');
  openDrawer(pendingTx);

  const backdrop = document.getElementById('drawer-backdrop');
  const container = document.getElementById('drawer-container');
  backdrop.classList.remove('hidden', 'opacity-0');
  backdrop.classList.add('opacity-100');
  container.classList.remove('translate-x-full');
  container.classList.add('translate-x-0');

  const qrSec = document.getElementById('drawer-qr-section');
  const headerQr = document.getElementById('drawer-header-qr-btn');
  if (qrSec) qrSec.scrollIntoView({ behavior: 'instant', block: 'center' });

  const check = {
    isPaid: false,
    txId: pendingTx.transaction_id,
    qrSectionVisible: qrSec ? !qrSec.classList.contains('hidden') : null,
    headerQrVisible: headerQr ? !headerQr.classList.contains('hidden') : null,
    qrImgSrc: document.getElementById('drawer-qr-img')?.src
  };

  const out = document.createElement('pre');
  out.id = 'PENDING_DRAWER_CHECK';
  out.textContent = JSON.stringify(check, null, 2);
  document.body.appendChild(out);
});
</script>
`;

let htmlPendingDrawer = indexHtml.replace('</body>', testScriptPendingDrawer + '</body>');
fs.writeFileSync('scratch/snap-pending-drawer.html', htmlPendingDrawer, 'utf8');

const shotPendingDrawerPath = path.join(artDir, 'drawer-pending-qr.png');
const urlPendingDrawer = 'file:///' + path.resolve('scratch/snap-pending-drawer.html').replace(/\\/g, '/');

const resPending = spawnSync(chromePath, [
  '--headless=new',
  '--no-sandbox',
  '--disable-gpu',
  '--window-size=1400,900',
  '--virtual-time-budget=2000',
  '--screenshot=' + shotPendingDrawerPath,
  '--dump-dom',
  urlPendingDrawer
]);

const domPending = resPending.stdout.toString();
const mPending = domPending.match(/<pre id="PENDING_DRAWER_CHECK">([\s\S]*?)<\/pre>/);
console.log('Pending Drawer Check Result:');
console.log(mPending ? mPending[1] : 'Not found');
console.log('Pending Drawer Screenshot saved:', fs.existsSync(shotPendingDrawerPath));

// Test 4: Transacciones report table (NO QR button in any row)
const testScriptReport = `
<script>
window.addEventListener('load', () => {
  const style = document.createElement('style');
  style.textContent = '* { transition: none !important; animation: none !important; }';
  document.head.appendChild(style);

  currentUser = users[0];
  document.getElementById('app-login').classList.add('hidden');
  document.getElementById('app-dashboard').classList.remove('hidden');
  loadMerchantBranding();
  renderTable();
  switchTab('transacciones');

  const reportTbody = document.getElementById('transactions-report-table-body');
  const qrBtns = reportTbody ? reportTbody.querySelectorAll('button[onclick*="openLinkQrModal"]') : [];

  const check = {
    reportRowsCount: reportTbody ? reportTbody.children.length : 0,
    qrButtonsInReport: qrBtns.length
  };

  const out = document.createElement('pre');
  out.id = 'REPORT_CHECK';
  out.textContent = JSON.stringify(check, null, 2);
  document.body.appendChild(out);
});
</script>
`;

let htmlReport = indexHtml.replace('</body>', testScriptReport + '</body>');
fs.writeFileSync('scratch/snap-report-no-qr.html', htmlReport, 'utf8');

const shotReportPath = path.join(artDir, 'transacciones-report-no-qr.png');
const urlReport = 'file:///' + path.resolve('scratch/snap-report-no-qr.html').replace(/\\/g, '/');

const resReport = spawnSync(chromePath, [
  '--headless=new',
  '--no-sandbox',
  '--disable-gpu',
  '--window-size=1400,900',
  '--virtual-time-budget=2000',
  '--screenshot=' + shotReportPath,
  '--dump-dom',
  urlReport
]);

const domReport = resReport.stdout.toString();
const mReport = domReport.match(/<pre id="REPORT_CHECK">([\s\S]*?)<\/pre>/);
console.log('Report Check Result:');
console.log(mReport ? mReport[1] : 'Not found');
console.log('Report Screenshot saved:', fs.existsSync(shotReportPath));

