const navButtons = document.querySelectorAll('.nav-btn');
const views = document.querySelectorAll('.segment-view');

navButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    navButtons.forEach(b => b.classList.remove('active'));
    views.forEach(v => v.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.target).classList.add('active');
  });
});

const voiceBtn = document.getElementById('voiceBtn');
const vuiOutput = document.getElementById('vuiOutput');
const seg1Feedback = document.getElementById('seg1Feedback');

voiceBtn.addEventListener('click', () => {
  vuiOutput.innerHTML = '🎙️ <b>Escuchando...</b> <i>"Buscar Diésel barato rumbo a Ica"</i> → <b>Sugerencia IA:</b> E.S. Lurín Km 32 (S/ 15.40/gal, Stock Alto).';
});

document.getElementById('confirmStopBtn').addEventListener('click', () => {
  seg1Feedback.textContent = '✓ Parada confirmada por el usuario en E.S. Lurín Km 32. Ruta guardada para uso sin conexión.';
});

document.getElementById('manualEditBtn').addEventListener('click', () => {
  seg1Feedback.textContent = 'Modo manual activado: puedes seleccionar cualquier estación de la lista inferior.';
});

const toggleOfflineBtn = document.getElementById('toggleOfflineBtn');
const offlineStatus = document.getElementById('offlineStatus');
let isOffline = false;

toggleOfflineBtn.addEventListener('click', () => {
  isOffline = !isOffline;
  if (isOffline) {
    offlineStatus.textContent = '⚠ Modo Rural Offline (Mostrando últimos precios guardados)';
    offlineStatus.className = 'status-pill offline';
    toggleOfflineBtn.textContent = 'Restaurar Señal';
  } else {
    offlineStatus.textContent = '● Conectado (Caché de ruta listo)';
    offlineStatus.className = 'status-pill online';
    toggleOfflineBtn.textContent = 'Simular Zona Rural sin Señal';
  }
});

function reservarEstacion(nombre) {
  seg1Feedback.textContent = `✓ Cupo reservado por 30 min en ${nombre}. Código QR generado en caché.`;
}

const volInput = document.getElementById('volInput');
const totalCost = document.getElementById('totalCost');
const submitOrderBtn = document.getElementById('submitOrderBtn');
const seg2Feedback = document.getElementById('seg2Feedback');

volInput.addEventListener('input', () => {
  const gal = Number(volInput.value) || 0;
  totalCost.textContent = `S/ ${(gal * 15.4).toLocaleString('es-PE', { minimumFractionDigits: 2 })}`;
});

document.getElementById('loadDraftBtn').addEventListener('click', () => {
  volInput.value = 4500;
  totalCost.textContent = `S/ ${(4500 * 15.4).toLocaleString('es-PE', { minimumFractionDigits: 2 })}`;
  seg2Feedback.textContent = 'Borrador de IA cargado. Revisa el checklist de documentos antes de confirmar.';
});

submitOrderBtn.addEventListener('click', () => {
  const guiaChecked = document.getElementById('guiaCheck').checked;
  if (!guiaChecked) {
    seg2Feedback.style.color = '#B91C1C';
    seg2Feedback.textContent = '⚠ Prevención de errores: Marca la Guía de Remisión en el checklist para evitar rechazos.';
    return;
  }
  // Feedback inmediato y bloqueo de doble clic
  submitOrderBtn.disabled = true;
  submitOrderBtn.textContent = '✓ Solicitud Registrada (#PP-4105)';
  seg2Feedback.style.color = '#166534';
  seg2Feedback.textContent = '✓ Confirmación única exitosa: Pedido #PP-4105 registrado y protegido con cifrado.';

  const row = `<tr><td>#PP-4105</td><td>${volInput.value} gal</td><td><span class="badge-ok">Confirmado</span></td></tr>`;
  document.getElementById('ordersTable').insertAdjacentHTML('afterbegin', row);
});

document.getElementById('rescheduleBtn').addEventListener('click', () => {
  document.getElementById('status4092').textContent = 'Reprogramado (Aceptado)';
  document.getElementById('deliveryAlert').innerHTML = '<span>✓ Nueva ventana de recepción confirmada para el Pedido <b>#PP-4092</b>.</span>';
});

const carInput = document.getElementById('carInput');
const carAiResult = document.getElementById('carAiResult');
const cardRegular = document.getElementById('cardRegular');
const cardPremium = document.getElementById('cardPremium');

function recomendarCombustible(texto) {
  cardRegular.classList.remove('recommended');
  cardPremium.classList.remove('recommended');

  if (texto.toLowerCase().includes('202') || texto.toLowerCase().includes('turbo') || texto.toLowerCase().includes('yaris')) {
    cardPremium.classList.add('recommended');
    carAiResult.innerHTML = '✅ <b>Recomendación IA: Gasohol Premium.</b> Ideal para motores modernos; protege los inyectores y reduce emisiones. <i>(Puedes comparar con Regular abajo).</i>';
  } else {
    cardRegular.classList.add('recommended');
    carAiResult.innerHTML = '✅ <b>Recomendación IA: Gasohol Regular.</b> Adecuado para uso urbano estándar según especificaciones generales del fabricante.';
  }
}

document.getElementById('askCarAiBtn').addEventListener('click', () => {
  recomendarCombustible(carInput.value || 'auto estándar');
});

document.getElementById('scanCapBtn').addEventListener('click', () => {
  carInput.value = 'Escaneo OCR: Motor 1.5L (2022) - Min 95 RON';
  recomendarCombustible('2022');
});

document.getElementById('fontIncreaseBtn').addEventListener('click', () => {
  document.body.classList.toggle('large-text');
});

document.getElementById('privacyBtn').addEventListener('click', () => {
  alert('Política de Privacidad PETROPERÚ Conecta: Tus consultas de vehículo no almacenan datos personales ni financieros sin tu consentimiento expreso.');
});