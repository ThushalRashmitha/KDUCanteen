// =========================
// HERO SLIDER
// =========================

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

let currentSlide = 0;

function showSlide(index){

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    dots.forEach(dot => {
        dot.classList.remove("active");
    });

    slides[index].classList.add("active");
    dots[index].classList.add("active");
}

function nextSlide(){

    currentSlide++;

    if(currentSlide >= slides.length){
        currentSlide = 0;
    }

    showSlide(currentSlide);
}

// Auto Slide Every 4 Seconds

setInterval(nextSlide, 4000);


// Dot Click

dots.forEach((dot,index)=>{

    dot.addEventListener("click",()=>{

        currentSlide = index;
        showSlide(index);

    });

});


// =========================
// CATEGORY FILTER
// =========================

const categoryButtons =
document.querySelectorAll(".sidebar ul li");

const cards =
document.querySelectorAll(".card");

categoryButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        categoryButtons.forEach(item=>{
            item.classList.remove("selected");
        });

        button.classList.add("selected");

        const category =
        button.getAttribute("data-category");

        cards.forEach(card=>{

            if(
                category === "all" ||
                card.getAttribute("data-category") === category
            ){
                card.style.display = "block";
            }
            else{
                card.style.display = "none";
            }

        });

    });

});


// =========================
// SIDEBAR AD SLIDER
// =========================

const sideAd =
document.getElementById("adImage");

const adImages = [

    "cakesho.png",
    "icesho.png",
    "teasho.png"

];

let currentAd = 0;

function changeAd(){

    currentAd++;

    if(currentAd >= adImages.length){
        currentAd = 0;
    }

    sideAd.src = adImages[currentAd];
}

setInterval(changeAd,3000);


// =========================
// CARD HOVER EFFECT
// =========================

cards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform =
        "translateY(-5px)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform =
        "translateY(0px)";

    });

});


// =========================
// ORDER BUTTON
// =========================

// =========================
// OPEN MODAL
// =========================

function openModal(modalId) {
    document.getElementById(modalId).style.display = "flex";
}

// =========================
// CLOSE MODAL
// =========================

function closeModal(modalId) {
    document.getElementById(modalId).style.display = "none";
}

// =========================
// CLOSE WHEN CLICK OUTSIDE
// =========================

window.onclick = function(event) {

    const modal = document.getElementById("muffinModal");

    if (event.target == modal) {
        modal.style.display = "none";
    }

};

// =========================
// QUANTITY BUTTONS
// =========================

const muffinModal = document.getElementById("muffinModal");

const minusBtn = muffinModal.querySelector(".quantity button:first-child");
const plusBtn = muffinModal.querySelector(".quantity button:last-child");
const qtyText = muffinModal.querySelector(".quantity span");

let quantity = 1;

plusBtn.addEventListener("click", () => {
    quantity++;
    qtyText.textContent = quantity;
});

minusBtn.addEventListener("click", () => {

    if (quantity > 1) {
        quantity--;
        qtyText.textContent = quantity;
    }

});
window.onclick = function(event){

    const muffinModal =
    document.getElementById("muffinModal");

    if(event.target == muffinModal){

        muffinModal.style.display = "none";

    }

}
