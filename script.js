document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    document.querySelectorAll('.nav-links a, .btn').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - document.querySelector('.navbar').offsetHeight,
                    behavior: 'smooth'
                });
            }

            // Close hamburger menu if open after clicking a link
            const navLinks = document.querySelector('.nav-links');
            const hamburger = document.querySelector('.hamburger-menu');
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    });

    // Mobile hamburger menu functionality
    const hamburger = document.querySelector('.hamburger-menu');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Slideshow functionality for Signature Dishes
    let slideIndex = 1;
    showSlides(slideIndex);

    // Next/previous controls
    window.plusSlides = function(n) {
        showSlides(slideIndex += n);
    }

    // Thumbnail image controls
    window.currentSlide = function(n) {
        showSlides(slideIndex = n);
    }

    function showSlides(n) {
        let i;
        let slides = document.getElementsByClassName("dish-grid");
        let dots = document.getElementsByClassName("dot");
        if (n > slides.length) {slideIndex = 1}
        if (n < 1) {slideIndex = slides.length}
        for (i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
        }
        for (i = 0; i < dots.length; i++) {
            dots[i].className = dots[i].className.replace(" active", "");
        }
        slides[slideIndex-1].style.display = "grid"; // Changed to grid for dish-grid
        dots[slideIndex-1].className += " active";
    }

    // Back to Top button functionality
    const backToTopBtn = document.getElementById('backToTopBtn');

    window.onscroll = function() {
        if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
            backToTopBtn.style.display = "block";
        } else {
            backToTopBtn.style.display = "none";
        }
    };

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Detailed Menu Overlay functionality
    const detailedMenuOverlay = document.getElementById('detailedMenuOverlay');
    const closeMenuBtn = document.querySelector('.menu-overlay .close-btn');
    // Correctly target the 'Explore Our Menu' button by its class and the 'Menu' link in the nav
    const openDetailedMenuBtns = document.querySelectorAll('.hero-section .btn-primary, .navbar .nav-links a[href="#"][class*="menu"]'); 
    const menuCategoryBtns = document.querySelectorAll('.menu-category-btn');
    const menuCategories = document.querySelectorAll('.menu-category');

    function openDetailedMenu() {
        detailedMenuOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scrolling of background
    }

    function closeDetailedMenu() {
        detailedMenuOverlay.classList.remove('active');
        document.body.style.overflow = ''; // Re-enable scrolling
    }

    openDetailedMenuBtns.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            openDetailedMenu();
            showMenuCategory('meals'); // Default to meals category
        });
    });

    closeMenuBtn.addEventListener('click', closeDetailedMenu);

    // Close menu if clicked outside content (optional, but good for UX)
    detailedMenuOverlay.addEventListener('click', (e) => {
        if (e.target === detailedMenuOverlay) {
            closeDetailedMenu();
        }
    });

    // Category filtering within detailed menu
    menuCategoryBtns.forEach(button => {
        button.addEventListener('click', function() {
            menuCategoryBtns.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            showMenuCategory(this.dataset.category);
        });
    });

    function showMenuCategory(category) {
        menuCategories.forEach(cat => {
            if (cat.id.startsWith(category)) {
                cat.classList.add('active');
            } else {
                cat.classList.remove('active');
            }
        });
    }
});
