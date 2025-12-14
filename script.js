// Dark/Light Mode Toggle
const themeLight = document.getElementById('themeLight');
const themeDark = document.getElementById('themeDark');
const body = document.getElementById('body');

function setActiveTheme(isDark) {
    if (isDark) {
        body.classList.add('dark-mode');
        localStorage.setItem('darkMode', 'true');
        if (themeLight) themeLight.classList.remove('active');
        if (themeDark) themeDark.classList.add('active');
    } else {
        body.classList.remove('dark-mode');
        localStorage.setItem('darkMode', 'false');
        if (themeLight) themeLight.classList.add('active');
        if (themeDark) themeDark.classList.remove('active');
    }
}

// Initialize dark mode from localStorage
const savedDarkMode = localStorage.getItem('darkMode') === 'true';
setActiveTheme(savedDarkMode);

// Theme option buttons
if (themeLight) {
    themeLight.addEventListener('click', () => {
        setActiveTheme(false);
    });
}

if (themeDark) {
    themeDark.addEventListener('click', () => {
        setActiveTheme(true);
    });
}

// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Hero Slider
let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slide');

function initHeroSlider() {
    if (slides.length > 0) {
        // Set first slide as active
        slides[0].classList.add('active');
        
        // Auto-rotate slides every 5 seconds
        setInterval(() => {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }, 5000);
    }
}

// Initialize slider on page load
document.addEventListener('DOMContentLoaded', () => {
    initHeroSlider();
});

// Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all fade-in-up elements
document.addEventListener('DOMContentLoaded', () => {
    const fadeElements = document.querySelectorAll('.fade-in-up');
    fadeElements.forEach(el => {
        observer.observe(el);
    });
});

// Smooth Scroll for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Header Scroll Effect
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// Combobox functionality
function initCombobox(inputId, optionsId) {
    const input = document.getElementById(inputId);
    const options = document.getElementById(optionsId);
    
    if (!input || !options) return;
    
    // Toggle options on input click
    input.addEventListener('click', (e) => {
        e.preventDefault();
        const allOptions = document.querySelectorAll('.combobox-options');
        allOptions.forEach(opt => {
            if (opt !== options) opt.classList.remove('active');
        });
        options.classList.toggle('active');
    });
    
    // Select option
    const optionElements = options.querySelectorAll('.combobox-option');
    optionElements.forEach(option => {
        option.addEventListener('click', () => {
            const value = option.getAttribute('data-value');
            const text = option.textContent;
            input.value = text;
            input.setAttribute('data-value', value);
            options.classList.remove('active');
        });
    });
    
    // Close on outside click
    document.addEventListener('click', (e) => {
        if (!input.contains(e.target) && !options.contains(e.target)) {
            options.classList.remove('active');
        }
    });
}

// Country Code Selector
function initCountryCodeSelector(buttonId, dropdownId, hiddenInputId) {
    const button = document.getElementById(buttonId);
    const dropdown = document.getElementById(dropdownId);
    const hiddenInput = document.getElementById(hiddenInputId);
    
    if (!button || !dropdown || !hiddenInput) return;
    
    // Toggle dropdown
    button.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const allDropdowns = document.querySelectorAll('.country-code-dropdown');
        const allButtons = document.querySelectorAll('.country-code-btn');
        allDropdowns.forEach(dd => {
            if (dd !== dropdown) dd.classList.remove('active');
        });
        allButtons.forEach(btn => {
            if (btn !== button) btn.classList.remove('active');
        });
        dropdown.classList.toggle('active');
        button.classList.toggle('active');
    });
    
    // Select country
    const options = dropdown.querySelectorAll('.country-option');
    options.forEach(option => {
        option.addEventListener('click', () => {
            const code = option.getAttribute('data-code');
            const flag = option.getAttribute('data-flag');
            const flagSpan = button.querySelector('.country-flag');
            const codeSpan = button.querySelector('.country-code');
            
            // Remove selected class from all options
            options.forEach(opt => opt.classList.remove('selected'));
            // Add selected class to clicked option
            option.classList.add('selected');
            
            if (flagSpan) flagSpan.textContent = flag;
            if (codeSpan) codeSpan.textContent = code;
            if (hiddenInput) hiddenInput.value = code;
            
            dropdown.classList.remove('active');
            button.classList.remove('active');
        });
    });
    
    // Close on outside click
    document.addEventListener('click', (e) => {
        if (!button.contains(e.target) && !dropdown.contains(e.target)) {
            dropdown.classList.remove('active');
            button.classList.remove('active');
        }
    });
}

