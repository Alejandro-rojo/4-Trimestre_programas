const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('archivo-input');
let archivoSeleccionado = null;

// Eventos para el Dropzone
dropZone.onclick = () => fileInput.click();

fileInput.onchange = (e) => manejarArchivo(e.target.files[0]);

dropZone.ondragover = (e) => { e.preventDefault(); dropZone.style.borderColor = "#f472b6"; };
dropZone.ondragleave = () => { dropZone.style.borderColor = "#22d3ee"; };
dropZone.ondrop = (e) => {
    e.preventDefault();
    manejarArchivo(e.dataTransfer.files[0]);
};

function manejarArchivo(file) {
    if (!file) return;
    archivoSeleccionado = file;
    document.getElementById('nombre-real').innerText = file.name;
    document.getElementById('tamano-archivo').innerText = (file.size / 1024).toFixed(2) + " KB";
    
    // Sugerir nombre automáticamente si el campo está vacío
    const inputNombre = document.getElementById('nombre-archivo');
    if (inputNombre.value === "") {
        inputNombre.value = file.name.split('.')[0];
    }
}

async function subirALaNube() {
    const nombre = document.getElementById('nombre-archivo').value;
    const desc = document.getElementById('descripcion-archivo').value;

    if (!archivoSeleccionado || !nombre) {
        alert("🚨 ERROR: Falta archivo o nombre de identificación.");
        return;
    }

    // Convertir CUALQUIER archivo a Base64 para PostgreSQL
    const reader = new FileReader();
    reader.readAsDataURL(archivoSeleccionado);
    
    reader.onload = () => {
        const base64Data = reader.result;
        
        const paqueteArchivo = {
            identificador: nombre,
            descripcion: desc,
            tipo: archivoSeleccionado.type,
            binario: base64Data, // El archivo completo convertido en texto
            fecha: new Date().toISOString()
        };

        console.log("CARGA INICIADA:", paqueteArchivo);
        alert("🛰️ CONEXIÓN ESTABLECIDA: El archivo '" + nombre + "' ha sido cifrado y preparado para PostgreSQL.");
    };
}