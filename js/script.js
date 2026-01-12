// Hamburger Menu Functionality
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');
const navLinks = document.querySelectorAll('.nav-links li');

// Toggle menu when burger is clicked
burger.addEventListener('click', () => {
    // Toggle nav menu
    nav.classList.toggle('nav-active');
    
    // Animate burger icon
    burger.classList.toggle('toggle');
    
    // Animate nav links with delay
    navLinks.forEach((link, index) => {
        if (link.style.animation) {
            link.style.animation = '';
        } else {
            link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
        }
    });
});

// Close menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('nav-active');
        burger.classList.remove('toggle');
        
        // Reset animations
        navLinks.forEach(link => {
            link.style.animation = '';
        });
    });
});