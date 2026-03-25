//Importe de información del formulario
const form = document.getElementById('Formulario');

// Agregar validación en el evento submit del formulario
if (form) {
    form.addEventListener('submit', function (event) {
        //EventListener valida el formulario y genera una alerta si algún campo está vacío, evitando que el formulario se envíe
        const nombre = document.getElementById('nombre').value.trim();
        const correo = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();
        //declaración de variables para cada campo del formulario, utilizando trim() para eliminar espacios en blanco
        if (nombre === '' || correo === '' || password === '') {
            alert('Por favor, complete todos los campos del formulario.');
            return false; // Evita que el formulario se envíe
        }
        return true; // Permite que el formulario se envíe si todos los campos están completos
    });
}

//&& AND
//|| OR
//Dicha validación verifica el ingreso "NULO" en los campos del formulario (vacío o solo espacios)