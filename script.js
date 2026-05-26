/* ========================================
   DENTAL WEBSITE - COMPREHENSIVE JAVASCRIPT
   ======================================== */

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Initialize AOS (Animate On Scroll)
document.addEventListener('DOMContentLoaded', () => {
    AOS.init({
        duration: 1000,
        once: false,
        offset: 100
    });
});

/* ========================================
   PAGE LOADER
   ======================================== */

window.addEventListener('load', () => {
    const loader = document.getElementById('page-loader');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 800);
    }
});

/* ========================================
   PARTICLES.JS INITIALIZATION
   ======================================== */

const initParticles = () => {
    if (document.getElementById('particles-js')) {
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 80,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: '#C8A96E'
                },
                shape: {
                    type: 'circle'
                },
                opacity: {
                    value: 0.5,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 0.5,
                        opacity_min: 0.1,
                        sync: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: {
                        enable: false,
                        speed: 0,
                        size_min: 0.1,
                        sync: false
                    }
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: '#C8A96E',
                    opacity: 0.2,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 1,
                    direction: 'none',
                    random: false,
                    straight: false,
                    out_mode: 'out',
                    bounce: false,
                    attract: {
                        enable: false,
                        rotateX: 600,
                        rotateY: 1200
                    }
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: {
                        enable: true,
                        mode: 'repulse'
                    },
                    onclick: {
                        enable: true,
                        mode: 'push'
                    },
                    resize: true
                },
                modes: {
                    grab: {
                        distance: 400,
                        line_linked: {
                            opacity: 1
                        }
                    },
                    bubble: {
                        distance: 400,
                        size: 40,
                        duration: 2,
                        opacity: 0.8,
                        speed: 3
                    },
                    repulse: {
                        distance: 200,
                        duration: 0.4
                    },
                    push: {
                        particles_nb: 4
                    },
                    remove: {
                        particles_nb: 2
                    }
                }
            },
            retina_detect: true
        });
    }
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initParticles);
} else {
    initParticles();
}

/* ========================================
   NAVIGATION BAR FUNCTIONALITY
   ======================================== */

const navbar = document.querySelector('.navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Sticky navbar on scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Hamburger menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when nav link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

/* ========================================
   COUNTER ANIMATION
   ======================================== */

const animateCounters = () => {
    const counters = document.querySelectorAll('.counter');
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                const duration = 2000; // 2 seconds
                const startTime = Date.now();
                const startValue = 0;

                counter.classList.add('animated');

                const animate = () => {
                    const currentTime = Date.now();
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    const currentValue = Math.floor(startValue + (target - startValue) * progress);

                    counter.innerText = currentValue.toLocaleString();

                    if (progress < 1) {
                        requestAnimationFrame(animate);
                    } else {
                        counter.innerText = target.toLocaleString();
                    }
                };

                animate();
                observer.unobserve(counter);
            }
        });
    }, observerOptions);

    counters.forEach(counter => {
        observer.observe(counter);
    });
};

document.addEventListener('DOMContentLoaded', animateCounters);

/* ========================================
   3D CARD TILT EFFECT
   ======================================== */

const initCardTilt = () => {
    const cards = document.querySelectorAll('.service-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 8;
            const rotateY = (centerX - x) / 8;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
        });
    });
};

document.addEventListener('DOMContentLoaded', initCardTilt);

/* ========================================
   HERO TEXT ANIMATION
   ======================================== */

const animateHeroText = () => {
    const heroTitle = document.querySelectorAll('.hero-title span');
    
    heroTitle.forEach((span, index) => {
        gsap.from(span, {
            y: 30,
            opacity: 0,
            duration: 0.8,
            delay: 0.2 + (index * 0.2),
            ease: 'power4.out'
        });
    });
};

// Delay animation after loader finishes
setTimeout(() => {
    animateHeroText();
}, 500);

/* ========================================
   GALLERY LIGHTBOX
   ======================================== */

