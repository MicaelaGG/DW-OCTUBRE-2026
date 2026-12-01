// EJERCICIO 1 //
function numerospares(a,b) {

    for (let i = a; i <= b; i += 2) {
        console.log(i);
    }
}
numerospares(0,100);


// EJERCICIO 2 //
function cuadrado5x5(c) {
    //este es el tamaño del cuadrado//
    const size = c;

    //entra el primer for//
    for (let fila = 0; fila < size; fila++) {
        let linea = ""; //las lineas arrancan vacías//
        for (let col = 0; col < size; col++) {
            //entra este for, y va a iterar 5 veces 
            // por que es el tamaño establecido 
            // en size, por tanto a la linea 
            // se le va a sumar un * 5 veces 
            // hasta que llegue a 5, va para 
            // abajo e imprime esos 5 asteriscos. 
            // Vuelve al for de arriba y repite//
            linea += "* ";
        }
        console.log(linea);
    }
}
cuadrado5x5(5);


// EJERCICIO 3 //
function cuadrado5x5hueco(d) {
    const size = d;

    for (let fila = 0; fila < size; fila++) {
        let linea ="";
        for (let col = 0; col < size; col++) {
            /* Aquí estamos poniendo lo de antes pero estamos señalando que el interior tiene que estar vacío,
            entonces marcamos con el if la condición para cuando estén vacíos. El || significo "o", entonces son 4 huecos
            porque en programación se empieza a contar desde 0, por lo tanto el 4 lo consigo poniendo el size (que es 5) -1
            
            col 0   col 1   col 2   col 3   col 4
fila 0  [  *       *       *       *       *  ]  <-- Borde superior
fila 1  [  *       ·       ·       ·       *  ]
fila 2  [  *       ·       ·       ·       *  ]
fila 3  [  *       ·       ·       ·       *  ]
fila 4  [  *       *       *       *       *  ]  <-- Borde inferior
           ^                               ^
     Borde izquierdo                 Borde derecho */

            if (fila === 0 || fila === size - 1 || col === 0 || col === size - 1) {
                linea += "* "; /* mientras pase eso, habrá un asterisco*/
            } else {
                linea += "  "; /* sino, no habrá nada (así se crean los huec sen blanco) */
            }
        }
        console.log(linea);
    } 
 
}
cuadrado5x5hueco(5);


// EJERCICIO 4 //