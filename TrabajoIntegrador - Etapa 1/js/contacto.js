// ------------------------------------
//        variables globales
// ------------------------------------


// ------------------------------------
//        funciones globales
// ------------------------------------
function validarContacto(e) {
    e.preventDefault()
    
    const form = document.querySelector('.contact-form')
    
    // Si el formulario es válido, proceder; si no, agregar la clase para mostrar errores
    if (!form.checkValidity()) {
        form.classList.add('was-validated')
        return
    }
    
    // Si llega aquí, el formulario es válido
    console.log('Formulario de contacto válido y enviado')
    // Aquí podrías agregar lógica adicional para enviar datos al servidor
}

function start() {
    console.warn( document.querySelector('title').innerText )
    
    const form = document.querySelector('.contact-form')
    if (form) {
        form.addEventListener('submit', validarContacto)
    }
}
