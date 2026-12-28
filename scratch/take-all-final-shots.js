const fs = require('fs');
const { spawnSync } = require('child_process');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const artDir = 'C:\\Users\\Omar Letona\\.gemini\\antigravity\\brain\\dd5af267-0200-4dee-964c-123a46ef81e6';
const indexHtml = fs.readFileSync('index.html', 'utf8');

// 1. Create Modal Success View in Dark Mode
const scriptDark = `
<script>
window.addEventListener('load', () => {
  setTimeout(() => {
    currentUser = users[0];
    selectedRole = 'admin';
    updateRole('admin');
    document.getElementById('app-login').classList.add('hidden');
    document.getElementById('app-dashboard').classList.remove('hidden');
    loadMerchantBranding();
    renderTable();

    openCreateModal();
    document.getElementById('link-amount').value = '350.00';
    document.getElementById('link-product-title').value = 'Café Pacamara Reserva';
    document.getElementById('link-client').value = 'Mariana Gómez';
    document.getElementById('link-phone').value = '5555-4433';

    handleCreateLink({ preventDefault: () => {} });

    const modal = document.getElementById('modal-backdrop');
    const content = document.getElementById('create-modal-content');
    if (modal) {
      modal.classList.remove('hidden', 'opacity-0');
      modal.classList.add('opacity-100');
    }
    if (content) {
      content.classList.remove('scale-95');
      content.classList.add('scale-100');
    }
  }, 200);
});
</script>
`;
let htmlDark = indexHtml.replace('</body>', scriptDark + '</body>');
fs.writeFileSync('scratch/snap-create-dark.html', htmlDark, 'utf8');
const shotDark = path.join(artDir, 'create-modal-success-qr.png');
spawnSync(chromePath, ['--headless=new', '--no-sandbox', '--disable-gpu', '--window-size=1400,900', '--virtual-time-budget=3000', '--screenshot=' + shotDark, 'file:///' + path.resolve('scratch/snap-create-dark.html').replace(/\\/g, '/')]);
console.log('1. create-modal-success-qr.png:', fs.existsSync(shotDark));

// 2. Create Modal Success View in Light Mode
const scriptLight = `
<script>
window.addEventListener('load', () => {
  setTimeout(() => {
    document.documentElement.classList.remove('dark');
    document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('theme', 'light');

    currentUser = users[0];
    selectedRole = 'admin';
    updateRole('admin');
    document.getElementById('app-login').classList.add('hidden');
    document.getElementById('app-dashboard').classList.remove('hidden');
    loadMerchantBranding();
    renderTable();

    openCreateModal();
    document.getElementById('link-amount').value = '350.00';
    document.getElementById('link-product-title').value = 'Café Pacamara Reserva';
    document.getElementById('link-client').value = 'Mariana Gómez';
    document.getElementById('link-phone').value = '5555-4433';

    handleCreateLink({ preventDefault: () => {} });

    const modal = document.getElementById('modal-backdrop');
    const content = document.getElementById('create-modal-content');
    if (modal) {
      modal.classList.remove('hidden', 'opacity-0');
      modal.classList.add('opacity-100');
    }
    if (content) {
      content.classList.remove('scale-95');
      content.classList.add('scale-100');
    }
  }, 200);
});
</script>
`;
let htmlLight = indexHtml.replace('</body>', scriptLight + '</body>');
fs.writeFileSync('scratch/snap-create-light.html', htmlLight, 'utf8');
const shotLight = path.join(artDir, 'create-modal-success-qr-light.png');
spawnSync(chromePath, ['--headless=new', '--no-sandbox', '--disable-gpu', '--window-size=1400,900', '--virtual-time-budget=3000', '--screenshot=' + shotLight, 'file:///' + path.resolve('scratch/snap-create-light.html').replace(/\\/g, '/')]);
console.log('2. create-modal-success-qr-light.png:', fs.existsSync(shotLight));

