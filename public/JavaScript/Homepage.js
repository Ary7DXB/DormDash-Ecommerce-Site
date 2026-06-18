// JavaScript functionality for interactive page

// Click event for the Chat Bubble
// When the user clicks the chat bubble, display a message saying the feature is still in development
const chatBubble = document.getElementById('chat-bubble');
if (chatBubble) {
    chatBubble.addEventListener('click', () => {
        alert('Chat feature is currently under development.');
    });
}

// Sticky Navigation Bar
// Makes the header stick to the top of the page when the user scrolls past the hero section
const headerElement = document.getElementById('main-header');
const heroSection = document.querySelector('.hero');

if (headerElement && heroSection) {
    const headerObserverOptions = {
        rootMargin: '-80px 0px 0px 0px' // Adjusts when the sticky effect starts
    };

    const headerObserverCallback = (entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) { // If the hero section is not in view
                headerElement.classList.add('sticky'); // Make the header sticky
            } else { // If the hero section is in view
                headerElement.classList.remove('sticky'); // Remove the sticky class
            }
        });
    };

    const headerObserver = new IntersectionObserver(headerObserverCallback, headerObserverOptions);
    headerObserver.observe(heroSection);
}

// Animated Counter for Statistics
// Animates numbers in statistics section from 0 to the target value
function animateCounter(element) {
    const target = +element.getAttribute('data-target'); // Get the target value from the data attribute
    const duration = 2000; // Animation duration in milliseconds
    const startTime = performance.now(); // Record the start time

    function updateCounter(currentTime) {
        const elapsedTime = currentTime - startTime; // Calculate elapsed time
        const progress = Math.min(elapsedTime / duration, 1); // Ensure progress does not exceed 1
        const value = Math.floor(progress * target); // Calculate the current value
        element.textContent = value.toLocaleString(); // Update the text content with the current value

        if (progress < 1) { // If the animation is not complete
            requestAnimationFrame(updateCounter); // Continue the animation
        } else { // Once the animation is complete
            element.textContent = target.toLocaleString(); // Set the final value
        }
    }

    requestAnimationFrame(updateCounter); // Start the animation
}

// Scroll-triggered animations for statistics
// Adds animations to elements when they appear in view
const animatedElements = document.querySelectorAll(
    '.animate-on-scroll, .stats-section h2'
);

const observerOptions = {
    threshold: 0.1, // Trigger animation when 10% of the element is in view
};

const observerCallback = (entries, observer) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) { // If the element is in view
            if (entry.target.classList.contains('stat-item')) { // If the element is a stat item
                animateCounter(entry.target.querySelector('.stat-number')); // Animate the counter
            }
            entry.target.classList.add('animate'); // Add the animation class
            observer.unobserve(entry.target); // Stop observing the element once animated
        }
    });
};

const observer = new IntersectionObserver(observerCallback, observerOptions);
animatedElements.forEach((el) => {
    observer.observe(el); // Observe each animated element
});

// Scroll Animation Handler
// Handles fade-in and slide-in animations for elements when scrolled into view
function handleScrollAnimations() {
    const elements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
    const windowHeight = window.innerHeight; // Get the height of the visible part of the browser

    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top; // Get the position of the element
        const elementVisible = 150; // Distance from bottom of the viewport when animation should start

        if (elementPosition < windowHeight - elementVisible) {
            element.classList.add('active'); // Add the active class to trigger animation
        }
    });
}

// Apply animation classes to elements
// Alternates slide-in directions for image and text containers to create a more dynamic appearance
// Applies fade-in effect to statistics and email content
// The animation classes are used to control how these elements appear on the screen
document.querySelectorAll('.image-text-container').forEach((container, index) => {
    const image = container.querySelector('.section-image');
    const text = container.querySelector('.text-content');
    
    if (image && text) {
        if (index % 2 === 0) { // For even indexed containers
            image.classList.add('slide-in-right'); // Slide image in from the right
            text.classList.add('slide-in-left'); // Slide text in from the left
        } else { // For odd indexed containers
            image.classList.add('slide-in-left'); // Slide image in from the left
            text.classList.add('slide-in-right'); // Slide text in from the right
        }
    }
});

// Adds fade-in effect to statistic items and email content
// These elements gradually appear as the user scrolls down
document.querySelectorAll('.stat-item').forEach(item => {
    item.classList.add('fade-in');
});