// Initialize comboboxes and country selectors
document.addEventListener('DOMContentLoaded', () => {
    initCombobox('interest', 'interestOptions');
    initCombobox('budget', 'budgetOptions');
    initCountryCodeSelector('heroCountryCode', 'heroCountryDropdown', 'heroCountryCodeValue');
    initCountryCodeSelector('contactCountryCode', 'contactCountryDropdown', 'contactCountryCodeValue');
});

// Form Submission Handler
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    // Store original button text
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    if (submitBtn) {
        const originalText = submitBtn.textContent.trim();
        submitBtn.setAttribute('data-original-text', originalText);
    }
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Get combobox values
        const interestInput = document.getElementById('interest');
        const budgetInput = document.getElementById('budget');
        if (interestInput && interestInput.getAttribute('data-value')) {
            data.interest = interestInput.getAttribute('data-value');
        }
        if (budgetInput && budgetInput.getAttribute('data-value')) {
            data.budget = budgetInput.getAttribute('data-value');
        }
        
        // Validate required fields
        if (!data.name || !data.email) {
            showErrorPopup('Please fill in all required fields.');
            return;
        }
        
        // Validate email
        if (!isValidEmail(data.email)) {
            showErrorPopup('Please enter a valid email address.');
            return;
        }
        
        // Get country code for contact form
        const contactCountryCodeInput = document.getElementById('contactCountryCodeValue');
        const contactCountryCode = contactCountryCodeInput ? contactCountryCodeInput.value : '+44';
        
        // Validate phone if provided
        if (data.phone && !isValidPhone(data.phone)) {
            showErrorPopup('Please enter a valid phone number (7-15 digits).');
            return;
        }
        
        // Combine country code with phone number if provided
        if (data.phone) {
            data.full_phone = contactCountryCode + data.phone;
        }
        
        // Check if terms are agreed
        const termsCheckbox = contactForm.querySelector('input[type="checkbox"]');
        if (termsCheckbox && termsCheckbox.hasAttribute('required') && !termsCheckbox.checked) {
            showErrorPopup('Please agree to the Terms and Conditions to continue.');
            return;
        }
        
        // Show loading state
        showFormLoading(contactForm);
        
        // Simulate form submission with delay
        setTimeout(() => {
            hideFormLoading(contactForm);
            showSuccessPopup('Thank you for your interest! We will contact you soon to schedule your free consultation.');
            contactForm.reset();
            // Reset comboboxes
            if (interestInput) {
                interestInput.value = '';
                interestInput.removeAttribute('data-value');
            }
            if (budgetInput) {
                budgetInput.value = '';
                budgetInput.removeAttribute('data-value');
            }
            console.log('Form submitted:', data);
        }, 2000); // 2 second delay
    });
}

// Popup Modal Functions
function showSuccessPopup(message) {
    const popup = document.createElement('div');
    popup.className = 'form-popup success-popup';
    popup.innerHTML = `
        <div class="popup-content">
            <div class="popup-icon">✓</div>
            <h3>Success!</h3>
            <p>${message}</p>
            <button class="popup-close" onclick="this.closest('.form-popup').remove()">Close</button>
        </div>
    `;
    document.body.appendChild(popup);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (popup.parentNode) {
            popup.remove();
        }
    }, 5000);
}

function showErrorPopup(message) {
    const popup = document.createElement('div');
    popup.className = 'form-popup error-popup';
    popup.innerHTML = `
        <div class="popup-content">
            <div class="popup-icon">✕</div>
            <h3>Error</h3>
            <p>${message}</p>
            <button class="popup-close" onclick="this.closest('.form-popup').remove()">Close</button>
        </div>
    `;
    document.body.appendChild(popup);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (popup.parentNode) {
            popup.remove();
        }
    }, 5000);
}

// Email validation function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Phone validation function
function isValidPhone(phone) {
    if (!phone) return false;
    // Remove spaces, dashes, and parentheses
    const cleaned = phone.replace(/[\s\-\(\)]/g, '');
    // Check if it contains only digits and is between 7-15 digits (without country code)
    const phoneRegex = /^[\d]{7,15}$/;
    return phoneRegex.test(cleaned);
}

// Show loading state
function showFormLoading(form) {
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Submitting...</span>';
        submitBtn.style.opacity = '0.7';
        submitBtn.style.cursor = 'not-allowed';
    }
}

// Hide loading state
function hideFormLoading(form) {
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) {
        submitBtn.disabled = false;
        const originalText = submitBtn.getAttribute('data-original-text') || 'Submit Here';
        submitBtn.innerHTML = `<span>${originalText}</span>`;
        submitBtn.style.opacity = '1';
        submitBtn.style.cursor = 'pointer';
    }
}

