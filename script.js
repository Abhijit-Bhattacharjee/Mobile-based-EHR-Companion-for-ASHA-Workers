// ============================================
// Mobile Menu Toggle
// ============================================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle mobile menu
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ============================================
// Smooth Scrolling for Navigation Links
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ============================================
// CTA Button Click Handlers
// ============================================
const ctaButtons = document.querySelectorAll('.cta-btn, .cta-btn-large');

ctaButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Scroll to contact section
        const contactSection = document.getElementById('contact');
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth' });
        } else {
            alert('Get Started: Sign up will be available soon!');
        }
    });
});

// ============================================
// Contact Form Handling
// ============================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const message = this.querySelector('textarea').value;
        
        // Basic validation
        if (name.trim() === '' || email.trim() === '' || message.trim() === '') {
            alert('Please fill in all fields');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address');
            return;
        }
        
        // Show success message
        alert(`Thank you ${name}! Your message has been sent. We will contact you at ${email} soon.`);
        
        // Reset form
        this.reset();
    });
}

// ============================================
// Scroll Animation - Fade In On Scroll
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Add fade-in animation to elements
const animatedElements = document.querySelectorAll(
    '.feature-card, .benefit-item, .testimonial-card, .info-item, .stat-card'
);

// Add animation keyframes dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Observe elements
animatedElements.forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// ============================================
// Navbar Background on Scroll
// ============================================
const navbar = document.querySelector('.navbar');
const heroSection = document.querySelector('.hero');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
    }
});

// ============================================
// Counter Animation for Statistics
// ============================================
function animateCounter(element, target, duration = 2000) {
    const startValue = 0;
    const startTime = Date.now();
    
    function updateCounter() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Use easing function for smooth animation
        const easeProgress = progress < 0.5 
            ? 2 * progress * progress 
            : -1 + (4 - 2 * progress) * progress;
        
        const currentValue = Math.floor(startValue + (target - startValue) * easeProgress);
        element.textContent = currentValue.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        }
    }
    
    updateCounter();
}

// Trigger counter animation when statistics section comes into view
const statsSection = document.querySelector('.statistics');
let statsAnimated = false;

const statsObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !statsAnimated) {
            statsAnimated = true;
            const statCards = document.querySelectorAll('.stat-card h3');
            
            statCards.forEach(card => {
                const text = card.textContent;
                let target = 0;
                
                if (text.includes('50K')) target = 50000;
                else if (text.includes('2M')) target = 2000000;
                else if (text.includes('15+')) target = 15;
                else if (text.includes('98%')) target = 98;
                
                // Extract just the number for animation
                const number = parseInt(text.replace(/\D/g, ''));
                if (!isNaN(number) && number > 0) {
                    animateCounter(card, number);
                }
            });
            
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

if (statsSection) {
    statsObserver.observe(statsSection);
}

// ============================================
// Feature Card Hover Effects
// ============================================
const featureCards = document.querySelectorAll('.feature-card');

featureCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// ============================================
// Testimonial Auto-Scroll (Optional)
// ============================================
let autoScrollTimer;

function startAutoScroll() {
    const testimonialsContainer = document.querySelector('.testimonials-grid');
    if (!testimonialsContainer) return;
    
    autoScrollTimer = setInterval(() => {
        const firstCard = testimonialsContainer.firstElementChild;
        if (firstCard) {
            testimonialsContainer.appendChild(firstCard);
        }
    }, 5000);
}

function stopAutoScroll() {
    clearInterval(autoScrollTimer);
}

const testimonialsSection = document.querySelector('.testimonials');
if (testimonialsSection) {
    testimonialsSection.addEventListener('mouseenter', stopAutoScroll);
    testimonialsSection.addEventListener('mouseleave', startAutoScroll);
    startAutoScroll();
}

// ============================================
// Keyboard Navigation
// ============================================
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close mobile menu if open
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// ============================================
// Page Load Animation
// ============================================
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
    
    // Add initial animation to header
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.animation = 'fadeInUp 0.8s ease forwards';
    }
});

// ============================================
// Performance: Lazy Loading Images (if needed)
// ============================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img.lazy').forEach(img => imageObserver.observe(img));
}

// ============================================
// Accessibility: Focus Management
// ============================================
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// Add focus visible styles
const focusStyle = document.createElement('style');
focusStyle.textContent = `
    .keyboard-nav *:focus {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
    }
`;
document.head.appendChild(focusStyle);

// ============================================
// Utility Functions
// ============================================

// Get element by ID
function getElement(id) {
    return document.getElementById(id);
}

// Add class to element
function addClass(element, className) {
    if (element) element.classList.add(className);
}

// Remove class from element
function removeClass(element, className) {
    if (element) element.classList.remove(className);
}

// Toggle class
function toggleClass(element, className) {
    if (element) element.classList.toggle(className);
}

// Log to console (can be replaced with error logging service)
function log(message, type = 'info') {
    console.log(`[${type.toUpperCase()}] ${message}`);
}

// Ready state
document.addEventListener('DOMContentLoaded', () => {
    log('Page loaded and DOM is ready');
});

// ============================================
// Service Worker Registration (Optional)
// ============================================
if ('serviceWorker' in navigator) {
    // Uncomment to register service worker
    // navigator.serviceWorker.register('sw.js')
    //     .then(reg => log('Service Worker registered'))
    //     .catch(err => log('Service Worker registration failed', 'error'));
}
