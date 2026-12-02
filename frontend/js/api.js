// Si la página se abre desde el servidor (localhost:3000) usa ruta relativa;
// si se abre con Live Server o doble clic, apunta al servidor Node.
const API = (location.protocol.startsWith('http') && location.port === '3000')
  ? '/api' : 'http://localhost:3000/api';

const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g,
  c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const dinero = n => '$' + Number(n).toLocaleString('es-CO');

const Sesion = {
  token: () => localStorage.getItem('token'),
  usuario() { try { return JSON.parse(localStorage.getItem('usuario')); } catch { return null; } },
  guardar(token, usuario) {
    localStorage.setItem('token', token);
    localStorage.setItem('usuario', JSON.stringify(usuario));
  },
  cerrar() {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    location.href = 'Login2.html';
  }
};

// Mensaje tipo alerta de Bootstrap (requiere <div id="aviso" class="d-none"></div>)
function aviso(texto, tipo = 'success') {
  const caja = $('aviso');
  if (!caja) { alert(texto); return; }
  caja.className = 'alert alert-' + tipo;
  caja.textContent = texto;
  clearTimeout(aviso.t);
  aviso.t = setTimeout(() => caja.className = 'd-none', 4000);
}

// Llamada genérica a la API: agrega el token automáticamente
async function api(ruta, metodo = 'GET', cuerpo) {
  const token = Sesion.token();
  let res;
  try {
    res = await fetch(API + ruta, {
      method: metodo,
      headers: { 'Content-Type': 'application/json', ...(token && { Authorization: 'Bearer ' + token }) },
      body: cuerpo ? JSON.stringify(cuerpo) : undefined
    });
  } catch {
    throw new Error('No se pudo conectar con el servidor. ¿Ejecutaste "npm start"?');
  }
  const datos = await res.json().catch(() => ({}));
  if (res.status === 401 && token) Sesion.cerrar();   // token vencido
  if (!res.ok) throw new Error(datos.error || 'Error en la petición');
  return datos;
}

// Páginas que solo se ven con sesión iniciada
function exigirSesion() {
  if (!Sesion.token()) { location.href = 'Login2.html'; return false; }
  return true;
}

// Muestra "Hola, nombre / Cerrar sesión" o "Iniciar sesión" en la barra de navegación
function pintarSesion() {
  const u = Sesion.usuario();
  document.querySelectorAll('.solo-sesion').forEach(e => e.classList.toggle('d-none', !u));
  const caja = $('nav-sesion');
  if (!caja) return;
  if (u) {
    caja.innerHTML = `<span class="navbar-text">Hola, ${esc(u.nombre)}</span>
      <button class="btn btn-outline-danger btn-sm" id="btn-salir">Cerrar sesión</button>`;
    $('btn-salir').addEventListener('click', Sesion.cerrar);
  } else {
    caja.innerHTML = '<a class="btn btn-primary btn-sm" href="Login2.html">Iniciar sesión</a>';
  }
}
document.addEventListener('DOMContentLoaded', pintarSesion);
