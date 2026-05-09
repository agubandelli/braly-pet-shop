///// CATALOGO


//// Selectores
const contenedorProductos = document.querySelector("#productos");
const selectTipoProducto = document.querySelector("#tipo-producto");
const inputBuscador = document.querySelector("#buscar-productos");


//// Funciones
const mostrarProductos = (listado) => {
    contenedorProductos.innerHTML = "";

    if (listado.length === 0) {
        contenedorProductos.innerHTML = "<p>No se encontraron productos.</p>";
        return;
    }

    for (const producto of listado) {
    const card = document.createElement("a");
   
    card.classList.add("producto");
    card.href = `detalle.html?id=${producto.id}`;

    let etiqueta = "";
    let precioHTML = `<p class="precio-sin-oferta"> $${producto.precio}</p>`;

    if (producto.oferta && producto.descuento) {
        const nuevoPrecio = producto.precio - (producto.precio * producto.descuento / 100);
         etiqueta = `<div class="etiqueta-descuento">CON DESCUENTO</div>`;
        
        precioHTML = `
            <p class="precio-con-oferta">
                $${nuevoPrecio.toFixed(0)} 
                <span class="tachado">$${producto.precio}</span> 
                <span class="cartel-descuento">${producto.descuento}% OFF</span>
            </p>
        `;
    }

  

    card.innerHTML = `
        <div class="contenedor-img">
            ${etiqueta}
            <img src="${producto.imagenes[0]}" alt="${producto.nombre}">
        </div>
        <h3>${producto.nombre}</h3>
        ${precioHTML}
    `;

    



    contenedorProductos.append(card);
}
}

 const cargarOpcionesTipoProducto = () => {
     const categorias = [];

    for (const producto of productos) {
        if (categorias.includes(producto.categoria)) {     
        } else {
    categorias.push(producto.categoria)}
}

    categorias.forEach(categoria => {
    const opcion = document.createElement("option");
    opcion.value = categoria;
    opcion.textContent = categoria;
    selectTipoProducto.append(opcion)});
 }


const filtrarPorTipoProducto = () => {
    const tipoSeleccionado = selectTipoProducto.value;

    if (tipoSeleccionado === "todas") {
        mostrarProductos(productos);
        return;
    }

    const filtrados = productos.filter(p => p.categoria === tipoSeleccionado);
    mostrarProductos(filtrados);
}

const buscarProducto = () => {
    const texto = inputBuscador.value.toLowerCase();

    const filtrados = productos.filter(producto =>
        producto.nombre.toLowerCase().includes(texto) ||
        producto.categoria.toLowerCase().includes(texto)
    );

    mostrarProductos(filtrados);
}


cargarOpcionesTipoProducto();
mostrarProductos(productos);

selectTipoProducto.addEventListener("change", filtrarPorTipoProducto);
inputBuscador.addEventListener("input", buscarProducto);


