ScrollReveal().reveal('.sec, .story, .sec1-hero1, .image, .sec2, .sec3, .sec4-word, .footer-hero, .footer-hero1',{
    origin: 'bottom',
    distance: '50px',
    duration: 1000,
    interval: 200,
    reset: true,
});

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks")

hamburger.addEventListener('click', () =>{
    navLinks.classList.toggle("active");
});