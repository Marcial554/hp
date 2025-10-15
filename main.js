document.addEventListener('DOMContentLoaded', () => {
  const usuario = localStorage.getItem('usuario');

  if (!usuario) {
    // Si no hay usuario, ir al login dentro de la carpeta login
    window.location.href = 'login.html';
  } else {
    // Mostrar saludo y botón de cerrar sesión
    const header = document.createElement('div');
    header.style.cssText = `
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: #004aad;
      color: white;
      padding: 10px 20px;
      font-weight: bold;
    `;

    const saludo = document.createElement('span');
    saludo.textContent = `👤 Bienvenido, ${usuario}`;

    const logout = document.createElement('button');
    logout.textContent = 'Cerrar sesión';
    logout.style.cssText = `
      background: #ff3b3b;
      color: white;
      border: none;
      border-radius: 8px;
      padding: 5px 10px;
      cursor: pointer;
    `;

    logout.addEventListener('click', () => {
      localStorage.removeItem('usuario');
      // Redirigir a login con la ruta correcta
      window.location.href = 'login/login.html';
    });

    header.appendChild(saludo);
    header.appendChild(logout);
    document.body.prepend(header);
  }
});
