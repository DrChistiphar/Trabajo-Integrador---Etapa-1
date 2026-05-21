// ------------------------------------
//        variables globales
// ------------------------------------


// ------------------------------------
//        funciones globales
// ------------------------------------
function representarCardsProductos() {
    let cards = ''
    
    if(productos.length) {
        for(let i = 0; i < productos.length; i++) {
            const producto = productos[i]
            cards += `
                <article class="card">
                    <h2>${producto.nombre}</h2>
                    <div class="card-image-wrap">
                        <img src="${producto.foto}" alt="${producto.nombre}">
                    </div>
                    <div class="card-details">
                        <p><strong>Precio:</strong> $${producto.precio}</p>
                        <p><strong>Stock:</strong> ${producto.stock}</p>
                        <p><strong>Marca:</strong> ${producto.marca}</p>
                        <p><strong>Categoría:</strong> ${producto.categoria}</p>
                        <p class="card-description">${producto.detalles}</p>
                        <p class="envio"><strong>Envío:</strong> ${producto.envio ? 'Si' : 'No'}</p>
                    </div>
                    <button class="card-action">Agregar al carrito</button>
                </article>
            `
        }
    }
    else cards += '<h2>No se encontraron productos para mostrar</h2>'

    document.querySelector('.section-cards-body').innerHTML = cards
}


function start() {
    console.warn( document.querySelector('title').innerText )

    representarCardsProductos()
}