// Hero Form Submission
const heroForm = document.getElementById('frm-1');
if (heroForm) {
    // Store original button text
    const submitBtn = heroForm.querySelector('button[type="submit"]');
    if (submitBtn) {
        submitBtn.setAttribute('data-original-text', 'Submit Here');
    }
    
    heroForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(heroForm);
        const data = Object.fromEntries(formData);
        
        // Validate required fields
        if (!data.first_name || !data.last_name || !data.email || !data.contact) {
            showErrorPopup('Please fill in all required fields.');
            return;
        }
        
        // Validate email
        if (!isValidEmail(data.email)) {
            showErrorPopup('Please enter a valid email address.');
            return;
        }
        
        // Get country code
        const countryCodeInput = document.getElementById('heroCountryCodeValue');
        const countryCode = countryCodeInput ? countryCodeInput.value : '+44';
        
        // Validate phone
        if (!isValidPhone(data.contact)) {
            showErrorPopup('Please enter a valid phone number (7-15 digits).');
            return;
        }
        
        // Combine country code with phone number for storage
        data.full_phone = countryCode + data.contact;
        
        // Check if terms are agreed
        const termsCheckbox = document.getElementById('contactCheck');
        if (!termsCheckbox || !termsCheckbox.checked) {
            showErrorPopup('Please agree to the Terms and Conditions to continue.');
            return;
        }
        
        // Show loading state
        showFormLoading(heroForm);
        
        // Simulate form submission with delay
        setTimeout(() => {
            hideFormLoading(heroForm);
            showSuccessPopup('Thank you for your interest! We will contact you soon to explore our exclusive collection.');
            heroForm.reset();
            console.log('Form submitted:', data);
        }, 2000); // 2 second delay
    });
}

// Parallax Effect for Hero Images
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroImages = document.querySelectorAll('.hero-image');
    
    if (heroImages.length > 0 && scrolled < window.innerHeight) {
        heroImages.forEach((img, index) => {
            const speed = 0.5 + (index * 0.1);
            img.style.transform = `translateY(${scrolled * speed}px)`;
        });
    }
});

// Animate Numbers/Counters (if needed in future)
function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        element.textContent = Math.floor(progress * (end - start) + start);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Add hover effects to cards
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.feature-card, .benefit-item, .reason-card, .step-card, .artist-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
    });
});

// Lazy Loading for Images (if images are added)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Active Navigation Link Highlighting
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
    const linkHref = link.getAttribute('href');
    if (linkHref === currentPage || (currentPage === '' && linkHref === 'index.html')) {
        link.classList.add('active');
    } else {
        link.classList.remove('active');
    }
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// How It Works Carousel Auto-Scroll
function initHowItWorksCarousel() {
    const cards = document.querySelectorAll('.how-it-works-card');
    const indicators = document.querySelectorAll('.how-it-works-indicators .indicator');
    let currentIndex = 0;
    let autoScrollInterval;

    function showCard(index) {
        cards.forEach((card, i) => {
            card.classList.remove('active');
            if (i === index) {
                card.classList.add('active');
            }
        });

        indicators.forEach((indicator, i) => {
            indicator.classList.remove('active');
            if (i === index) {
                indicator.classList.add('active');
            }
        });
    }

    function nextCard() {
        currentIndex = (currentIndex + 1) % cards.length;
        showCard(currentIndex);
    }

    // Auto-scroll every 5 seconds
    function startAutoScroll() {
        autoScrollInterval = setInterval(nextCard, 5000);
    }

    function stopAutoScroll() {
        if (autoScrollInterval) {
            clearInterval(autoScrollInterval);
        }
    }

    // Initialize
    if (cards.length > 0) {
        showCard(0);
        startAutoScroll();

        // Pause on hover
        const carousel = document.querySelector('.how-it-works-carousel');
        if (carousel) {
            carousel.addEventListener('mouseenter', stopAutoScroll);
            carousel.addEventListener('mouseleave', startAutoScroll);
        }

        // Indicator click handlers
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                currentIndex = index;
                showCard(currentIndex);
                stopAutoScroll();
                startAutoScroll();
            });
        });
    }
}

// Initialize carousel when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHowItWorksCarousel);
} else {
    initHowItWorksCarousel();
}

// Smooth scroll to top for CTA buttons
function initScrollToTop() {
    const scrollToTopLinks = document.querySelectorAll('.scroll-to-top');
    
    scrollToTopLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    });
}

// Initialize scroll to top when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initScrollToTop);
} else {
    initScrollToTop();
}

// Console welcome message
console.log('%cWelcome to Art Vault Studio', 'color: #d4af37; font-size: 20px; font-weight: bold;');
console.log('%cWhere creativity and capital converge', 'color: #666; font-size: 14px;');

