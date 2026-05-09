const imagenesSlider = document.querySelector("#imagenes");
const sliderTexto = document.querySelector("#slider-texto");
const h1 = sliderTexto.querySelector("h1");
const p = sliderTexto.querySelector("p");
const btn = sliderTexto.querySelector("a");

const contenedorOfertas = document.querySelector("#productos-oferta");


////// SLIDER
const cambiarImagen = (valor = 1) => {
  imagenMostrada += valor;

  if (imagenMostrada >= imagenes.length) imagenMostrada = 0;
  if (imagenMostrada < 0) imagenMostrada = imagenes.length - 1;

  imagenesSlider.style.left = `-${imagenMostrada * 100}%`;

  actualizarTexto(imagenMostrada);
}

const actualizarTexto = (index) => {
  const contenido = contenidoSlider[index];
  h1.textContent = contenido.titulo;
  p.textContent = contenido.descripcion;
  btn.textContent = contenido.boton;
  btn.href = contenido.href

  sliderTexto.style.top = contenido.posicion.top;
  sliderTexto.style.left = contenido.posicion.left;
}

// Carga imágenes en el slider
const cargarImagenes = () => {
  imagenes.forEach((imagen) => {
    const partes = imagen.split("/");
    const nombreConExtension = partes[partes.length - 1];
    const alt = nombreConExtension.split(".")[0];
    
    imagenesSlider.innerHTML += `
      <img src="${imagen}" alt="${alt}">
    `;
  })
}

cargarImagenes();
actualizarTexto(imagenMostrada);

setInterval(() => cambiarImagen(1), 6000);

document.querySelector("#btn-siguiente").addEventListener("click", () => cambiarImagen(1));
document.querySelector("#btn-anterior").addEventListener("click", () => cambiarImagen(-1));


/////////// PRODUCTOS EN OFERTA


const mostrarProductosOferta = () => {
  const enOferta = productos.filter(p => p.oferta && p.descuento);
  
  const seleccionados = [];
  const cantidad = Math.min(4, enOferta.length); 

  while (seleccionados.length < cantidad) {
    const aleatorio = enOferta[Math.floor(Math.random() * enOferta.length)];
    if (!seleccionados.includes(aleatorio)) {
      seleccionados.push(aleatorio);
    }
  }

  contenedorOfertas.innerHTML = ""; 

  seleccionados.forEach(producto => {
    const nuevoPrecio = producto.precio - (producto.precio * producto.descuento / 100);

    const card = document.createElement("a");
    card.href = `detalle.html?id=${producto.id}`;

    card.innerHTML = `
      <div class="contenedor-img">
        <div class="etiqueta-descuento">CON DESCUENTO</div>
        <img src="${producto.imagenes[0]}" alt="${producto.nombre}">
      </div>
      <h3>${producto.nombre}</h3>
      <p class="precio-con-oferta">
        $${nuevoPrecio.toFixed(0)}
        <span class="tachado">$${producto.precio}</span>
        <span class="cartel-descuento">${producto.descuento}% OFF</span>
        
      </p>
     
    `;

    const img = card.querySelector("img");


if (producto.imagenes.length > 1) {
  const imagenNormal = producto.imagenes[0];
  const imagenHover = producto.imagenes[1];


  img.addEventListener("mouseover", () => {
    img.src = imagenHover;
  });

  img.addEventListener("mouseout", () => {
    img.src = imagenNormal;
  });
}

    

    contenedorOfertas.append(card);
  });
}

mostrarProductosOferta(); 



////// MODAL
const iconoUsuario = document.getElementById("icono-usuario");
const modal = document.getElementById("modal-login");
const btnCerrar = document.getElementById("btn-cerrar");


iconoUsuario.addEventListener("click", (e) => {
  e.preventDefault();
  modal.classList.remove("oculto");
})


btnCerrar.addEventListener("click", () => {
  modal.classList.add("oculto");
})


modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.add("oculto");
  }
})



////////// FORM NEWSLETTER
//// SELECTORES ////

