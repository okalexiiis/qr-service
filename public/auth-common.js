// Shared auth helpers for index.html and mobile.html. Load config.js first.
(function () {
  const API = window.SPOTGAME_API_BASE;

  function apiErrorMessage(res, data) {
    if (res.status === 429) return 'Demasiados intentos. Espera un minuto.';
    if (data && data.message === 'User already exists') return 'Ese usuario o correo ya está registrado.';
    if (data && data.message === 'Invalid credentials') return 'Usuario o contraseña incorrectos.';
    if (data && data.message === 'Validation error') return 'Datos inválidos. Revisa los campos.';
    if (res.status === 400) return (data && data.message) || 'Datos inválidos. Revisa los campos.';
    return (data && data.message) || 'Error inesperado.';
  }

  // Reads the active tab's inputs (ids r-*/l-*), validates, POSTs to
  // /auth/register or /auth/login, stores token+usuario in localStorage.
  // Returns { token, usuario }. Throws Error with a user-facing Spanish message.
  async function authSubmit(activeTab) {
    let endpoint, body;

    if (activeTab === 'register') {
      const nombre   = document.getElementById('r-name').value.trim();
      const username = document.getElementById('r-username').value.trim();
      const correo   = document.getElementById('r-email').value.trim();
      const password = document.getElementById('r-password').value;
      if (!nombre || !username || !correo || !password) throw new Error('Completa todos los campos.');
      if (password.length < 8) throw new Error('La contraseña debe tener al menos 8 caracteres.');
      endpoint = `${API}/auth/register`;
      body = { nombre, username, correo, contrasena: password };
    } else {
      const username = document.getElementById('l-username').value.trim();
      const password = document.getElementById('l-password').value;
      if (!username || !password) throw new Error('Completa todos los campos.');
      endpoint = `${API}/auth/login`;
      body = { username, contrasena: password };
    }

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) throw new Error(apiErrorMessage(res, data));

    localStorage.setItem('qr_auth_token', data.token);
    localStorage.setItem('qr_auth_user', JSON.stringify(data.usuario));
    return data;
  }

  // Tab switcher UI shared by both pages (same element ids).
  function switchAuthTab(tab) {
    document.getElementById('tab-register').classList.toggle('active', tab === 'register');
    document.getElementById('tab-login').classList.toggle('active', tab === 'login');
    document.getElementById('fields-register').style.display = tab === 'register' ? '' : 'none';
    document.getElementById('fields-login').style.display    = tab === 'login'    ? '' : 'none';
    document.getElementById('form-title').textContent = tab === 'register' ? 'Crea tu cuenta' : 'Bienvenido de vuelta';
    document.getElementById('btn-submit').textContent = tab === 'register' ? 'Registrarse' : 'Iniciar sesión';
  }

  window.SpotAuth = { apiErrorMessage, authSubmit, switchAuthTab };
})();
