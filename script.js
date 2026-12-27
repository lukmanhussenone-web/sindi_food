document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Hamburger Menu + Background Blur Toggle
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navMenu = document.getElementById('navMenu');
    const navOverlay = document.getElementById('navOverlay');

    function closeMobileMenu() {
        if (navMenu) navMenu.classList.remove('active');
        if (hamburgerBtn) hamburgerBtn.classList.remove('active');
        if (navOverlay) navOverlay.classList.remove('active');
    }

    if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburgerBtn.classList.toggle('active');
            if (navOverlay) navOverlay.classList.toggle('active');
        });

        // Close mobile menu when clicking on the blurred backdrop
        if (navOverlay) {
            navOverlay.addEventListener('click', closeMobileMenu);
        }

        // Close mobile menu when clicking any link
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });
    }

    // 2. Hero Dish Auto-Play Carousel
    const slides = document.querySelectorAll('.hero-carousel .slide');
    const dots = document.querySelectorAll('#heroDots .dot');
    const nextBtn = document.getElementById('nextSlide');
    const prevBtn = document.getElementById('prevSlide');
    let currentSlide = 0;

    function showSlide(index) {
        if (!slides.length) return;
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
            if (dots[i]) {
                dots[i].classList.toggle('active', i === index);
            }
        });
        currentSlide = index;
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            showSlide((currentSlide + 1) % slides.length);
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            showSlide((currentSlide - 1 + slides.length) % slides.length);
        });
    }

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            showSlide(Number(dot.dataset.index));
        });
    });

    if (slides.length > 1) {
        setInterval(() => {
            showSlide((currentSlide + 1) % slides.length);
        }, 4000);
    }

    // 3. Mobile Review Swipe Carousel Dots Update
    const reviewsCarousel = document.getElementById('reviewsCarousel');
    const rDots = document.querySelectorAll('#reviewDots .r-dot');

    if (reviewsCarousel && rDots.length) {
        reviewsCarousel.addEventListener('scroll', () => {
            const firstCard = reviewsCarousel.querySelector('.review-card');
            if (!firstCard) return;
            const cardWidth = firstCard.offsetWidth + 16;
            const activeIndex = Math.round(reviewsCarousel.scrollLeft / cardWidth);

            rDots.forEach((dot, i) => {
                dot.classList.toggle('active', i === activeIndex);
            });
        });
    }
});