const inputNombre = document.querySelector("#nombre");
const inputEmail = document.querySelector("#email");
const inputTel = document.querySelector("#telefono");
const inputDir = document.querySelector("#direccion");
const inputCom = document.querySelector("#comentario");
const inputTyc = document.querySelector("#tyc");

const formularioNew = document.querySelector("#formulario")
const mensaje =document.querySelector("#mensaje")
const contenedoresErrores = document.querySelectorAll(".error")
//// FUNCIONES ////

const mostrarError = (mensajeError, idCampo) => {

    const campoError = document.querySelector(`#error-${idCampo}`);


    campoError.textContent = mensajeError;
}

const validarEmail = () => {
    let emailIngresado = inputEmail.value;
    let error = "";

    const dominio = emailIngresado.split("@")[1];

    if (!emailIngresado) {
        error = "Debes ingresar un email."
    } else if (!emailIngresado.includes("@")) {
        error = "El email debe tener una @ para ser válido."
    } else if (emailIngresado.startsWith("@")) {
        error = "El email no puede comenzar con una @"
    } else if (!dominio.includes(".")) {
        error = "El email debe contener un punto después de la arroba."
    } else if (dominio.indexOf(".") === 0) {
        error = "El email debe contener texto antes del punto."
    } else if (dominio.endsWith(".")) {
        error = "El email no puede terminar con un punto."
    }


    mostrarError(error, "email")


    return !error
}


const validarNombre = () => {
    let nombreIngresado = inputNombre.value.trim();
    let error = "";


    if (!nombreIngresado) {
        error = "El nombre no puede estar vaciío."
    } else if (nombreIngresado.length < 2) {
        error = "El nombre debe tener al menos 2 letras."
    }


    mostrarError(error, "nombre")

    return !error
}

 const validarTel = () => {
     const telIngresado = inputTel.value.trim();
     let error = "";

    if (!telIngresado) {
         error = "Debes ingresar un número de teléfono."
    }  else if (telIngresado.length !== 9) {
        error = "El número debe tener 9 caracteres."
    }


     mostrarError(error, "telefono")

     return !error

 }

 const validarDireccion = () => {
  let dirIngresada = inputDir.value.trim();
  let error = "";

  if (!dirIngresada) {
    error = "La dirección no puede estar vacía.";
  }

  mostrarError(error, "direccion");
  return !error;
};

const validarComentario = () => {
  let comentarioIngresado = inputCom.value.trim();
  let error = "";

  if (!comentarioIngresado) {
    error = "El comentario no puede estar vacío.";
  }

  mostrarError(error, "comentario");
  return !error;
};

const validarTyc =()=>{
    const aceptado = inputTyc.checked;

    if(!aceptado){
        mostrarError("Debes aceptar los términos y condiciones.", "tyc")
    }

    return aceptado
}

const validarFormulario = (e) => {

    contenedoresErrores.forEach((error)=> error.textContent="")


    e.preventDefault();


    const esValido = validarNombre() && validarEmail() && validarTel() && validarDireccion() && validarComentario() && validarTyc();

    

    if(esValido){

        mensaje.textContent ="Enviado correctamente."
    }
}


//// EVENTOS ////


inputEmail.addEventListener("blur", validarEmail)
inputNombre.addEventListener("blur", validarNombre)
inputTel.addEventListener("blur", validarTel)
inputCom.addEventListener("blur", validarComentario)
inputDir.addEventListener("blur", validarDireccion)
inputTyc.addEventListener("blur", validarTyc)

formularioNew.addEventListener("submit", validarFormulario)




//// Efecto reveal 

const revealElements = document.querySelectorAll('.reveal');

const revelarAlScroll = () => {
  revealElements.forEach(elemento => {
    const posicionElemento = elemento.getBoundingClientRect();
    const estaVisible = posicionElemento.top < window.innerHeight - 100;

    if (estaVisible) {
      elemento.classList.add('visible');
    }
  })
}

window.addEventListener('scroll', revelarAlScroll);
window.addEventListener('load', revelarAlScroll);