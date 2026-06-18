ScrollReveal().reveal('.wel, .logo1, .qua, .trust, .btn, .image, .hero-header, .image, .hero-header1, .hero-card1, .ready, .ready1, .footer-hero, .footer-hero1',{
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