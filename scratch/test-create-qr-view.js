const fs = require('fs');
const { spawnSync } = require('child_process');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const artDir = 'C:\\Users\\Omar Letona\\.gemini\\antigravity\\brain\\dd5af267-0200-4dee-964c-123a46ef81e6';
const indexHtml = fs.readFileSync('index.html', 'utf8');

const testScript = `
<script>
window.addEventListener('load', () => {
  const style = document.createElement('style');
  style.textContent = '* { transition: none !important; animation: none !important; }';
  document.head.appendChild(style);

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

  // Make modal synchronously 100% visible
  const modal = document.getElementById('modal-backdrop');
  const content = document.getElementById('create-modal-content');
  if (modal) {
    modal.classList.remove('hidden', 'opacity-0');
    modal.classList.add('opacity-100');
    modal.style.opacity = '1';
    modal.style.display = 'flex';
  }
  if (content) {
    content.classList.remove('scale-95');
    content.classList.add('scale-100');
    content.style.transform = 'none';
  }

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
  out.id = 'CREATE_DIRECT_CHECK';
  out.textContent = JSON.stringify(check, null, 2);
  document.body.appendChild(out);
});
</script>
`;

let html = indexHtml.replace('</body>', testScript + '</body>');
fs.writeFileSync('scratch/snap-create-direct.html', html, 'utf8');

const shotPath = path.join(artDir, 'create-modal-success-qr.png');
const url = 'file:///' + path.resolve('scratch/snap-create-direct.html').replace(/\\/g, '/');

const res = spawnSync(chromePath, [
  '--headless=new',
  '--no-sandbox',
  '--disable-gpu',
  '--window-size=1400,900',
  '--virtual-time-budget=2000',
  '--screenshot=' + shotPath,
  '--dump-dom',
  url
]);

const dom = res.stdout.toString();
const m = dom.match(/<pre id="CREATE_DIRECT_CHECK">([\s\S]*?)<\/pre>/);
console.log('Create Direct Check Result:');
console.log(m ? m[1] : 'Not found');
console.log('Saved screenshot:', fs.existsSync(shotPath));
