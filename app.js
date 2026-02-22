// ========================================
// BUILT PARTNER NETWORK — APP JS
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initScrollEffects();
    initCounterAnimation();
    initFormStepper();
    initScrollAnimations();
});

// === Page Navigation (SPA) ===
function initNavigation() {
    document.querySelectorAll('[data-page]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.dataset.page;
            navigateTo(target);
        });
    });
}

function navigateTo(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    // Show target page
    const targetPage = document.getElementById(`page-${pageId}`);
    if (targetPage) {
        targetPage.classList.add('active');

        // Smooth fade
        targetPage.style.opacity = '0';
        requestAnimationFrame(() => {
            targetPage.style.transition = 'opacity 0.4s ease';
            targetPage.style.opacity = '1';
        });
    }

    // Update nav active state
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === pageId) {
            link.classList.add('active');
        }
    });

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Re-trigger animations on new page
    setTimeout(() => {
        initScrollAnimations();
        if (pageId === 'home') {
            initCounterAnimation();
        }
    }, 100);
}

// === Scroll Effects ===
function initScrollEffects() {
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    const toggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');

    if (toggle) {
        toggle.addEventListener('click', () => {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '72px';
            navLinks.style.left = '0';
            navLinks.style.right = '0';
            navLinks.style.background = 'rgba(13, 11, 20, 0.98)';
            navLinks.style.flexDirection = 'column';
            navLinks.style.padding = '16px';
            navLinks.style.borderBottom = '1px solid rgba(255,255,255,0.08)';
        });
    }
}

// === Counter Animation ===
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number[data-count]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.count);
                animateCounter(el, target);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(el, target) {
    const duration = 2000;
    const start = performance.now();
    const isPercentage = el.closest('.stat')?.querySelector('.stat-label')?.textContent.includes('%');

    function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);

        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);

        if (target >= 1000) {
            el.textContent = current.toLocaleString() + '+';
        } else if (isPercentage) {
            el.textContent = current + '%';
        } else {
            el.textContent = current + '+';
        }

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

// === Form Stepper ===
let currentStep = 1;

function initFormStepper() {
    const form = document.getElementById('applicationForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            showSuccess();
        });
    }
}

function nextStep() {
    const steps = document.querySelectorAll('.form-step');
    const progressSteps = document.querySelectorAll('.progress-step');

    if (currentStep < steps.length) {
        // Mark current step as completed
        progressSteps[currentStep - 1].classList.remove('active');
        progressSteps[currentStep - 1].classList.add('completed');

        // Move to next step
        steps[currentStep - 1].classList.remove('active');
        currentStep++;
        steps[currentStep - 1].classList.add('active');
        progressSteps[currentStep - 1].classList.add('active');
    }
}

function prevStep() {
    const steps = document.querySelectorAll('.form-step');
    const progressSteps = document.querySelectorAll('.progress-step');

    if (currentStep > 1) {
        progressSteps[currentStep - 1].classList.remove('active');

        steps[currentStep - 1].classList.remove('active');
        currentStep--;
        steps[currentStep - 1].classList.add('active');

        progressSteps[currentStep - 1].classList.remove('completed');
        progressSteps[currentStep - 1].classList.add('active');
    }
}

function showSuccess() {
    document.getElementById('applicationForm').style.display = 'none';
    document.querySelector('.form-progress').style.display = 'none';
    document.getElementById('formSuccess').style.display = 'block';
}

function showDashboard() {
    navigateTo('dashboard');
}

// === Scroll Animations ===
function initScrollAnimations() {
    // Add animation classes to elements
    const animateSelectors = [
        '.value-card',
        '.timeline-item',
        '.testimonial-card',
        '.metric-card',
        '.criteria-card',
        '.toolkit-card',
        '.pricing-card',
        '.story-card',
        '.comparison-card'
    ];

    animateSelectors.forEach(selector => {
        document.querySelectorAll(selector).forEach((el, index) => {
            if (!el.classList.contains('animate-on-scroll')) {
                el.classList.add('animate-on-scroll');
                el.style.transitionDelay = `${index * 0.08}s`;
            }
        });
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });
}
