/**
 * Tour & Travel Management System - JavaScript
 * Made by Simran - BCA Student
 */

// ========== Mobile Menu Toggle ==========
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            
            // Animate hamburger icon
            const spans = menuToggle.querySelectorAll('span');
            if (navLinks.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        // Close menu when clicking on a link
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
                const spans = menuToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }

    // ========== Active Navigation Link ==========
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinksAll = document.querySelectorAll('.nav-links a');
    
    navLinksAll.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        }
    });

    // ========== Testimonials Slider ==========
    initTestimonialSlider();

    // ========== Form Validation ==========
    initFormValidation();

    // ========== Smooth Scroll ==========
    initSmoothScroll();

    // ========== Scroll Animations ==========
    initScrollAnimations();
});

// ========== Testimonials Slider Function ==========
function initTestimonialSlider() {
    const track = document.querySelector('.testimonial-track');
    const items = document.querySelectorAll('.testimonial-item');
    const navButtons = document.querySelectorAll('.testimonial-nav button');
    
    if (!track || items.length === 0) return;

    let currentIndex = 0;
    const totalItems = items.length;

    // Set initial position
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    // Auto-slide functionality
    function nextSlide() {
        currentIndex = (currentIndex + 1) % totalItems;
        updateSlider();
    }

    function updateSlider() {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        
        // Update nav buttons
        navButtons.forEach((btn, index) => {
            btn.classList.toggle('active', index === currentIndex);
        });
    }

    // Nav button clicks
    navButtons.forEach((btn, index) => {
        btn.addEventListener('click', function() {
            currentIndex = index;
            updateSlider();
        });
    });

    // Auto-slide every 5 seconds
    if (items.length > 1) {
        setInterval(nextSlide, 5000);
    }
}

// ========== Form Validation Function ==========
function initFormValidation() {
    const contactForm = document.querySelector('.contact-form form');
    if (!contactForm) return;

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const name = formData.get('name') || contactForm.querySelector('[name="name"]')?.value;
        const email = formData.get('email') || contactForm.querySelector('[name="email"]')?.value;
        const phone = formData.get('phone') || contactForm.querySelector('[name="phone"]')?.value;
        const message = formData.get('message') || contactForm.querySelector('[name="message"]')?.value;

        let isValid = true;

        // Validate name
        if (!validateName(name)) {
            showError(contactForm.querySelector('[name="name"]'), 'Name must be at least 3 characters');
            isValid = false;
        } else {
            showSuccess(contactForm.querySelector('[name="name"]'));
        }

        // Validate email
        if (!validateEmail(email)) {
            showError(contactForm.querySelector('[name="email"]'), 'Please enter a valid email address');
            isValid = false;
        } else {
            showSuccess(contactForm.querySelector('[name="email"]'));
        }

        // Validate phone
        if (!validatePhone(phone)) {
            showError(contactForm.querySelector('[name="phone"]'), 'Please enter a valid phone number');
            isValid = false;
        } else {
            showSuccess(contactForm.querySelector('[name="phone"]'));
        }

        // Validate message
        if (!validateMessage(message)) {
            showError(contactForm.querySelector('[name="message"]'), 'Message must be at least 10 characters');
            isValid = false;
        } else {
            showSuccess(contactForm.querySelector('[name="message"]'));
        }

        if (isValid) {
            // Show success message
            showFormSuccess(contactForm);
            contactForm.reset();
            // Remove success/error classes after reset
            setTimeout(() => {
                const formGroups = contactForm.querySelectorAll('.form-group');
                formGroups.forEach(group => {
                    group.classList.remove('error', 'success');
                });
            }, 100);
        }
    });

    // Real-time validation
    const inputs = contactForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(input);
        });

        input.addEventListener('input', function() {
            if (this.parentElement.classList.contains('error')) {
                validateField(this);
            }
        });
    });
}

// ========== Validation Helper Functions ==========
function validateName(name) {
    return name && name.trim().length >= 3;
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return email && emailRegex.test(email);
}

function validatePhone(phone) {
    const phoneRegex = /^[0-9]{10}$/;
    return phone && phoneRegex.test(phone.replace(/\D/g, ''));
}

function validateMessage(message) {
    return message && message.trim().length >= 10;
}

function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;

    let isValid = false;
    let errorMessage = '';

    switch(fieldName) {
        case 'name':
            isValid = validateName(value);
            errorMessage = 'Name must be at least 3 characters';
            break;
        case 'email':
            isValid = validateEmail(value);
            errorMessage = 'Please enter a valid email address';
            break;
        case 'phone':
            isValid = validatePhone(value);
            errorMessage = 'Please enter a valid phone number';
            break;
        case 'message':
            isValid = validateMessage(value);
            errorMessage = 'Message must be at least 10 characters';
            break;
    }

    if (isValid) {
        showSuccess(field);
    } else {
        showError(field, errorMessage);
    }
}

function showError(field, message) {
    const formGroup = field.closest('.form-group');
    if (!formGroup) return;

    formGroup.classList.add('error');
    formGroup.classList.remove('success');
    
    let errorElement = formGroup.querySelector('.error');
    if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.className = 'error';
        formGroup.appendChild(errorElement);
    }
    errorElement.textContent = message;
}

function showSuccess(field) {
    const formGroup = field.closest('.form-group');
    if (!formGroup) return;

    formGroup.classList.remove('error');
    formGroup.classList.add('success');
    
    const errorElement = formGroup.querySelector('.error');
    if (errorElement) {
        errorElement.style.display = 'none';
    }
}

function showFormSuccess(form) {
    // Create success message
    const successMsg = document.createElement('div');
    successMsg.style.cssText = `
        background: #10b981;
        color: white;
        padding: 1rem;
        border-radius: 8px;
        margin-bottom: 1rem;
        text-align: center;
        font-weight: 500;
        animation: fadeInUp 0.5s ease;
    `;
    successMsg.textContent = '✓ Thank you! Your message has been sent successfully.';

    // Remove existing success message if any
    const existingMsg = form.querySelector('.form-success');
    if (existingMsg) {
        existingMsg.remove();
    }

    successMsg.className = 'form-success';
    form.insertBefore(successMsg, form.firstChild);

    // Remove success message after 5 seconds
    setTimeout(() => {
        successMsg.style.opacity = '0';
        successMsg.style.transition = 'opacity 0.5s ease';
        setTimeout(() => successMsg.remove(), 500);
    }, 5000);
}

// ========== Smooth Scroll Function ==========
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ========== Scroll Animations ==========
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all cards and sections
    document.querySelectorAll('.destination-card, .feature-card, .package-card, .testimonial-item').forEach(el => {
        observer.observe(el);
    });
}

// ========== Book Now Button Handler ==========
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('book-now') || e.target.closest('.book-now')) {
        e.preventDefault();
        const button = e.target.classList.contains('book-now') ? e.target : e.target.closest('.book-now');
        const packageName = button.closest('.destination-card, .package-card')?.querySelector('h3')?.textContent || 'Package';
        
        // Show booking alert
        alert(`Thank you for your interest!\n\nYou selected: ${packageName}\n\nSince this is a frontend-only project, booking functionality would be handled by a backend in a real application.`);
        
        // Optionally redirect to contact page
        // window.location.href = 'contact.html';
    }
});

