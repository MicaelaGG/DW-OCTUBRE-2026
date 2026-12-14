let slideIndex = 1;

const btnprev = document.querySelector("#prev");
const btnnext = document.querySelector("#next");
const btndot1 = document.querySelector("#dot1");
const btndot2 = document.querySelector("#dot2");
const btndot3 = document.querySelector("#dot3");

showSlides(slideIndex);

function plusSlides(n) {
    showSlides(slideIndex += n);
}

function currentSlide(n) {
    showSlides(slideIndex = n);
}

function showSlides(n) {
    let i;
    let slides = document.querySelectorAll(".my-slides");
    let dots = document.querySelectorAll(".dot");
    if (n > slides.length) { slideIndex = 1 }
    if (n < 1) { slideIndex = slides.length }
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
        dots[i].classList.remove("active");
    }
    slides[slideIndex - 1].style.display = "block";
    dots[slideIndex - 1].classList.add("active");
}

btnprev.addEventListener("click", function () {
    plusSlides(-1);
});
btnnext.addEventListener("click", function () {
    plusSlides(1);
});
btndot1.addEventListener("click", function () {
    currentSlide(1);
});
btndot2.addEventListener("click", function () {
    currentSlide(2);
});
btndot3.addEventListener("click", function () {
    currentSlide(3);
});