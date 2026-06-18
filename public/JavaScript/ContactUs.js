// JavaScript/ContactUs.js

document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.getElementById("contact-form");
    const formResponse = document.getElementById("form-response");

    contactForm.addEventListener("submit", function (e) {
        e.preventDefault(); // Prevents the default form submission

        // Retrieve form values
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        // Simple validation
        if (!name || !email || !subject || !message) {
            formResponse.style.color = "red";
            formResponse.textContent = "Please fill in all required fields.";
            return;
        }

        // Email format validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            formResponse.style.color = "red";
            formResponse.textContent = "Please enter a valid email address.";
            return;
        }

        // Mock form submission (e.g., send data to server)
        // Since no backend is set up, we'll simulate a successful submission
        setTimeout(function () {
            contactForm.reset(); // Reset the form
            formResponse.style.color = "green";
            formResponse.textContent = "Thank you for contacting us! We'll get back to you shortly.";
        }, 1000);
    });
});

// JavaScript for Sticky Header and Floating Chat Bubble
document.addEventListener("DOMContentLoaded", function () {
    // Floating Chat Bubble Functionality
    const chatBubble = document.getElementById('chat-bubble');
    if (chatBubble) {
        chatBubble.addEventListener('click', () => {
            alert('Chat feature is currently under development.');
        });
    }

    // Sticky Header Functionality
    const headerElement = document.getElementById('main-header');

    if (headerElement) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) { // Adjust scroll value as needed
                headerElement.classList.add('sticky');
            } else {
                headerElement.classList.remove('sticky');
            }
        });
    }
});
