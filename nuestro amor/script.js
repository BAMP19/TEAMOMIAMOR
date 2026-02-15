const USUARIO = 'miamor';
const CLAVE = '9meses';
const FECHA_INICIO = new Date('2025-05-15T00:00:00');

const frases = [
  'Te amo 💕',
  'Eres mi vida 💖',
  'Mi mundo eres tú ✨'
];

const loginBtn = document.getElementById('login-btn');
const loginScreen = document.getElementById('login-screen');
const mainApp = document.getElementById('main-app');
const loginError = document.getElementById('login-error');

loginBtn.addEventListener('click', () => {
  const user = username.value.trim();
  const pass = password.value;

  if (user === USUARIO && pass === CLAVE) {
    loginScreen.classList.add('hidden');
    mainApp.classList.remove('hidden');
    initContador();
  } else {
    loginError.textContent = 'Datos incorrectos';
  }
});

/* CONTADOR */
function initContador() {
  setInterval(() => {
    const diff = new Date() - FECHA_INICIO;

    document.getElementById('cnt-dias').textContent =
      Math.floor(diff / 86400000);

    document.getElementById('cnt-horas').textContent =
      Math.floor(diff / 3600000) % 24;

    document.getElementById('cnt-minutos').textContent =
      Math.floor(diff / 60000) % 60;

    document.getElementById('cnt-segundos').textContent =
      Math.floor(diff / 1000) % 60;

  }, 1000);
}

