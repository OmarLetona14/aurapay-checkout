const fs = require('fs');
const { spawnSync } = require('child_process');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const artDir = 'C:\\Users\\Omar Letona\\.gemini\\antigravity\\brain\\dd5af267-0200-4dee-964c-123a46ef81e6';
const indexHtml = fs.readFileSync('index.html', 'utf8');

const testScript = `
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

    // Open modal
    openCreateModal();

    // Set fields
    document.getElementById('link-amount').value = '350.00';
    document.getElementById('link-product-title').value = 'Café Pacamara Reserva';
    document.getElementById('link-client').value = 'Mariana Gómez';
    document.getElementById('link-phone').value = '5555-4433';

    // Call handleCreateLink directly
    handleCreateLink({ preventDefault: () => {} });

    // Ensure modal visible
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

let html = indexHtml.replace('</body>', testScript + '</body>');
fs.writeFileSync('scratch/snap-create-clean.html', html, 'utf8');

const shotPath = path.join(artDir, 'create-modal-success-qr.png');
const url = 'file:///' + path.resolve('scratch/snap-create-clean.html').replace(/\\/g, '/');

spawnSync(chromePath, [
  '--headless=new',
  '--no-sandbox',
  '--disable-gpu',
  '--window-size=1400,900',
  '--virtual-time-budget=3000',
  '--screenshot=' + shotPath,
  url
]);

console.log('Saved create-modal-success-qr.png:', fs.existsSync(shotPath));

