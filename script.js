document.addEventListener('DOMContentLoaded', () => {
    // 1. Header scroll effect (blur & un-transparent)
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Scroll Reveal Animations using Intersection Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Optional: Stop observing once faded in to keep it visible
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Initial fade in for hero elements (handled by CSS animations mostly)
    // but we can ensure they trigger nicely
    const heroElements = document.querySelectorAll('.js-fade-in');
    heroElements.forEach(el => {
        // Trigger reflow to restart animation if needed, or simply let CSS handle it
        el.style.opacity = '1'; 
    });

    // Elements that fade in on scroll
    const scrollElements = document.querySelectorAll('.js-scroll-fade');
    scrollElements.forEach(el => {
        observer.observe(el);
    });
});
