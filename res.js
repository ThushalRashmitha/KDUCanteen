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

    "WhatsApp Image 2026-06-16 at 9.05.46 PM.jpeg",
    "WhatsApp Image 2026-06-16 at 9.24.12 PM.jpeg",
    "WhatsApp Image 2026-06-16 at 9.24.40 PM.jpeg"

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
// FOOD MODAL
// =========================


function openRiceModal(){
    document.getElementById("eggModal").classList.add("active");
}

function closeRiceModal(){
    document.getElementById("eggModal").classList.remove("active");
}
// =========================
// CHICKEN RICE MODAL
// =========================

function openRiceModal() {
    document.getElementById("riceModal").style.display = "flex";
}

function closeRiceModal() {
    document.getElementById("riceModal").style.display = "none";
}
// =========================
// CHICKEN FRIED RICE MODAL
// =========================

function openFriedRiceModal() {
    document.getElementById("friedRiceModal").style.display = "flex";
}

function closeFriedRiceModal() {
    document.getElementById("friedRiceModal").style.display = "none";
}
// =========================
// CHICKEN NOODLES MODAL
// =========================

function openModal(id){
    document.getElementById(id).style.display = "flex";
}

function closeModal(id){
    document.getElementById(id).style.display = "none";
}