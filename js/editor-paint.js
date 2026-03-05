const canvas = document.getElementById('pizarra');
const ctx = canvas.getContext('2d');
const colorPicker = document.getElementById('colorPicker');
const grosorPincel = document.getElementById('grosorPincel');
const btnLimpiar = document.getElementById('btnLimpiar');

let dibujando = false;
let xAnterior = 0;
let yAnterior = 0;

// Configuración de suavizado
ctx.lineCap = 'round';
ctx.lineJoin = 'round';

function obtenerCoordenadas(e) {
    const rect = canvas.getBoundingClientRect();
    // Soporte para mouse y pantallas táctiles
    const clientX = e.clientX || e.touches[0].clientX;
    const clientY = e.clientY || e.touches[0].clientY;
    
    return {
        x: clientX - rect.left,
        y: clientY - rect.top
    };
}

function iniciar(e) {
    dibujando = true;
    const { x, y } = obtenerCoordenadas(e);
    xAnterior = x;
    yAnterior = y;
}

function dibujar(e) {
    if (!dibujando) return;
    e.preventDefault(); // Evita que la pantalla se mueva al dibujar

    const { x, y } = obtenerCoordenadas(e);

    ctx.beginPath();
    ctx.moveTo(xAnterior, yAnterior);
    ctx.lineTo(x, y);
    
    // Actualiza color y grosor en cada trazo
    ctx.strokeStyle = colorPicker.value;
    ctx.lineWidth = grosorPincel.value;
    
    ctx.stroke();

    xAnterior = x;
    yAnterior = y;
}

function detener() {
    dibujando = false;
    ctx.beginPath();
}

// Eventos de Mouse
canvas.addEventListener('mousedown', iniciar);
canvas.addEventListener('mousemove', dibujar);
canvas.addEventListener('mouseup', detener);
canvas.addEventListener('mouseleave', detener);

// Eventos Táctiles (Celulares)
canvas.addEventListener('touchstart', iniciar);
canvas.addEventListener('touchmove', dibujar);
canvas.addEventListener('touchend', detener);

// Botón Limpiar
btnLimpiar.addEventListener('click', () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
});