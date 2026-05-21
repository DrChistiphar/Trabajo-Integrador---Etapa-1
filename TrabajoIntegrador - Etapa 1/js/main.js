// ------------------------------------
//         funciones globales
// ------------------------------------
function actualizarBotonCarrito() {
    const botonCarrito = document.querySelector('#boton-carrito')
    if (!botonCarrito) return

    botonCarrito.innerHTML = ''
    botonCarrito.classList.add('carrito-boton')

    const link = document.createElement('a')
    link.href = './carrito.html'
    link.setAttribute('aria-label', 'Ir al carrito')
    link.className = 'carrito-boton-link'

    botonCarrito.appendChild(link)
}

function inicializarPagina() {
    actualizarBotonCarrito()
    if (typeof start === 'function') {
        start()
    }
}

window.onload = inicializarPagina