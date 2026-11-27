// ====== 1. Modificar un link que ya existe =======
const linkExistente = document.querySelector('#link-existente');

linkExistente.href = 'https://developer.mozilla.org/es/';
linkExistente.textContent = 'Documentacion de MDN';
linkExistente.targer = '_blank';
linkExistente.rel = 'noopener noreferrer';

// ====== 2. Crear un link nuevo desde 0 =======
const contenedor = document.querySelector('#contenedor');

const nuevoLink = document.createElement('a');
nuevoLink.href = 'https://www.theodinproject.com';
nuevoLink.textContent = 'Ir a the Odin Project';
nuevoLink.target = '_blank';
nuevoLink.rel = 'noopener noreferrer';
contenedor.appendChild(nuevoLink);

// ====== 3. Crear una imagen =======
const imagen = document.createElement('img');
imagen.alt = 'cachorro negro';
imagen.width = 300;

imagen.addEventListener('load', () =>{
    console.log('Imagen cargada', imagen.naturalWidth, 'x', imagen.naturalHeight);
});

imagen.addEventListener('error', () => {
    console.error('No se puede cargar la imagen');
});

imagen.src = 'https://picsum.photos/id/237/300/200';
contenedor.appendChild(imagen);

// ====== 4. Imagen que funciona como link (<img> dentro de <a>) =======
const linkConImagen = document.createElement('a');
linkConImagen.href = 'https://picsum.photos';
linkConImagen.target = '_blank';
linkConImagen,rel = 'noopener noreferrer';

const miniatura = document.createElement('img');
miniatura.src = 'https://picsum.photos/id/1025/150/100';
miniatura.alt = 'Ir a lorem Picsum';// es una imagen-link, el alt describe el destino

linkConImagen.appendChild(miniatura);
contenedor.appendChild(linkConImagen);

// ====== Pripiedad vs. atributo =======
const linkRelativo = document.createElement('a');
linkRelativo.setAttribute('herg', 'contacto.html');

console,log(linkRelativo.getAttribute('href'));
console.log(linkRelativo.href);
