const squares = document.getElementById("square");
const iris = document.getElementById("iris");
const eyeball = document.getElementById("eyeball");

document.addEventListener("mousemove", event => {
    let posX = event.clientX - window.innerWidth / 2;
    let posY = event.clientY - window.innerHeight / 2;

    squares.style.transform = "translate(" + posX * 0.01 + "%, " + posY * 0.01 + "%)";
    iris.style.transform = "translate(" + posX * 0.06 + "%, " + posY * 0.06 + "%)";
    eyeball.style.transform = "translate(" + posX * 0.08 + "%, " + posY * 0.08 + "%)";

    let veinX = (posX * 0.06) + 78;
    let veinY = (posY * 0.06);
    squares.style.backgroundPosition = veinX + "px " + veinY + "px";
});