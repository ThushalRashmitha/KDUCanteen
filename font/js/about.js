// =========================
// ACTIVE NAVIGATION
// =========================

const navLinks = document.querySelectorAll("nav ul li");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});


// =========================
// COUNTER ANIMATION
// =========================

const counters = document.querySelectorAll(".stat-card h2");

const speed = 200;

const startCounter = () => {

    counters.forEach(counter => {

        const target = parseInt(
            counter.innerText.replace(/\D/g, "")
        );

        let count = 0;

        const updateCounter = () => {

            const increment = target / speed;

            if(count < target){

                count += increment;

                counter.innerText =
                    Math.ceil(count) +
                    (counter.innerText.includes("%")
                    ? "%"
                    : "+");

                requestAnimationFrame(updateCounter);

            }
            else{

                if(counter.innerText.includes("%")){
                    counter.innerText = target + "%";
                }
                else{
                    counter.innerText = target + "+";
                }

            }

        };

        updateCounter();

    });

};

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

    if(dots[index]){
        dots[index].classList.add("active");
    }

    currentSlide = index;
}

function nextSlide(){

    currentSlide++;

    if(currentSlide >= slides.length){
        currentSlide = 0;
    }

    showSlide(currentSlide);
}

setInterval(nextSlide, 3000);

dots.forEach((dot, index) => {

    dot.addEventListener("click", () => {
        showSlide(index);
    });

});

showSlide(0);


// =========================
// INTERSECTION OBSERVER
// =========================

const statsSection = document.querySelector(".stats");

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            startCounter();

            observer.unobserve(entry.target);

        }

    });

},
{
    threshold:0.4
});

if(statsSection){
    observer.observe(statsSection);
}



// =========================
// SCROLL REVEAL
// =========================

const reveals = document.querySelectorAll(
`
.about,
.service-card,
.why-card,
.stat-card,
.mission,
.vision,
.cta
`
);

const revealOnScroll = () => {

    reveals.forEach(item => {

        const windowHeight = window.innerHeight;

        const revealTop =
            item.getBoundingClientRect().top;

        const revealPoint = 120;

        if(revealTop < windowHeight - revealPoint){

            item.classList.add("show");

        }

    });

};

window.addEventListener(
    "scroll",
    revealOnScroll
);

revealOnScroll();


// =========================
// SMOOTH SCROLL
// =========================

document
.querySelectorAll('a[href^="#"]')
.forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        const target =
        document.querySelector(
            this.getAttribute("href")
        );

        if(target){

            target.scrollIntoView({
                behavior:"smooth"
            });

        }

    });

});


// =========================
// HEADER SHADOW ON SCROLL

// =========================

const navbar =
document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        navbar.style.boxShadow =
        "0 5px 20px rgba(0,0,0,.15)";

    }
    else{

        navbar.style.boxShadow =
        "0 2px 10px rgba(0,0,0,.08)";

    }
    const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

let current = 0;

function showSlide(index){

    slides.forEach(slide =>
        slide.classList.remove("active")
    );

    dots.forEach(dot =>
        dot.classList.remove("active")
    );

    slides[index].classList.add("active");
    dots[index].classList.add("active");
}

setInterval(() => {

    current++;

    if(current >= slides.length){
        current = 0;
    }

    showSlide(current);

}, 3000);

});
