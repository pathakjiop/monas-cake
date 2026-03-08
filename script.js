/**
 * Mona's Cakes - Production JavaScript
 * Optimized for performance, accessibility, and user experience
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    const loadingScreen = document.getElementById('loading');
    const progressText = document.getElementById('progress-text');
    const backToTopBtn = document.getElementById('back-to-top');
    const navbar = document.querySelector('.navbar');

    // Initialize components
    handlePreloader(loadingScreen, progressText);
    setupScrollEvents(navbar, backToTopBtn);
    setupMobileNavigation();
    setupBackToTop(backToTopBtn);
}

/**
 * Handle page preloader
 */
function handlePreloader(loadingScreen, progressText) {
    let progress = 0;
    const increment = 5;
    const interval = 20;

    const progressInterval = setInterval(() => {
        progress += increment;
        progressText.textContent = `${progress}%`;

        if (progress >= 100) {
            clearInterval(progressInterval);
            hidePreloader(loadingScreen);
        }
    }, interval);
}

/**
 * Hide preloader with animation
 */
function hidePreloader(loadingScreen) {
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
            window.scrollTo(0, 0);
            setupRevealObserver();
        }, 600);
    }, 300);
}

/**
 * Setup scroll event listeners with requestAnimationFrame optimization
 */
function setupScrollEvents(navbar, backToTopBtn) {
    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const scrollTop = window.scrollY;

                // Update navbar state
                if (scrollTop > 50) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }

                // Update back to top button state
                if (scrollTop > 600) {
                    backToTopBtn.classList.add('visible');
                } else {
                    backToTopBtn.classList.remove('visible');
                }

                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
}

/**
 * Setup scroll reveal animation using IntersectionObserver
 */
function setupRevealObserver() {
    const revealElements = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // Get all siblings and apply staggered animation
                const parent = entry.target.parentElement;
                const siblings = parent ? parent.querySelectorAll('.reveal') : [entry.target];
                
                siblings.forEach((el, index) => {
                    if (el === entry.target) {
                        setTimeout(() => {
                            el.classList.add('visible');
                        }, index * 80);
                    }
                });

                // Stop observing this element
                observer.unobserve(entry.target);
            }
        });
    }, { 
        threshold: 0.12,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
}

/**
 * Setup mobile navigation toggle
 */
function setupMobileNavigation() {
    const menuToggle = document.getElementById('menu-toggle');
    const mobileOverlay = document.getElementById('mobile-nav-overlay');

    if (!menuToggle || !mobileOverlay) return;

    menuToggle.addEventListener('click', () => {
        const isOpen = mobileOverlay.classList.toggle('open');
        menuToggle.classList.toggle('open', isOpen);
        menuToggle.setAttribute('aria-expanded', isOpen);
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close menu on link click
    const mobileLinks = mobileOverlay.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMobileNav();
        });
    });
}

/**
 * Close mobile navigation
 */
function closeMobileNav() {
    const overlay = document.getElementById('mobile-nav-overlay');
    const toggle = document.getElementById('menu-toggle');

    if (!overlay || !toggle) return;

    overlay.classList.remove('open');
    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
}

/**
 * Setup back to top button functionality
 */
function setupBackToTop(backToTopBtn) {
    if (!backToTopBtn) return;

    backToTopBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ 
            top: 0, 
            behavior: 'smooth' 
        });
    });
}

/**
 * Smooth scroll to anchor links
 */
document.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
        const href = e.target.getAttribute('href');
        if (href && href.startsWith('#') && href !== '#') {
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                e.preventDefault();
                closeMobileNav();
                
                // Use native smooth scroll if supported
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        }
    }
});

/**
 * Prefetch external resources for performance
 */
function setupPrefetch() {
    if ('prefetch' in document) {
        const links = [
            'https://www.instagram.com/monas_cake_/',
            'https://maps.google.com'
        ];
        
        links.forEach(url => {
            const link = document.createElement('link');
            link.rel = 'prefetch';
            link.href = url;
            document.head.appendChild(link);
        });
    }
}

/**
 * Initialize when DOM is ready
 */
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupPrefetch);
} else {
    setupPrefetch();
}

/**
 * Handle keyboard accessibility
 */
document.addEventListener('keydown', (e) => {
    // Escape key closes mobile menu
    if (e.key === 'Escape') {
        closeMobileNav();
    }
});

/**
 * Lazy load images if needed (future implementation)
 */
function setupLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    imageObserver.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// Initialize lazy loading when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupLazyLoading);
} else {
    setupLazyLoading();
}
