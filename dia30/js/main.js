/* NIVEL 1*/
const botonOpen = document.getElementById('btn-open');
const botonClose = document.getElementById('btn-close');
const botonMoveto = document.getElementById('btn-moveto');
const botonResizeto = document.getElementById('btn-resizeto');
const botonLocation = document.getElementById('btn-location');

let nuevaVentana;


botonOpen.addEventListener('click', function() {
    nuevaVentana = window.open('pag.html', 'ventanaNueva', 'width=400, height=300')
});

botonClose.addEventListener('click', function() {
    nuevaVentana = window.close()
});

botonMoveto.addEventListener('click', function() {
    nuevaVentana = window.moveTo(300, 500);
    nuevaVentana = focus();
});

botonResizeto.addEventListener('click', function() {
    nuevaVentana.resizeTo(300, 500);
    nuevaVentana = focus();
});

botonLocation.addEventListener('click',function() {
    nuevaVentana.location.href='index.html'
    nuevaVentana = focus();
})


/* NIVEL 2 */
const arraydeDivs = document.querySelectorAll('.divs');
const botonNumeros = document.getElementById('segundo-btn');

botonNumeros.addEventListener('click', function() {
    arraydeDivs.forEach(function(i) {
        i.textContent = Math.floor(Math.random() * 100);
    })
})
