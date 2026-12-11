/* N1: EJERCICIO 1 */
const boton1 = document.getElementById('btn1');  /* estoy declarando la variable */
const div1 = document.getElementById('div1');  /*estoy declarando la variable */

boton1.addEventListener('click', () => {  /* estoy llamando al botón y diciendo que al hacer 'click' va a pasar algo */
    div1.classList.toggle('animacion');  /* estoy especificando qué es lo que va a pasar al hacer 'click' */
});

/* N1: EJERCICIO 2 */
const boton2 = document.getElementById('btn2');
const parrafo2 = document.getElementById('parrafo2');

boton2.addEventListener('click', () => {
    parrafo2.classList.remove('estilo');
    parrafo2.classList.add("estilo2");
});

/* N1: EJERCICICO 3 */
const boton3 = document.getElementById('btn3')
const div3 = document.getElementById('div3')

boton3.addEventListener('click', () => {
    div3.classList.toggle('cambio')
});

/* N1: EJERCICIO 4 */
const boton4 = document.getElementById('btn4');
const div4 = document.getElementById('div4');
let numero = 0;

boton4.addEventListener('click', () => { /* puedes poner function() o () =>  y es lo misnmo, son dos formas de hacer una funciín*/
    numero++;

    const nuevoDiv = document.createElement('div');
    nuevoDiv.classList.add('nuevo-elemento');

    nuevoDiv.textContent = numero;
    const color = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    nuevoDiv.style.backgroundColor = color;

    div4.appendChild(nuevoDiv);

    nuevoDiv.addEventListener('click', function() {
        nuevoDiv.remove();
    })
});



