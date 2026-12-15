/*nos guardamos Todos los botones que tenga la clase nav-button*/
const buttons = document.querySelectorAll(".nav-button");
/*nos guardamos todas las sections que esten dentro de main*/
const sections = document.querySelectorAll("main > section");

/*recorremos todos nuestros botones, que nos guardamos antes*/
/*los dos parametros son, cada boton individualmente, y el index(la posicion)*/
buttons.forEach((button, buttonIndex) => {
  /*al hacerle click a cada boton individualmente*/
  button.addEventListener("click", () => {
    /*creamos una constante donde nos guardamos el ultimo boton activo
    arranca el boton que tenga la clase active en el html*/
    const lastActiveButton = document.querySelector(".nav-button.active");
    /*y aca decimos que, si nuestro ultimo boton activo existe*/
    if (lastActiveButton) {
      /*que le saque la clase active*/
      lastActiveButton.classList.remove("active");
      /*y ponga el aria selected en false(para ciegos)*/
      lastActiveButton.setAttribute("aria-selected", "false");
    }

    /*creamos una constante donde nos guardamos la ultima section activa
    que arranca siendo el section que tenga la clase
    active en el main del html*/
    const lastActiveSection = document.querySelector("main > section.active");
    /*si nuestra ultima section active existe*/
    if (lastActiveSection) {
      /*que le saque la clase active*/
      lastActiveSection.classList.remove("active");
      /*y ponga el aria selected en false(para ciegos)*/
      lastActiveSection.setAttribute("aria-hidden", "true");
    }

    /*entonces ahora nada tiene la clase active, por lo que estarian 
    todos hidden*/

    /*tonces al boton que se haya clickeado*/
    /*se le agrega la clase active*/
    button.classList.add("active");
    /*lo mismo para los ciegos*/
    button.setAttribute("aria-selected", "true");

    /*y acá a nuestro array con las secciones que nos
    guardamos antes, lo llamamos y le pasamos que
    en el index en el que estamos de los botones
    se le agregue tambien el active entonces se ve*/
    /*nosotros tenemos 3 botones y 3 secciones en el msimo
    orden, entonces basicamente hacemos que al clickear el boton
    en el index en el que este, se active tambien en el mismo
    index de las sections y se activan juntas*/
    sections[buttonIndex].classList.add("active");
    sections[buttonIndex].setAttribute("aria-hidden", "false");
  });
});