// Select elements
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinksContainer = document.getElementById('nav-links');
const navLinks = document.querySelectorAll('.nav-item');

// 1. Handle Scroll Effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// 2. Mobile Menu Toggle
hamburger.addEventListener('click', () => {
    navLinksContainer.classList.toggle('open');
});

// 3. Active Link & Smooth Scroll
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        // Remove active class from all
        navLinks.forEach(nav => nav.classList.remove('active'));
        
        // Add active to current
        this.classList.add('active');

        // Close mobile menu
        navLinksContainer.classList.remove('open');
    });
});