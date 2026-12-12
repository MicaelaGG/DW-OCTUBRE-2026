/* NIVEL 1 */
const posiciones = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

posiciones.forEach(function(i) {
    console.log(i);
});

console.log(posiciones[3]);
console.log(posiciones[6]);

console.log(posiciones.length);

posiciones.unshift(0);
console.log(posiciones[0]);

posiciones.push(11);
console.log(posiciones[11]);

posiciones.splice(5,2);
posiciones.forEach(function(i) {
    console.log(i);
});


/* NIVEL 2 */
console.log(posiciones.indexOf(4));

posiciones.reverse();
posiciones.forEach(function(i) {
    console.log(i);
});

console.log(posiciones.join('-'));

const arrayentextito = posiciones.join('-');
const arrayDeVuelta = arrayentextito.split('-');
console.log(arrayDeVuelta);

arrayDeVuelta.forEach(function(i) {
    console.log(i);
});

arrayDeVuelta.forEach(function(valor, index) {
    arrayDeVuelta[index] = valor + "!";
});

console.log(arrayDeVuelta);


/* NIVEL 3 */
const existe = arrayDeVuelta.includes("9!");
console.log(existe);

const encontrado = arrayDeVuelta.find((valor) => valor === "9!");
console.log(encontrado);

const suma = posiciones.reduce (function (acc, num) {
   return acc + num;
}, 0);

console.log(suma);
    