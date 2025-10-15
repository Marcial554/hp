document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('loginForm');
  const errorEl = document.getElementById('error');

  const usuariosValidos = [
    { user: 'kevin', pass: '60940618' },
    { user: 'marcial', pass: '60829206' },
    { user: 'daniel', pass: '62047769' },
    { user: 'anderson', pass: '75743907' },
  ];

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const user = document.getElementById('username').value.trim().toLowerCase();
    const pass = document.getElementById('password').value.trim();

    const valido = usuariosValidos.find(u => u.user === user && u.pass === pass);

    if (valido) {
      localStorage.setItem('usuario', user);
      window.location.href = '../index.html'; // Redirige a la tienda
    } else {
      errorEl.textContent = '❌ Usuario o contraseña incorrectos';
    }
  });
});
