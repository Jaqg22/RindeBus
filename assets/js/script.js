
// Muestra la fecha actual en formato "Día, dd/mm/yyyy" en el elemento con clase .fecha_login

const DIAS = ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];

function obtenerFechaDiaTexto() {
    const d = new Date();
    const dia = DIAS[d.getDay()];
    const dd = String(d.getDate()).padStart(2,'0');
    const mm = String(d.getMonth()+1).padStart(2,'0');
    const yyyy = d.getFullYear();
    return `${capitalizar(dia)}, ${dd}/${mm}/${yyyy}`;
}

function capitalizar(t){ return t.charAt(0).toUpperCase()+t.slice(1); }

function iniciarFechaHeader() {
    const el = document.querySelector('.fecha_login');
    if(!el) return;
    const tick = () => el.textContent = obtenerFechaDiaTexto();
    tick();
    // Actualiza cada minuto (por si cambia el día a medianoche)
    setInterval(tick, 60 * 1000);
}

document.addEventListener('DOMContentLoaded', iniciarFechaHeader);
// fin fecha actual

// Aquí puedes agregar más funciones JavaScript si es necesario