const initGalleryLightbox = () => {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');
    let currentIndex = 0;

    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            currentIndex = index;
            openLightbox(index);
        });
    });

    const openLightbox = (index) => {
        const img = galleryItems[index].querySelector('img');
        lightboxImg.src = img.src;
        lightbox.classList.add('active');
    };

    const closeLightbox = () => {
        lightbox.classList.remove('active');
    };

    const showNextImage = () => {
        currentIndex = (currentIndex + 1) % galleryItems.length;
        openLightbox(currentIndex);
    };

    const showPrevImage = () => {
        currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
        openLightbox(currentIndex);
    };

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', showPrevImage);
    lightboxNext.addEventListener('click', showNextImage);

    // Close on outside click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (lightbox.classList.contains('active')) {
            if (e.key === 'ArrowRight') showNextImage();
            if (e.key === 'ArrowLeft') showPrevImage();
            if (e.key === 'Escape') closeLightbox();
        }
    });
};

document.addEventListener('DOMContentLoaded', initGalleryLightbox);

/* ========================================
   BEFORE/AFTER SLIDER
   ======================================== */

const initBeforeAfterSlider = () => {
    const slider = document.querySelector('.slider-handle');
    const imgWrapper = document.querySelector('.img-wrapper');
    const comparisonSlider = document.querySelector('.comparison-slider');

    if (!slider || !imgWrapper || !comparisonSlider) return;

    let isActive = false;

    const updateSlider = (e) => {
        if (!isActive && e.type !== 'input') return;

        const rect = comparisonSlider.getBoundingClientRect();
        let x;

        if (e.type.includes('touch')) {
            x = e.touches[0].clientX - rect.left;
        } else {
            x = e.clientX - rect.left;
        }

        // Constrain x to slider bounds
        x = Math.max(0, Math.min(x, rect.width));

        const percentage = (x / rect.width) * 100;
        imgWrapper.style.width = percentage + '%';
        slider.value = percentage;
    };

    slider.addEventListener('input', updateSlider);
    slider.addEventListener('mousedown', () => { isActive = true; });
    document.addEventListener('mouseup', () => { isActive = false; });

    // Touch events
    comparisonSlider.addEventListener('touchstart', () => { isActive = true; });
    document.addEventListener('touchend', () => { isActive = false; });
    comparisonSlider.addEventListener('touchmove', updateSlider);

    // Mouse move for dragging
    document.addEventListener('mousemove', (e) => {
        if (isActive) updateSlider(e);
    });
};

document.addEventListener('DOMContentLoaded', initBeforeAfterSlider);

/* ========================================
   SWIPER TESTIMONIALS
   ======================================== */

const initTestimonialsSwiper = () => {
    new Swiper('.testimonials-swiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        breakpoints: {
            768: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 2,
            }
        }
    });
};

document.addEventListener('DOMContentLoaded', initTestimonialsSwiper);

/* ========================================
   BACK TO TOP BUTTON
   ======================================== */

const initBackToTopButton = () => {
    const backToTopBtn = document.getElementById('back-to-top');

    if (!backToTopBtn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        gsap.to(window, {
            duration: 1,
            scrollTo: 0,
            ease: 'power2.inOut'
        });
    });
};

document.addEventListener('DOMContentLoaded', initBackToTopButton);

/* ========================================
   FORM SUBMISSION TO WHATSAPP
   ======================================== */

const initAppointmentForm = () => {
    const form = document.getElementById('appointment-form');

    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const email = document.getElementById('email').value;
        const service = document.getElementById('service').value;
        const date = document.getElementById('date').value;
        const message = document.getElementById('message').value;

        // Validate phone number
        if (!/^\d{10}$/.test(phone.replace(/\D/g, ''))) {
            alert('Please enter a valid 10-digit phone number');
            return;
        }

        // Create WhatsApp message
        const whatsappMessage = encodeURIComponent(
            `Hello! I would like to book an appointment.\n\n` +
            `Name: ${name}\n` +
            `Phone: ${phone}\n` +
            `Email: ${email}\n` +
            `Service: ${service}\n` +
            `Preferred Date: ${date}\n` +
            `Message: ${message || 'N/A'}\n\n` +
            `Please confirm the appointment time.`
        );

        // Redirect to WhatsApp
        const whatsappURL = `https://wa.me/918144459715?text=${whatsappMessage}`;
        window.open(whatsappURL, '_blank');

        // Reset form
        form.reset();
    });
};

