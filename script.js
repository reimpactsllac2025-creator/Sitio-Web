// Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animate hamburger icon
    const spans = menuToggle.querySelectorAll('span');
    spans[0].style.transform = navMenu.classList.contains('active') ? 'rotate(45deg) translate(5px, 5px)' : 'none';
    spans[1].style.opacity = navMenu.classList.contains('active') ? '0' : '1';
    spans[2].style.transform = navMenu.classList.contains('active') ? 'rotate(-45deg) translate(7px, -6px)' : 'none';
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = menuToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80;
            const targetPosition = target.offsetTop - offset;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Form submission handler
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        
        // Here you would typically send the data to a server
        // For now, we'll just show a success message
        alert('¡Gracias por tu mensaje! Nos pondremos en contacto contigo pronto.');
        
        // Reset form
        contactForm.reset();
    });
}

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and sections
document.querySelectorAll('.card, .approach-item, .tool-card, .stat').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Timeline scroll animations
const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 150);
        }
    });
}, {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
});

document.querySelectorAll('.timeline-item-modern').forEach(item => {
    timelineObserver.observe(item);
});

// Gallery scroll animations
const galleryObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
            }, index * 100);
        }
    });
}, {
    threshold: 0.1
});

document.querySelectorAll('.gallery-item-modern').forEach(item => {
    galleryObserver.observe(item);
});

// Multi-step form functionality
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    let currentStep = 1;
    const totalSteps = 3;
    
    const formSteps = document.querySelectorAll('.form-step');
    const progressSteps = document.querySelectorAll('.progress-step');
    const nextButtons = document.querySelectorAll('.btn-next');
    const prevButtons = document.querySelectorAll('.btn-prev');
    const formSuccess = document.querySelector('.form-success');
    
    console.log('Form initialized:', {
        formSteps: formSteps.length,
        progressSteps: progressSteps.length,
        nextButtons: nextButtons.length,
        prevButtons: prevButtons.length
    });
    
    // Initialize form - ensure first step is visible
    setTimeout(() => {
        updateForm();
    }, 100);
    
    // Next button functionality
    nextButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            if (validateStep(currentStep)) {
                currentStep++;
                updateForm();
                scrollToTop();
            }
        });
    });
    
    // Previous button functionality
    prevButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            currentStep--;
            updateForm();
            scrollToTop();
        });
    });
    
    // Form submission
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        if (validateStep(currentStep)) {
            // Get form data
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            
            console.log('Form submitted:', data);
            
            // Show success message
            contactForm.style.display = 'none';
            document.querySelector('.form-progress').style.display = 'none';
            formSuccess.style.display = 'block';
            
            scrollToTop();
            
            // Here you would send data to your server
            // Example: fetch('/api/contact', { method: 'POST', body: JSON.stringify(data) })
        }
    });
    
    // Reset button
    const resetBtn = document.querySelector('.btn-reset');
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            currentStep = 1;
            contactForm.reset();
            contactForm.style.display = 'block';
            document.querySelector('.form-progress').style.display = 'flex';
            formSuccess.style.display = 'none';
            updateForm();
            scrollToTop();
        });
    }
    
    function updateForm() {
        // Update form steps
        formSteps.forEach((step, index) => {
            if (index + 1 === currentStep) {
                step.classList.add('active');
            } else {
                step.classList.remove('active');
            }
        });
        
        // Update progress steps
        progressSteps.forEach((step, index) => {
            if (index + 1 <= currentStep) {
                step.classList.add('active');
            } else {
                step.classList.remove('active');
            }
        });
        
        // Update progress bar
        const formProgress = document.querySelector('.form-progress');
        if (formProgress) {
            formProgress.setAttribute('data-current-step', currentStep);
        }
    }
    
    function validateStep(step) {
        const currentFormStep = document.querySelector(`.form-step[data-step="${step}"]`);
        if (!currentFormStep) return false;
        
        const inputs = currentFormStep.querySelectorAll('input[required], textarea[required], select[required]');
        
        let isValid = true;
        let firstInvalidInput = null;
        
        inputs.forEach(input => {
            if (input.type === 'radio') {
                const radioGroup = currentFormStep.querySelectorAll(`input[name="${input.name}"]`);
                const isChecked = Array.from(radioGroup).some(radio => radio.checked);
                if (!isChecked) {
                    isValid = false;
                    if (!firstInvalidInput) firstInvalidInput = input;
                }
            } else if (!input.value.trim()) {
                isValid = false;
                input.classList.add('error');
                if (!firstInvalidInput) firstInvalidInput = input;
                setTimeout(() => {
                    input.classList.remove('error');
                }, 2000);
            }
        });
        
        if (!isValid && firstInvalidInput) {
            firstInvalidInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        
        return isValid;
    }
    
    function scrollToTop() {
        const formContainer = document.querySelector('.contact-form-interactive');
        if (formContainer) {
            formContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }
}

// FAQ Accordion functionality
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const item = question.parentElement;
        const isActive = item.classList.contains('active');
        
        // Close all other items
        document.querySelectorAll('.faq-accordion-item').forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
            }
        });
        
        // Toggle current item
        if (isActive) {
            item.classList.remove('active');
        } else {
            item.classList.add('active');
        }
    });
});

