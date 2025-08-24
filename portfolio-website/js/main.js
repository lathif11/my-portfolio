// This file contains JavaScript code for interactivity on the portfolio website.

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Form submission handling
// document.getElementById('contact-form').addEventListener('submit', function(e) {
//     e.preventDefault();
    
//     const name = document.getElementById('name').value;
//     const email = document.getElementById('email').value;
//     const subject = document.getElementById('subject').value;
//     const message = document.getElementById('message').value;

//     // Here you can add code to send the form data to a server or an email service

//     alert(`Thank you, ${name}! Your message has been sent.`);
//     this.reset(); // Reset the form fields
// });

// // Back to top button functionality
// const backToTopButton = document.getElementById('back-to-top');

// window.addEventListener('scroll', () => {
//     if (window.scrollY > 300) {
//         backToTopButton.classList.remove('hidden');
//     } else {
//         backToTopButton.classList.add('hidden');
//     }
// });

// backToTopButton.addEventListener('click', () => {
//     window.scrollTo({
//         top: 0,
//         behavior: 'smooth'
//     });
// });