
// =====================================
// 1. SLIDER DATA
// =====================================

const slides = [

    {
        title: 'Good food.\nGreater good.',
        highlight: 'Greater good.',
        text: 'Connect your surplus with someone’s next meal. Together, we can nourish communities and give good food a second chance.',
        note: 'Fresh food. A fresh start.',
        image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200'
    },

    {
        title: 'Less waste.\nMore possibility.',
        highlight: 'More possibility.',
        text: 'A little extra in your kitchen can mean a lot to your community. Make sharing surplus food part of your everyday.',
        note: 'A little surplus goes a long way.',
        image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1200'
    },

    {
        title: 'Full plates.\nStronger communities.',
        highlight: 'Stronger communities.',
        text: 'Bring restaurants and charitable organizations together. Turn kindness into a meal, one connection at a time.',
        note: 'Better, when we share.',
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1200'
    }

];


// =====================================
// 2. SELECT HTML ELEMENTS
// =====================================

const slideTitle = document.getElementById('slide-title');
const slideText = document.getElementById('slide-text');
const slideNote = document.getElementById('slide-note');
const slideImage = document.getElementById('slide-image');

const nextButton = document.getElementById('next-slide');
const prevButton = document.getElementById('prev-slide');

const dotsContainer = document.getElementById('slider-dots');


// =====================================
// 3. SLIDER VARIABLES
// =====================================

let currentSlide = 0;
let sliderTimer;


// =====================================
// 4. DISPLAY CURRENT SLIDE
// =====================================

function showSlide(index) {

    const current = slides[index];

    // Update title
    const titleLines = current.title.split('\n');

    slideTitle.innerHTML = '';

    slideTitle.append(
        document.createTextNode(titleLines[0])
    );

    const highlight = document.createElement('span');

    highlight.textContent = current.highlight;

    slideTitle.append(highlight);

    // Update description
    slideText.textContent = current.text;

    // Update note
    slideNote.innerHTML = `♡ &nbsp; ${current.note}`;

    // Update image
    slideImage.src = current.image;

    slideImage.alt = current.title.replace('\n', ' ');

    // Update active dot
    updateDots();

}


// =====================================
// 5. CREATE SLIDER DOTS
// =====================================

function createDots() {

    dotsContainer.innerHTML = '';

    slides.forEach((slide, index) => {

        const dot = document.createElement('button');

        dot.classList.add('dot');

        dot.setAttribute(
            'aria-label',
            `Go to slide ${index + 1}`
        );

        dot.addEventListener('click', () => {

            currentSlide = index;

            showSlide(currentSlide);

            resetTimer();

        });

        dotsContainer.appendChild(dot);

    });

}


// =====================================
// 6. UPDATE ACTIVE DOT
// =====================================

function updateDots() {

    const dots = document.querySelectorAll('.dot');

    dots.forEach((dot, index) => {

        dot.classList.toggle(
            'active',
            index === currentSlide
        );

    });

}


// =====================================
// 7. NEXT SLIDE
// =====================================

function nextSlide() {

    currentSlide++;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    showSlide(currentSlide);

}


// =====================================
// 8. PREVIOUS SLIDE
// =====================================

function previousSlide() {

    currentSlide--;

    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }

    showSlide(currentSlide);

}


// =====================================
// 9. AUTOMATIC SLIDER
// =====================================

function startSlider() {

    clearInterval(sliderTimer);

    sliderTimer = setInterval(() => {

        nextSlide();

    }, 6500);

}


// =====================================
// 10. RESET TIMER
// =====================================

function resetTimer() {

    startSlider();

}


// =====================================
// 11. BUTTON EVENTS
// =====================================

nextButton.addEventListener('click', () => {

    nextSlide();

    resetTimer();

});

prevButton.addEventListener('click', () => {

    previousSlide();

    resetTimer();

});


// =====================================
// 12. INITIALIZE SLIDER
// =====================================

createDots();

showSlide(currentSlide);

startSlider();


// =====================================
// 13. NAVBAR SCROLL EFFECT
// =====================================

const navbar = document.querySelector('.navbar');

if (navbar) {

    window.addEventListener('scroll', function () {

        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

    });

}
