// 1. Seleccionamos los elementos del DOM
const botones = document.querySelectorAll('.menu-btn');
const titulo = document.getElementById('titulo-seccion');

// 2. Al cargar la página, comprobamos si hay algo guardado en localStorage
const seccionGuardada = localStorage.getItem('seccionActiva');
if (seccionGuardada) {
    titulo.textContent = seccionGuardada;
}

// 3. Añadimos el evento 'click' a cada botón
botones.forEach(boton => {
    // Marcamos el botón activo si coincide con lo guardado al recargar
    if (boton.textContent === seccionGuardada) {
        boton.classList.add('activo');
    }

    boton.addEventListener('click', () => {
        const nombreSeccion = boton.textContent;

        // Mostramos el nombre en el <h1>
        titulo.textContent = nombreSeccion;

        // Guardamos el nombre en localStorage
        localStorage.setItem('seccionActiva', nombreSeccion);

        // Actualizamos el estado visual del botón activo
        botones.forEach(b => b.classList.remove('activo'));
        boton.classList.add('activo');
    });
});


function open_img(url){
    document.querySelector("#lightbox img").setAttribute("src", url);
    document.querySelector("#lightbox").classList.add("active");
}

function close_img(){
    document.querySelector("#lightbox").classList.remove("active");
}