// Smooth scroll to form when clicking FAQ CTA
document.querySelectorAll('a[href="#contactForm"]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const form = document.getElementById('contactForm');
        if (form) {
            const offset = 100;
            const targetPosition = form.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Enhanced form validation with real-time feedback
if (contactForm) {
    const inputs = contactForm.querySelectorAll('input, textarea, select');
    
    inputs.forEach(input => {
        // Real-time validation on blur
        input.addEventListener('blur', () => {
            validateInput(input);
        });
        
        // Remove error on focus
        input.addEventListener('focus', () => {
            input.classList.remove('error');
        });
    });
    
    function validateInput(input) {
        if (input.hasAttribute('required') && !input.value.trim()) {
            input.classList.add('error');
            input.classList.remove('success');
            return false;
        }
        
        // Email validation
        if (input.type === 'email' && input.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(input.value)) {
                input.classList.add('error');
                input.classList.remove('success');
                return false;
            }
        }
        
        // Phone validation (optional but if filled)
        if (input.type === 'tel' && input.value) {
            const phoneRegex = /^[\d\s\+\-\(\)]+$/;
            if (!phoneRegex.test(input.value)) {
                input.classList.add('error');
                input.classList.remove('success');
                return false;
            }
        }
        
        if (input.value.trim()) {
            input.classList.remove('error');
            input.classList.add('success');
        }
        
        return true;
    }
    
    // Enhanced submit with loading state
    const originalSubmitHandler = contactForm.onsubmit;
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        if (validateStep(currentStep)) {
            const submitBtn = contactForm.querySelector('.btn-submit');
            submitBtn.classList.add('loading');
            
            // Simulate API call
            setTimeout(() => {
                submitBtn.classList.remove('loading');
                
                // Get form data
                const formData = new FormData(contactForm);
                const data = Object.fromEntries(formData);
                
                console.log('Form submitted:', data);
                
                // Show success message
                contactForm.style.display = 'none';
                document.querySelector('.form-progress').style.display = 'none';
                formSuccess.style.display = 'block';
                
                // Scroll to success message
                formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 1500);
        }
    });
}

// Add animation to cards on scroll
const infoCards = document.querySelectorAll('.info-card-modern');
const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 150);
        }
    });
}, {
    threshold: 0.1
});

infoCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    cardObserver.observe(card);
});

// Animate FAQ items on scroll
const faqItems = document.querySelectorAll('.faq-accordion-item');
const faqObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
        }
    });
}, {
    threshold: 0.1
});

faqItems.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(20px)';
    item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    faqObserver.observe(item);
});

// Progress bar is now handled inside updateForm function

// Character counter for textareas
const textareas = document.querySelectorAll('textarea[name="motivacion"], textarea[name="propuesta"]');
textareas.forEach(textarea => {
    const maxLength = 500;
    
    // Create counter element
    const counter = document.createElement('div');
    counter.className = 'char-counter';
    textarea.parentElement.appendChild(counter);
    
    function updateCounter() {
        const length = textarea.value.length;
        counter.textContent = `${length}/${maxLength} caracteres`;
        
        if (length > maxLength * 0.9) {
            counter.classList.add('warning');
        } else {
            counter.classList.remove('warning');
        }
        
        if (length > maxLength) {
            counter.classList.add('error');
            textarea.value = textarea.value.substring(0, maxLength);
        } else {
            counter.classList.remove('error');
        }
    }
    
    textarea.addEventListener('input', updateCounter);
    updateCounter();
});

// Add keyboard navigation for FAQ
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close all FAQ items
        document.querySelectorAll('.faq-accordion-item.active').forEach(item => {
            item.classList.remove('active');
        });
    }
});

