// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const menu = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
    menu.classList.toggle('active');
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        menu.classList.remove('active');
        
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

// Scroll Effect for Header
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.padding = '0.7rem 2rem';
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.padding = '1rem 2rem';
        header.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.05)';
    }
});

// Contact Form Submission
const contactForm = document.querySelector('.contact-form');
const submitBtn = document.querySelector('.submit-btn');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simulate form submission
        submitBtn.textContent = 'Sending...';
        
        setTimeout(() => {
            submitBtn.textContent = 'Message Sent!';
            contactForm.reset();
            
            setTimeout(() => {
                submitBtn.textContent = 'Send Message';
            }, 3000);
        }, 1500);
    });
}

// Animation on scroll (simple version)
window.addEventListener('scroll', () => {
    const elements = document.querySelectorAll('.product-card, .value-card');
    
    elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        const isVisible = (rect.top <= window.innerHeight * 0.8);
        
        if (isVisible) {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }
    });
});

// Initial sample reviews data
const initialReviews = [
    {
        name: "Sarah M.",
        initials: "SM",
        date: "December 15, 2024",
        rating: 5,
        text: "Absolutely divine! The chocolate cream was so rich and the pastry was perfectly light. Will definitely be back!",
        item: "Chocolate Éclair"
    },
    {
        name: "John D.",
        initials: "JD", 
        date: "December 10, 2024",
        rating: 5,
        text: "Best croissant in town! Buttery, flaky, and fresh. The perfect start to my morning.",
        item: "Croissant"
    },
    {
        name: "Maria L.",
        initials: "ML",
        date: "December 8, 2024", 
        rating: 4,
        text: "Beautiful presentation and delicious taste. The fruit was so fresh and the custard was perfect!",
        item: "Fruit Tart"
    },
    {
        name: "Alex P.",
        initials: "AP",
        date: "December 5, 2024",
        rating: 5,
        text: "These macarons are incredible! So many flavors to choose from and each one is perfectly balanced.",
        item: "Almond Macaron"
    }
];

// Function to generate star rating HTML
function generateStars(rating) {
    let starsHTML = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            starsHTML += '<span class="star filled">★</span>';
        } else {
            starsHTML += '<span class="star">★</span>';
        }
    }
    return starsHTML;
}

// Function to create a review card (updated to match HTML structure)
function createReviewCard(review) {
    const reviewCard = document.createElement('div');
    reviewCard.className = 'review-card';
    
    reviewCard.innerHTML = `
        <div class="review-header">
            <span class="review-name">${review.name}</span>
            <span class="review-rating">${'★'.repeat(review.rating)}</span>
        </div>
        ${review.item ? `<div class="review-item">${review.item}</div>` : ''}
        <div class="review-text">${review.text}</div>
    `;
    
    return reviewCard;
}

// Function to display reviews
function displayReviews(reviews) {
    const container = document.getElementById('reviewsContainer');
    if (container) {
        // Clear existing reviews except the initial HTML ones
        container.innerHTML = '';
        
        reviews.forEach(review => {
            container.appendChild(createReviewCard(review));
        });
    }
}

// Initialize page functionality
window.addEventListener('load', () => {
    // Initialize scroll animations
    document.querySelectorAll('.product-card, .value-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Display initial reviews
    displayReviews(initialReviews);
});

// Review form functionality (updated to match HTML IDs)
document.addEventListener('DOMContentLoaded', function() {
    const reviewForm = document.getElementById('reviewForm');
    
    if (reviewForm) {
        reviewForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get current date
            const today = new Date();
            const options = { month: 'long', day: 'numeric', year: 'numeric' };
            const formattedDate = today.toLocaleDateString('en-US', options);
            
            // Get form values (updated to match HTML IDs)
            const name = document.getElementById('reviewName').value;
            const rating = parseInt(document.querySelector('input[name="rating"]:checked').value);
            const item = document.getElementById('item').value;
            const text = document.getElementById('review').value;
            
            // Create initials from name
            const nameParts = name.split(' ');
            let initials = '';
            nameParts.forEach(part => {
                if (part) initials += part[0].toUpperCase();
            });
            
            // Create new review object
            const newReview = {
                name,
                initials,
                date: formattedDate,
                rating,
                text,
                item
            };
            
            // Add to reviews and display
            initialReviews.unshift(newReview);
            displayReviews(initialReviews);
            
            // Show thank you message and hide form
            const thankYouMessage = document.getElementById('thankYouMessage');
            thankYouMessage.style.display = 'block';
            reviewForm.style.display = 'none';
            
            // Reset form and show it again after 3 seconds
            setTimeout(() => {
                thankYouMessage.style.display = 'none';
                reviewForm.style.display = 'block';
                reviewForm.reset();
            }, 3000);
        });
    }
});