document.addEventListener('DOMContentLoaded', initAppointmentForm);

/* ========================================
   SCROLL REVEAL ANIMATIONS (GSAP)
   ======================================== */

const initScrollAnimations = () => {
    // Animate section titles
    gsap.utils.toArray('.section-title').forEach(title => {
        gsap.from(title, {
            scrollTrigger: {
                trigger: title,
                start: 'top 80%',
                end: 'top 50%',
                scrub: false,
            },
            opacity: 0,
            y: 30,
            duration: 0.8,
        });
    });

    // Animate service cards with stagger
    const serviceCards = gsap.utils.toArray('.service-card');
    if (serviceCards.length > 0) {
        gsap.from(serviceCards, {
            scrollTrigger: {
                trigger: '.services-grid',
                start: 'top 80%',
            },
            opacity: 0,
            y: 30,
            duration: 0.6,
            stagger: 0.1,
        });
    }
};

document.addEventListener('DOMContentLoaded', initScrollAnimations);

/* ========================================
   UTILITY FUNCTIONS
   ======================================== */

// Smooth scroll for anchor links
document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;

    const href = link.getAttribute('href');
    const target = document.querySelector(href);

    if (target) {
        e.preventDefault();
        gsap.to(window, {
            duration: 0.8,
            scrollTo: target,
            ease: 'power2.inOut'
        });
    }
});

// Debounce function for resize events
const debounce = (func, delay) => {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
};

// Handle window resize for responsive behavior
window.addEventListener('resize', debounce(() => {
    const navMenu = document.getElementById('nav-menu');
    const hamburger = document.getElementById('hamburger');

    if (window.innerWidth > 768) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
}, 250));

/* ========================================
   ACCESSIBILITY IMPROVEMENTS
   ======================================== */

// Add focus visible styles
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// Announce page navigation to screen readers
const announceNavigation = (targetId) => {
    const element = document.getElementById(targetId);
    if (element) {
        const announcement = document.createElement('div');
        announcement.setAttribute('role', 'status');
        announcement.setAttribute('aria-live', 'polite');
        announcement.style.position = 'absolute';
        announcement.style.left = '-9999px';
        announcement.textContent = `Navigated to ${targetId} section`;
        document.body.appendChild(announcement);

        setTimeout(() => {
            announcement.remove();
        }, 1000);
    }
};

/* ========================================
   PERFORMANCE OPTIMIZATION
   ======================================== */

// Lazy load images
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

/* ========================================
   PAGE VISIBILITY & PERFORMANCE
   ======================================== */

// Pause animations when page is not visible
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        gsap.globalTimeline.pause();
    } else {
        gsap.globalTimeline.resume();
    }
});

// Error handling for external scripts
window.addEventListener('error', (e) => {
    console.error('Script Error:', e.error);
});

// Performance monitoring
const logPerformanceMetrics = () => {
    if (window.performance && window.performance.timing) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`Page Load Time: ${pageLoadTime}ms`);
    }
};

window.addEventListener('load', logPerformanceMetrics);

/* ========================================
   INITIALIZATION
   ======================================== */

// Ensure all initializations run
document.addEventListener('DOMContentLoaded', () => {
    console.log('SmileCare Dental Clinic Website Loaded Successfully');
    
    // Initialize all components
    initCardTilt();
    initGalleryLightbox();
    initBeforeAfterSlider();
    initTestimonialsSwiper();
    initBackToTopButton();
    initAppointmentForm();
    initScrollAnimations();
});

// Graceful handling of missing dependencies
if (typeof gsap === 'undefined') {
    console.warn('GSAP library not loaded. Some animations may not work.');
}

if (typeof AOS === 'undefined') {
    console.warn('AOS library not loaded. Scroll animations may not work.');
}

if (typeof Swiper === 'undefined') {
    console.warn('Swiper library not loaded. Testimonials slider may not work.');
}
