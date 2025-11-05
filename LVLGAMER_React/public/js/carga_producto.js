function renderProductos(categoria = 'todos') {
    const container = document.getElementById('lista-productos');
    const productosFiltrados = categoria === 'todos'
        ? productosData
        : productosData.filter(p => p.categoria === categoria);

    container.innerHTML = '';

    productosFiltrados.forEach(producto => {
        const div = document.createElement('div');
        div.className = 'ficha';
        div.innerHTML = `
            <a href="detalle_producto.html?id=${producto.id}">
                <div class="img-box">
                    <img src="${producto.imagen}" alt="${producto.nombre}">
                </div>
            </a>
            <h3><a href="detalle_producto.html?id=${producto.id}">${producto.nombre}</a></h3>
            <hr>
            <p class="categoria">${producto.categoria}</p>
            <p class="descripcion">${producto.descripcion}</p>
            <p class="precio">$${producto.precio.toLocaleString()} CLP</p>
            <p class="stock">Stock: ${producto.stock} unidades</p>
            <input type="button" value="&#128722; Agregar al Carrito" onclick="agregarAlCarrito(${producto.id})">
        `;
        container.appendChild(div);
    });
}