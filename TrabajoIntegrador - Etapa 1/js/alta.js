// ==========================
//  Datos y estado
// ==========================
let productos = JSON.parse(localStorage.getItem('productos')) || []

// ==========================
//  Inicialización
// ==========================
function start() {
  productos = JSON.parse(localStorage.getItem('productos')) || []
  const form = document.querySelector('form')
  if (form) form.addEventListener('submit', agregar)
  representarTablaProductos() // Mostrar listado siempre
}
document.addEventListener('DOMContentLoaded', start)

// ==========================
//  Alta de producto
// ==========================
function agregar(e) {
  e.preventDefault()
  const form = document.querySelector('form')

  if (!form.checkValidity()) {
    form.classList.add('was-validated')
    return
  }

  // Construcción del objeto producto
  const producto = {
    nombre: nombre.value,
    precio: parseFloat(precio.value),
    stock: parseInt(stock.value),
    marca: marca.value,
    categoria: categoria.value,
    foto: foto.value,
    envio: envio.checked
  }

  // Guardar en memoria y persistencia
  productos.push(producto)
  localStorage.setItem('productos', JSON.stringify(productos))

  // Actualizar vista
  representarTablaProductos()
  form.reset()
}

// ==========================
// Renderizado de tabla
// ==========================
function representarTablaProductos() {
  const tabla = document.querySelector('table')

  if (!productos.length) {
    tabla.innerHTML = '<h2>No se encontraron productos para mostrar</h2>'
    return
  }

  // Encabezados dinámicos
  const encabezados = ['Nombre','Precio','Stock','Marca','Categoría','Foto','Envío']
  let html = '<thead><tr>' + encabezados.map(h => `<th>${h}</th>`).join('') + '</tr></thead><tbody>'

  // Filas dinámicas
  html += productos.map(p => `
    <tr>
      <td>${p.nombre}</td>
      <td class="centrar">$${p.precio.toFixed(2)}</td>
      <td class="centrar">${p.stock}</td>
      <td>${p.marca}</td>
      <td>${p.categoria}</td>
      <td><img width="75" src="${p.foto}" alt="${p.nombre}"></td>
      <td class="centrar">${p.envio ? 'Sí' : 'No'}</td>
    </tr>
  `).join('')

  tabla.innerHTML = html + '</tbody>'
}