document.addEventListener("DOMContentLoaded", () => {
    const allProducts = [
        { id: 3, name: "MacBook Pro 14-inch", price: 8999.0, rating: 4.8, delivery_time: "3-5 days", images: ["https://iphone-dubai.com/image/cache/catalog/Macbook/MacBook%20Pro%20(2021)%20With%2014-Inch%20dubai,%20uae,%20price-1000x1000.jpg"] },
        { id: 4, name: "Samsung Galaxy Tab S7", price: 2499.0, rating: 4.6, delivery_time: "2-4 days", images: ["https://m.media-amazon.com/images/I/51C26Rdpx7L.jpg"] },
        {
            id: 8,
            name: "Principle of Beautiful Web Design Textbook",
            description: "The Principles of Beautiful Web Design is the ideal book for people who can build websites but are seeking the skills and knowledge to visually enhance their sites.",
            category: "books",
            price: 220.0,
            rating: 4.8,
            delivery_time: "4-6 days",
            images: [
                "https://assets.justinmind.com/wp-content/uploads/2021/09/web-design-jason-beaird-book.png",
                "https://m.media-amazon.com/images/I/81Wi9tiUVEL._SL1360_.jpg",
                "https://m.media-amazon.com/images/I/31t2F+3JmuL.jpg",
            ],
        },
    ];

    const productGrid = document.querySelector('#featured-products .featured-products-grid');

    // Render products
    allProducts.forEach(product => {
        const productCard = document.createElement('a'); // Wrap product in an anchor tag
        productCard.href = `/product-details?id=${product.id}`; // Redirect to product details page
        productCard.classList.add('product-card');
        productCard.innerHTML = `
            <img src="${product.images[0]}" alt="${product.name}">
            <div class="product-details">
                <h3>${product.name}</h3>
                <p class="price">AED ${product.price.toFixed(2)}</p>
                <p>Rating: ${product.rating}⭐</p>
                <p class="delivery-time">Delivery: ${product.delivery_time}</p>
            </div>
        `;
        productGrid.appendChild(productCard);
    });
    
});

document.addEventListener("DOMContentLoaded", () => {
    const hash = window.location.hash; // Get the hash (e.g., #smart-student-discounts)

    if (hash) {
        const targetElement = document.querySelector(hash);

        if (targetElement) {
            // Scroll smoothly to the target element
            window.scrollTo({
                top: targetElement.offsetTop - 80, // Adjust for fixed header height
                behavior: "smooth",
            });
        }
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const links = document.querySelectorAll('a[href^="#"]'); // All anchor links

    links.forEach(link => {
        link.addEventListener("click", event => {
            event.preventDefault(); // Prevent default anchor behavior

            const targetId = link.getAttribute("href").substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Adjust for fixed header height
                    behavior: "smooth",
                });
            }
        });
    });
});

// Hover effect for interactive elements
// Scales elements like buttons when hovered over to make them more engaging
function addHoverInteraction(element) {
    element.addEventListener('mouseenter', () => {
        element.style.transform = 'scale(1.05)'; // Scale up the element slightly on hover
        element.style.transition = 'transform 0.3s ease'; // Smooth transition effect
    });

    element.addEventListener('mouseleave', () => {
        element.style.transform = 'scale(1)'; // Scale back to original size when hover ends
    });
}

// Event Listeners
// Add scroll event listener to handle animations when scrolling
window.addEventListener('scroll', handleScrollAnimations);

// Add hover interactions to interactive elements like buttons and stat items
const interactiveElements = document.querySelectorAll('.btn, .stat-item, .email-form button');
interactiveElements.forEach(addHoverInteraction);

// Initial check for elements in view
// This ensures that elements in view on page load are animated immediately
handleScrollAnimations();

// Smooth scroll for navigation links
// Allows the page to scroll smoothly to the target section when navigation links are clicked
// This provides a better user experience compared to abrupt jumps
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        // Adjusted to allow normal navigation since there are no anchors
        if (this.getAttribute('href').startsWith('#')) {
            e.preventDefault(); // Prevent the default click action
            const targetId = this.getAttribute('href').substring(1); // Get the target section ID
            const targetElement = document.getElementById(targetId); // Find the target element
            
            if (targetElement) { // If the target element exists
                targetElement.scrollIntoView({
                    behavior: 'smooth', // Smooth scroll effect
                    block: 'start' // Scroll to the start of the target element
                });
                
            }
        }
    });
});