// 3. Paid Drawer (No QR)
const scriptPaid = `
<script>
window.addEventListener('load', () => {
  setTimeout(() => {
    currentUser = users[0];
    document.getElementById('app-login').classList.add('hidden');
    document.getElementById('app-dashboard').classList.remove('hidden');
    loadMerchantBranding();
    renderTable();

    const paidTx = transactions.find(t => t.status === 'PAID');
    openDrawer(paidTx);

    const backdrop = document.getElementById('drawer-backdrop');
    const container = document.getElementById('drawer-container');
    backdrop.classList.remove('hidden', 'opacity-0');
    backdrop.classList.add('opacity-100');
    container.classList.remove('translate-x-full');
    container.classList.add('translate-x-0');
  }, 200);
});
</script>
`;
let htmlPaid = indexHtml.replace('</body>', scriptPaid + '</body>');
fs.writeFileSync('scratch/snap-paid-final.html', htmlPaid, 'utf8');
const shotPaid = path.join(artDir, 'drawer-paid-no-qr.png');
spawnSync(chromePath, ['--headless=new', '--no-sandbox', '--disable-gpu', '--window-size=1400,900', '--virtual-time-budget=3000', '--screenshot=' + shotPaid, 'file:///' + path.resolve('scratch/snap-paid-final.html').replace(/\\/g, '/')]);
console.log('3. drawer-paid-no-qr.png:', fs.existsSync(shotPaid));

// 4. Pending Drawer (Has QR)
const scriptPending = `
<script>
window.addEventListener('load', () => {
  setTimeout(() => {
    currentUser = users[0];
    document.getElementById('app-login').classList.add('hidden');
    document.getElementById('app-dashboard').classList.remove('hidden');
    loadMerchantBranding();
    renderTable();

    const pendingTx = transactions.find(t => t.status === 'PENDING');
    openDrawer(pendingTx);

    const backdrop = document.getElementById('drawer-backdrop');
    const container = document.getElementById('drawer-container');
    backdrop.classList.remove('hidden', 'opacity-0');
    backdrop.classList.add('opacity-100');
    container.classList.remove('translate-x-full');
    container.classList.add('translate-x-0');

    const qrSec = document.getElementById('drawer-qr-section');
    if (qrSec) qrSec.scrollIntoView({ behavior: 'instant', block: 'center' });
  }, 200);
});
</script>
`;
let htmlPending = indexHtml.replace('</body>', scriptPending + '</body>');
fs.writeFileSync('scratch/snap-pending-final.html', htmlPending, 'utf8');
const shotPending = path.join(artDir, 'drawer-pending-qr.png');
spawnSync(chromePath, ['--headless=new', '--no-sandbox', '--disable-gpu', '--window-size=1400,900', '--virtual-time-budget=3000', '--screenshot=' + shotPending, 'file:///' + path.resolve('scratch/snap-pending-final.html').replace(/\\/g, '/')]);
console.log('4. drawer-pending-qr.png:', fs.existsSync(shotPending));

// 5. Transacciones Report (No QR column/buttons)
const scriptReport = `
<script>
window.addEventListener('load', () => {
  setTimeout(() => {
    currentUser = users[0];
    document.getElementById('app-login').classList.add('hidden');
    document.getElementById('app-dashboard').classList.remove('hidden');
    loadMerchantBranding();
    renderTable();
    switchTab('transacciones');
  }, 200);
});
</script>
`;
let htmlReport = indexHtml.replace('</body>', scriptReport + '</body>');
fs.writeFileSync('scratch/snap-report-final.html', htmlReport, 'utf8');
const shotReport = path.join(artDir, 'transacciones-report-no-qr.png');
spawnSync(chromePath, ['--headless=new', '--no-sandbox', '--disable-gpu', '--window-size=1400,900', '--virtual-time-budget=3000', '--screenshot=' + shotReport, 'file:///' + path.resolve('scratch/snap-report-final.html').replace(/\\/g, '/')]);
console.log('5. transacciones-report-no-qr.png:', fs.existsSync(shotReport));

