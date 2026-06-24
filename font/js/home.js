
const slides = document.querySelectorAll(".slide");

let currentSlide = 0;

function showSlide(index){

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    slides[index].classList.add("active");
}

setInterval(() => {

    currentSlide++;

    if(currentSlide >= slides.length){
        currentSlide = 0;
    }

    showSlide(currentSlide);

}, 3000);
window.addEventListener("click", function(e){

    const chickenFriedRiceModal =
    document.getElementById("chickenFriedRiceModal");

    if(e.target === chickenFriedRiceModal){

        chickenFriedRiceModal.style.display = "none";

    }

});