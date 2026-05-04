const AUTH_KEY = 'centro_estudiantes_user';

async function login(email, password) {
  try {
    const response = await fetch('/api/usuarios.json');
    const data = await response.json();

    const usuario = data.usuarios.find(
      u => u.email === email && u.password === password && u.activo
    );

    if (usuario) {
      const { password: _, ...userSafe } = usuario;
      localStorage.setItem(AUTH_KEY, JSON.stringify(userSafe));
      return { success: true, user: userSafe };
    } else {
      return { success: false, error: 'Email o contraseña incorrectos' };
    }
  } catch (error) {
    return { success: false, error: 'Error de conexión' };
  }
}

function logout() {
  localStorage.removeItem(AUTH_KEY);
  window.location.href = '/pages/login.html';
}

function getCurrentUser() {
  const data = localStorage.getItem(AUTH_KEY);
  return data ? JSON.parse(data) : null;
}

function isAuthenticated() {
  return getCurrentUser() !== null;
}

function requireAuth() {
  if (!isAuthenticated()) {
    window.location.href = '/pages/login.html';
  }
}