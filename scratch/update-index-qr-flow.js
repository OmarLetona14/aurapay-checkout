const fs = require('fs');

let indexHtml = fs.readFileSync('index.html', 'utf8');
const isCRLF = indexHtml.includes('\r\n');
const eol = isCRLF ? '\r\n' : '\n';

// 1. Target the create-modal-success-view in index.html
const sIdx = indexHtml.indexOf('<div id="create-modal-success-view"');
const eIdx = indexHtml.indexOf('</div>\n    </div>\n  </div>\n\n  <!-- ================= MODAL: CREAR/EDITAR PRODUCTO', sIdx) !== -1 ?
             indexHtml.indexOf('</div>\n    </div>\n  </div>\n\n  <!-- ================= MODAL: CREAR/EDITAR PRODUCTO', sIdx) :
             indexHtml.indexOf('</div>\r\n    </div>\r\n  </div>\r\n\r\n  <!-- ================= MODAL: CREAR/EDITAR PRODUCTO', sIdx);

console.log('sIdx:', sIdx, 'eIdx:', eIdx);

const currentSuccessBlock = indexHtml.substring(sIdx, eIdx);

const newSuccessBlock = `<div id="create-modal-success-view" class="hidden flex flex-col space-y-4 text-center py-2">
        <div class="flex items-center justify-center gap-2">
          <div class="w-8 h-8 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center shadow-inner">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
          </div>
          <div class="text-left">
            <h3 class="text-sm font-bold text-gray-900 leading-tight">¡Enlace de Pago Generado!</h3>
            <p class="text-[11px] text-gray-500">Comparte el enlace o el código QR con tu cliente para cobrar.</p>
          </div>
        </div>

        <!-- Tarjeta QR del Pedido Generado -->
        <div class="bg-gradient-to-br from-amber-50/40 via-white to-gray-50/60 border border-gray-200/90 rounded-xl p-3.5 space-y-3 shadow-2xs text-left">
          <div class="flex items-center justify-between text-xs pb-1.5 border-b border-gray-100">
            <div class="flex items-center gap-1.5">
              <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span class="font-mono text-gray-600 font-semibold" id="create-success-tx-id">chk_...</span>
            </div>
            <span class="font-bold text-gray-900 text-sm" id="create-success-amount">Q 0.00</span>
          </div>

          <div class="flex flex-col sm:flex-row items-center gap-3">
            <!-- QR Image Box -->
            <div class="w-28 h-28 bg-white border border-gray-200 rounded-lg p-1.5 flex items-center justify-center shrink-0 shadow-2xs">
              <img id="create-success-qr-img" src="" alt="Código QR del Pago" class="w-full h-full object-contain">
            </div>

            <!-- Botones de Acción QR -->
            <div class="min-w-0 flex-1 w-full space-y-2">
              <button type="button" id="btn-create-copy-qr-img" onclick="copyCreatedQrImage(this)"
                class="w-full bg-aura-primary hover:bg-aura-primaryHover text-white py-2 px-3 rounded-md text-xs font-bold transition-all shadow-2xs flex items-center justify-center gap-1.5 active:scale-98 cursor-pointer"
                title="Copiar imagen del QR para pegar directo en WhatsApp, email o chats (Ctrl+V)">
                <svg class="w-4 h-4 text-aura-gold" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184"/></svg>
                <span>Copiar Imagen QR</span>
              </button>

              <div class="flex gap-1.5">
                <button type="button" onclick="shareCreatedViaWhatsApp()"
                  class="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-1.5 px-2 rounded-md text-[11px] font-semibold transition-colors flex items-center justify-center gap-1 active:scale-98 cursor-pointer"
                  title="Enviar enlace y detalles directamente a WhatsApp">
                  <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
                  <span>WhatsApp</span>
                </button>
                <button type="button" onclick="downloadCreatedQrImage()"
                  class="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-1.5 px-2 rounded-md text-[11px] font-semibold transition-colors flex items-center justify-center gap-1 active:scale-98 cursor-pointer"
                  title="Descargar archivo PNG del código QR">
                  <svg class="w-3.5 h-3.5 text-gray-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"/></svg>
                  <span>Descargar QR</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Enlace Web con Copiado Rápido -->
        <div class="bg-gray-50 border border-gray-200 rounded-lg p-2.5 flex items-center justify-between gap-2">
          <input type="text" id="generated-link-input" readonly
            class="flex-1 bg-transparent border-none p-0 text-[11px] text-gray-700 focus:ring-0 focus:outline-none select-all font-mono font-medium min-w-0 overflow-x-auto">
          <button onclick="copyGeneratedLink(this)"
            id="btn-copy-generated-link"
            class="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 hover:text-gray-900 rounded-md border border-gray-200 transition-colors font-bold text-xs flex items-center gap-1 focus:outline-none shrink-0 cursor-pointer"
            title="Copiar enlace de pago web">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round"
                d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H5.4M7.5 7.5h.008v.008H7.5V7.5z" />
            </svg>
            <span>Copiar Link</span>
          </button>
        </div>

        <div class="flex flex-col gap-2 pt-1 text-xs">
          <button onclick="openClientCheckoutFromSuccess()"
            class="w-full py-2.5 bg-aura-primary hover:bg-aura-primaryHover text-white rounded-md font-semibold transition-colors flex items-center justify-center gap-1.5 active:scale-98 cursor-pointer">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round"
                d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
            </svg>
            <span>Ver Pantalla Cliente (Probar)</span>
          </button>
          <button onclick="closeCreateModal()"
            class="w-full py-2 border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-md font-semibold transition-colors active:scale-98 cursor-pointer">
            Listo, volver al Dashboard
          </button>
        </div>
      `;

indexHtml = indexHtml.substring(0, sIdx) + newSuccessBlock.replace(/\n/g, eol) + indexHtml.substring(eIdx);

// Also make drawer-qr-section hidden by default
indexHtml = indexHtml.replace('id="drawer-qr-section"', 'id="drawer-qr-section" class="hidden bg-gradient-to-br from-amber-50/50 via-white to-gray-50/60 border border-gray-200/90 rounded-xl p-4 space-y-3.5 shadow-2xs"');
// Clean duplicate classes if any
indexHtml = indexHtml.replace('class="bg-gradient-to-br from-amber-50/50 via-white to-gray-50/60 border border-gray-200/90 rounded-xl p-4 space-y-3.5 shadow-2xs" id="drawer-qr-section" class="hidden bg-gradient-to-br from-amber-50/50 via-white to-gray-50/60 border border-gray-200/90 rounded-xl p-4 space-y-3.5 shadow-2xs"', 'id="drawer-qr-section" class="hidden bg-gradient-to-br from-amber-50/50 via-white to-gray-50/60 border border-gray-200/90 rounded-xl p-4 space-y-3.5 shadow-2xs"');

fs.writeFileSync('index.html', indexHtml, 'utf8');
console.log('Updated index.html successfully');

