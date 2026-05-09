
const producto1 = {
  id: 1,
  nombre: "Árnes",
  categoria: "Accesorios",
  tipoMascota: ["Perros", "Gatos"], 
  precio: 1200,
  imagenes: ["img/arnes3.jpg","img/arnes1.jpg", "img/arnes2.jpg"],
  descripcion: "El arnés para mascotas está diseñado para facilitar su uso con accesorios de aluminio de aviación y sin necesidad de ajustes.",
};

const producto2 = {
  id: 2,
  nombre: "Correa Extensible",
  categoria: "Correas",
  tipoMascota: ["Perros", "Gatos"], 
  precio: 1320,
  imagenes: ["img/correaext1.jpg", "img/correaext2.jpg", "img/correaext3.jpg" ],
  descripcion: "Correa extensible, con movimiento libre 360°, 5 metros de diversión y libertad, o si lo desea con tranca para limitarles la distancia.",
  oferta: true,
  descuento: 40,
}

const producto3 = {
  id: 3,
  nombre: "Cadena de Juguete",
  categoria: "Juguetes",
  tipoMascota: ["Perros", "Gatos"], 
  precio: 950,
  imagenes: ["img/cadena1.jpg", "img/cadena2.jpg"],
  descripcion: "Juguetes minimalistas modernos para mascotas.",
}

const producto4 = {
  id: 4,
  nombre: "Juguete Cuerda con Agarre",
  categoria: "Juguetes",
  tipoMascota: ["Perros", "Gatos"], 
  precio: 950,
  imagenes: ["img/agarre1.jpg", "img/agarre2.jpg", "img/agarre3.jpg", "img/agarre4.jpg"],
  descripcion: "Juguetes minimalistas modernos para mascotas.",
}



const producto5 = {
  id: 5,
  nombre: "Plato de Cerámica para ansiosos",
  categoria: "Comedores y Bebederos",
  tipoMascota: ["Perros", "Gatos"], 
  precio: 1110,
  imagenes: ["img/platoansioso1.jpg", "img/platoansioso2.jpg"],
  descripcion: "Comedero de cerámica, diseño para manejo de ansiedad.",
  oferta: true,
  descuento: 40,
}

const producto6 = {
  id: 6,
  nombre: "Llavero personalizado",
  categoria: "Accesorios",
  tipoMascota: ["Perros", "Gatos"], 
  precio: 1460,
  imagenes: ["img/llavero1.jpg", "img/llavero2.jpg", "img/llavero3.jpg"],
  descripcion: "Llavero personalizado ideal para identificar a tu mascota.",
}

const producto7 = {
  id: 7,
  nombre: "Correa",
  categoria: "Correas",
  tipoMascota: ["Perros", "Gatos"], 
  precio: 980,
  imagenes: ["img/correa1.jpg", "img/correa2.jpg", "img/correa3.jpg"],
  descripcion: "Cómoda, segura y duradera. Con manija acolchada y gancho metálico giratorio para paseos sin enredos.",
}

const producto8 = {
  id: 8,
  nombre: "Collar de Cuero",
  categoria: "Collares",
  tipoMascota: "Perros", 
  precio: 960,
  imagenes: ["img/collarcuero1.jpg", "img/collarcuero2.jpg", "img/collarcuero3.jpg"],
  descripcion: "Collar de cuero para perros.",
  oferta: true,
  descuento: 40,
}

const producto9 = {
  id: 9,
  nombre: "Collar de Goma",
  categoria: "Collares",
  tipoMascota: "Perros", 
  precio: 860,
  imagenes: ["img/collargoma1.jpg", "img/collargoma2.jpg", "img/collargoma3.jpg"],
  descripcion: "Collar de goma para perros.",
}

const producto10 = {
  id: 10,
  nombre: "Plato de Cerámica con soporte",
  categoria: "Comedores y Bebederos",
  tipoMascota: ["Perros", "Gatos"], 
  precio: 1210,
  imagenes: ["img/platosoporte1.jpg", "img/platosoporte2.jpg", "img/platosoporte3.jpg"],
  descripcion: "Comedero de cerámica con soporte.",
  oferta: true,
  descuento: 40,
}

const producto11 = {
  id: 11,
  nombre: "Poste Rascador",
  categoria: "Accesorios",
  tipoMascota: "Gatos", 
  precio: 1220,
  imagenes: ["img/rascador1.jpg", "img/rascador2.jpg"],
  descripcion: "Poste rascador para gatos.",
}

const producto12 = {
  id: 12,
  nombre: "Cama",
  categoria: "Accesorios",
  tipoMascota: ["Perros", "Gatos"],
  precio: 1320,
  imagenes: ["img/cama1.jpg", "img/cama2.jpg"],
  descripcion: "Cama para perros y gatos.",
  oferta: true,
  descuento: 40,
}

const producto13 = {
  id: 13,
  nombre: "Collar de Cuerda",
  categoria: "Collares",
  tipoMascota: ["Perros"],
  precio: 1320,
  imagenes: ["img/arnescuerda.jpg", "img/arnescuerda2.jpg", "img/arnescuerda3.jpg"],
  descripcion: "Collar de cuerda para tu perro.",
  oferta: true,
  descuento: 40,
}

const productos = [producto1, producto2, producto3, producto4, producto5, producto6, producto7, producto8, producto9, producto10, producto11, producto12, producto13];


//// SLIDER
 const imagenes = [
     "img/slider4.jpg",
     "img/slider5.jpg",
    // "img/slider3.jpg",

 ]
 let imagenMostrada = 0;

const contenidoSlider = [
  {
    titulo: "Disfrutá de los mejores productos para tu mascota en un solo lugar.",
    boton: "Ver más",
    href: "catalogo.html",
    posicion: { top: "35%", left: "60%" }
  },
  {
    titulo: "¡Un look con actitud!",
    descripcion: "Llevate este conjunto con descuento especial",
    boton: "Ver más",
    href: "detalle.html?id=8",
    posicion: { top: "50%", left: "10%" }
  },
  // {
  //   titulo: "Título de la imagen 3",
  //   descripcion: "Descripción para la imagen 3",
  //   boton: "Botón 3",
  //       href: "catalogo.html",

  //   posicion: { top: "50%", left: "60%" }
  // }
];

