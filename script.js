// script.js
document.addEventListener('DOMContentLoaded', () => {

    // --- Mobile Navigation Toggle ---
    const menuToggle = document.querySelector('.mobile-nav-toggle');
    const mainNav = document.querySelector('.main-nav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('is-active');
            mainNav.classList.toggle('is-active');
        });
    }

    // --- Active Nav Link on Scroll ---
    const navLinks = document.querySelectorAll('.main-nav a');
    const sections = document.querySelectorAll('section[id]');

    function changeNavOnScroll() {
        let currentSection = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 150) {
                currentSection = section.getAttribute('id');
            }
        });

        // De-activate all nav links first
        navLinks.forEach(link => link.classList.remove('active'));

        // Activate the correct one
        const activeLink = document.querySelector(`.main-nav a[href*="${currentSection}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }

        // Special case for booking page
        if (window.location.pathname.includes('booking.html')) {
            const bookingBtn = document.querySelector('.main-nav a[href="booking.html"]');
            if (bookingBtn) {
                 bookingBtn.classList.add('active');
            }
        }
    }

    window.addEventListener('scroll', changeNavOnScroll);
});