// Auto-save form data to localStorage
if (contactForm) {
    const formInputs = contactForm.querySelectorAll('input, textarea, select');
    
    // Load saved data
    formInputs.forEach(input => {
        const savedValue = localStorage.getItem(`form_${input.name}`);
        if (savedValue && input.type !== 'radio') {
            input.value = savedValue;
        } else if (savedValue && input.type === 'radio' && input.value === savedValue) {
            input.checked = true;
        }
    });
    
    // Save data on change
    formInputs.forEach(input => {
        input.addEventListener('change', () => {
            if (input.type === 'radio') {
                localStorage.setItem(`form_${input.name}`, input.value);
            } else {
                localStorage.setItem(`form_${input.name}`, input.value);
            }
        });
    });
    
    // Clear saved data on successful submit
    contactForm.addEventListener('submit', () => {
        setTimeout(() => {
            formInputs.forEach(input => {
                localStorage.removeItem(`form_${input.name}`);
            });
        }, 2000);
    });
}

console.log('✅ Contacto page fully loaded and interactive!');

// Horizontal Timeline Navigation
const timelineContainer = document.querySelector('.timeline-horizontal-container');
const timelineNavPrev = document.querySelector('.timeline-nav-prev');
const timelineNavNext = document.querySelector('.timeline-nav-next');

if (timelineContainer && timelineNavPrev && timelineNavNext) {
    const scrollAmount = 400;
    
    timelineNavPrev.addEventListener('click', () => {
        timelineContainer.scrollBy({
            left: -scrollAmount,
            behavior: 'smooth'
        });
    });
    
    timelineNavNext.addEventListener('click', () => {
        timelineContainer.scrollBy({
            left: scrollAmount,
            behavior: 'smooth'
        });
    });
    
    // Hide/show navigation buttons based on scroll position
    function updateNavButtons() {
        const scrollLeft = timelineContainer.scrollLeft;
        const maxScroll = timelineContainer.scrollWidth - timelineContainer.clientWidth;
        
        timelineNavPrev.style.opacity = scrollLeft > 0 ? '1' : '0.3';
        timelineNavPrev.style.pointerEvents = scrollLeft > 0 ? 'auto' : 'none';
        
        timelineNavNext.style.opacity = scrollLeft < maxScroll - 10 ? '1' : '0.3';
        timelineNavNext.style.pointerEvents = scrollLeft < maxScroll - 10 ? 'auto' : 'none';
    }
    
    timelineContainer.addEventListener('scroll', updateNavButtons);
    updateNavButtons();
}

// Animate timeline items on scroll
const timelineItemsH = document.querySelectorAll('.timeline-item-h');
if (timelineItemsH.length > 0) {
    const timelineObserverH = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.2,
        root: timelineContainer
    });
    
    timelineItemsH.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        timelineObserverH.observe(item);
    });
}

console.log('✅ Trayectoria page loaded!');

// Animated Counter for Impact Numbers
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };
    
    updateCounter();
}

// Animate Progress Bars
function animateProgressBar(bar) {
    const progress = bar.getAttribute('data-progress');
    setTimeout(() => {
        bar.style.width = progress + '%';
    }, 300);
}

// Intersection Observer for Impact Section
const impactObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Animate numbers
            const numbers = entry.target.querySelectorAll('.impact-number-animated, .stat-number-premium');
            numbers.forEach(num => {
                if (!num.classList.contains('animated')) {
                    num.classList.add('animated');
                    animateCounter(num);
                }
            });
            
            // Animate progress bars
            const progressBars = entry.target.querySelectorAll('.progress-bar');
            progressBars.forEach(bar => {
                if (!bar.classList.contains('animated')) {
                    bar.classList.add('animated');
                    animateProgressBar(bar);
                }
            });
            
            // Animate cards with delay
            const cards = entry.target.querySelectorAll('.impact-stat-card');
            cards.forEach((card, index) => {
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, index * 150);
            });
        }
    });
}, {
    threshold: 0.2
});

// Observe impact sections
const impactSections = document.querySelectorAll('.section-impact-animated, .hero-visual-premium');
impactSections.forEach(section => {
    impactObserver.observe(section);
});

// Smooth scroll for hero scroll indicator
const scrollIndicator = document.querySelector('.hero-scroll-indicator');
if (scrollIndicator) {
    scrollIndicator.addEventListener('click', () => {
        const nextSection = document.querySelector('.section-compact');
        if (nextSection) {
            nextSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

console.log('✅ Index page animations loaded!');
