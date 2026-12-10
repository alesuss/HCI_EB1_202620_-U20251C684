function openTab(id, btn) {
  document.querySelectorAll('.view-section').forEach(sec => sec.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + id).classList.add('active');
  btn.classList.add('active');
}

// Lógica Segmento 1: Corporativo
function acceptFlightChange() {
  document.getElementById('corp-ai-card').style.display = 'none';
  const status = document.getElementById('flight-status-label');
  status.textContent = 'A tiempo (LA 2045)';
  status.style.color = '#0d8a52';
  document.getElementById('flight-hour').textContent = '18:30';
  const msg = document.getElementById('corp-msg');
  msg.textContent = '✓ Cambio confirmado al vuelo LA 2045. Tu pase QR ha sido actualizado.';
  msg.style.display = 'block';
}

function keepCurrentFlight() {
  document.getElementById('corp-ai-card').style.display = 'none';
  const msg = document.getElementById('corp-msg');
  msg.textContent = 'Conservaste tu vuelo LA 2031. Mantienes el control de tu itinerario.';
  msg.style.display = 'block';
}

// Lógica Segmento 2: Familiar
function chooseFare(fare, amount) {
  document.getElementById('card-light').classList.remove('selected');
  document.getElementById('card-plus').classList.remove('selected');
  document.getElementById('card-' + fare).classList.add('selected');
  document.getElementById('family-price').textContent = '$' + amount + ' USD';
}

function toggleSeatBox(seat) {
  if (!seat.classList.contains('occupied')) {
    seat.classList.toggle('selected');
  }
}

// Lógica Segmento 3: Novel / Adulto Mayor
let isLarge = false;
function toggleTextScale() {
  isLarge = !isLarge;
  document.documentElement.style.setProperty('--font-multiplier', isLarge ? '1.18' : '1');
}

function showOfficialAnswer(type) {
  const box = document.getElementById('official-reply');
  box.style.display = 'block';
  if (type === 'docs') {
    box.textContent = 'Regla Oficial LATAM: Presenta tu pasaporte vigente (mínimo 3 meses), boleto de regreso y comprobante de alojamiento.';
  } else {
    box.textContent = 'Regla Oficial LATAM: En el bolso de mano los líquidos deben ir en frascos de máximo 100 ml dentro de una bolsa transparente.';
  }
}

function confirmNovelCheckin() {
  const btn = document.getElementById('novel-btn');
  btn.disabled = true;
  btn.textContent = 'Procesando de forma segura...';
  setTimeout(() => {
    btn.textContent = '✓ Check-in Completado';
    btn.style.background = '#0d8a52';
    const step = document.getElementById('novel-step-2');
    step.classList.remove('priority');
    step.querySelector('.circle-icon').style.background = '#0d8a52';
    step.querySelector('.circle-icon').textContent = '✓';
    const msg = document.getElementById('novel-msg');
    msg.textContent = '¡Listo! Tu tarjeta de embarque quedó guardada en el teléfono y funciona sin internet.';
    msg.style.display = 'block';
  }, 800);
}