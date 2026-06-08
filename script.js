// Created: 2026-06-07 16:45:37
// ========== NAVBAR SCROLL EFFECT ==========
const navbar = document.getElementById('navbar');
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ========== MOBILE MENU TOGGLE ==========
menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Close mobile menu when a link is clicked
document.querySelectorAll('#mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

// ========== SMOOTH SCROLL FOR NAVIGATION ==========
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

// ========== INTERSECTION OBSERVER FOR FADE-IN ANIMATIONS ==========
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeIn 0.8s ease-out forwards';
            if (entry.target.classList.contains('fade-in-up')) {
                entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
            }
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all fade-in elements
document.querySelectorAll('.fade-in, .fade-in-up').forEach(element => {
    observer.observe(element);
});

// ========== ACTIVE NAVIGATION LINK ==========
const updateActiveLink = () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('#navbar a[href^="#"]');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
};

updateActiveLink();

// ========== ANIMATION DELAYS FOR HERO SECTION ==========
window.addEventListener('load', () => {
    const fadeInElements = document.querySelectorAll('.fade-in-up');
    fadeInElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.animation = `fadeInUp 0.8s ease-out ${index * 0.2}s forwards`;
    });
});

// ========== SCROLL INDICATOR FADE OUT ==========
const scrollIndicator = document.querySelector('.absolute.bottom-10');
if (scrollIndicator) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            scrollIndicator.style.opacity = '0';
            scrollIndicator.style.pointerEvents = 'none';
        } else {
            scrollIndicator.style.opacity = '1';
            scrollIndicator.style.pointerEvents = 'auto';
        }
    });
}

// ========== EMAIL LINK ENHANCEMENT ==========
const emailLink = document.querySelector('a[href^="mailto:"]');
if (emailLink) {
    emailLink.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
    });
    emailLink.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
}

// ========== PARALLAX EFFECT FOR BLOB ANIMATIONS ==========
const blobs = document.querySelectorAll('.animate-blob');
document.addEventListener('mousemove', (e) => {
    const moveX = (e.clientX / window.innerWidth) * 20;
    const moveY = (e.clientY / window.innerHeight) * 20;

    blobs.forEach((blob, index) => {
        const offset = (index + 1) * 10;
        blob.style.transform = `translate(${moveX * offset}px, ${moveY * offset}px)`;
    });
});

// ========== PROJECT CARD INTERACTION ==========
const projectButtons = document.querySelectorAll('.bg-slate-700 button');
projectButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        // Add visual feedback
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 100);

        // You can add functionality here like opening a modal or redirecting
        console.log('Project button clicked');
    });
});

// ========== PREVENT LAYOUT SHIFT ON SCROLL ==========
document.documentElement.style.scrollPaddingTop = '80px';

// ========== INITIALIZE PAGE ==========
document.addEventListener('DOMContentLoaded', () => {
    console.log('Profile website loaded successfully!');
});
