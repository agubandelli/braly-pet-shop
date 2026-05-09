// selectores
const contenedorProducto = document.querySelector("#producto");
const miniaturas = document.querySelector("#miniaturas");
const ampliacion = document.querySelector("#ampliacion");
const contenedorSugerencias = document.querySelector("#productos-sugeridos");


// variables globales
let productoSeleccionado; 

// funciones
const identificarProducto = (idProducto) => {
    productoSeleccionado = productos.find(producto => producto.id === idProducto);

    if (productoSeleccionado) {
        mostrarProducto();
    } else {
        contenedorProducto.innerHTML = "<p>No se encontró ningún producto.</p>";
    }
}

const mostrarProducto = () => {
    document.title = productoSeleccionado.nombre + " - Braly";

   let precioHTML = `<p class="precio-sin-oferta">Precio: $${productoSeleccionado.precio}</p>`;

    if (productoSeleccionado.oferta && productoSeleccionado.descuento) {
        const nuevoPrecio = productoSeleccionado.precio - (productoSeleccionado.precio * productoSeleccionado.descuento / 100);

        precioHTML = `
            <p class="precio-con-oferta">
                $${nuevoPrecio.toFixed(0)} 
                <span class="tachado">$${productoSeleccionado.precio}</span> 
                <span class="cartel-descuento">${productoSeleccionado.descuento}% OFF</span>
            </p>
        `;
    }

    contenedorProducto.innerHTML = `
        <h2>${productoSeleccionado.nombre}</h2>
        ${precioHTML}
        <p>${productoSeleccionado.descripcion}</p> 
        <a href="detalle.html?id=${producto.id}" class="botones">AGREGAR AL CARRITO</a>
    `;
}


// iniciadores
const url = new URL(window.location.href);
const idProducto = url.searchParams.get("id");
identificarProducto(parseInt(idProducto));


/////MINIATURAS
const mostrarAmpliacion = (imagen) => {
    const alt = imagen.slice(0, imagen.indexOf("."));
    ampliacion.innerHTML = `<img src="${imagen}" alt="${alt}" >`
}



const cargarMiniaturas = () => {
    productoSeleccionado.imagenes.forEach((imagen, indice) => {
        const imagenMiniatura = document.createElement("button");
        imagenMiniatura.classList.add("mini-imagen")
        imagenMiniatura.innerHTML = `<img src="${imagen}">`

        if (indice === 0) {
            imagenMiniatura.classList.add("seleccionada");

            mostrarAmpliacion(imagen);
        }

        imagenMiniatura.addEventListener("click", () => {
            mostrarAmpliacion(imagen);

            const seleccionados = document.querySelectorAll(".seleccionada");
            seleccionados.forEach((img) => img.classList.remove("seleccionada")
            )
           
            imagenMiniatura.classList.add("seleccionada")
        })
        
        miniaturas.append(imagenMiniatura)
    })

}

const mostrarSugerencias = () => {
    contenedorSugerencias.innerHTML = "";

    const sugerencias = productos
        .filter(producto =>
            producto.id !== productoSeleccionado.id &&
            producto.categoria === productoSeleccionado.categoria
        )
        .slice(0, 4); 

    sugerencias.forEach(producto => {
        const card = document.createElement("div");
        card.classList.add("sugerencia");

        let etiqueta = "";
        let precioHTML = `<p class="precio-sin-oferta">$${producto.precio}</p>`;

        if (producto.oferta && producto.descuento) {
            const nuevoPrecio = producto.precio - (producto.precio * producto.descuento / 100);

            
            precioHTML = `
                <p class="precio-con-oferta">
                    $${nuevoPrecio.toFixed(0)} 
                    <span class="tachado">$${producto.precio}</span> 
                    <span class="cartel-descuento">${producto.descuento}% OFF</span>
                </p>
            `;
        }

        card.innerHTML = `
            <a href="detalle.html?id=${producto.id}" class="contenedor-img">
                ${etiqueta}
                <img src="${producto.imagenes[0]}" alt="${producto.nombre}">
            </a>
            <h4>${producto.nombre}</h4>
            ${precioHTML}
            <a href="detalle.html?id=${producto.id}" class="btn-ver">Ver más</a>
        `;

        contenedorSugerencias.append(card);
    });
};


//// INICIALIZADORES
cargarMiniaturas();
mostrarSugerencias();








