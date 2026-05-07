/* ===== MOBILE MENU FUNCTIONALITY ===== */
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle mobile menu
hamburger?.addEventListener('click', () => {
    navMenu?.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu?.classList.remove('active');
        hamburger?.classList.remove('active');
    });
});

// Active nav link based on current page
document.addEventListener('DOMContentLoaded', () => {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
});

/* ===== SMOOTH SCROLL FOR ANCHOR LINKS ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

/* ===== ANIMATED SKILL BARS ===== */
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const skillProgress = entry.target.querySelector('.skill-progress');
            if (skillProgress) {
                const initialWidth = skillProgress.style.width;
                skillProgress.style.width = '0';
                setTimeout(() => {
                    skillProgress.style.width = initialWidth;
                }, 100);
                observer.unobserve(entry.target);
            }
        }
    });
}, observerOptions);

document.querySelectorAll('.skill-item').forEach(item => {
    observer.observe(item);
});

/* ===== ANIMATED COUNTERS FOR STATS ===== */
const animateCounter = (element, target, duration = 2000) => {
    let current = 0;
    const increment = target / (duration / 50);
    
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current);
            setTimeout(updateCounter, 50);
        } else {
            element.textContent = target;
        }
    };
    
    updateCounter();
};

const statsObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
            const number = entry.target.querySelector('h3');
            if (number && !isNaN(parseInt(number.textContent))) {
                const targetNumber = parseInt(number.textContent);
                animateCounter(number, targetNumber);
                entry.target.dataset.animated = 'true';
            }
            statsObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.stat-card').forEach(card => {
    statsObserver.observe(card);
});

/* ===== AOS-LIKE FADE IN ANIMATIONS ===== */
const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            fadeInObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
});

// Add fade-in class styles
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .fade-in {
        animation: fadeIn 0.6s ease-out forwards !important;
    }
    
    .project-card,
    .skill-group,
    .specialization-card,
    .cert-card,
    .highlight-item,
    .timeline-content,
    .achievement-card {
        opacity: 0;
    }
`;
document.head.appendChild(style);

document.querySelectorAll('.project-card, .skill-group, .specialization-card, .cert-card, .highlight-item, .timeline-content, .achievement-card').forEach(el => {
    fadeInObserver.observe(el);
});

/* ===== PARALLAX EFFECT ===== */
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrollPosition = window.pageYOffset;
        hero.style.backgroundPosition = `0 ${scrollPosition * 0.5}px`;
    }
});

/* ===== PROJECT CARD HOVER EFFECTS ===== */
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-12px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

/* ===== NAVBAR SCROLL EFFECT ===== */
let lastScrollPos = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (navbar) {
        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
        }
    }
    
    lastScrollPos = currentScroll;
});

/* ===== STAGGERED ANIMATION FOR LISTS ===== */
const staggerItems = (selector) => {
    const items = document.querySelectorAll(selector);
    items.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
    });
};

staggerItems('.feature-list li');
staggerItems('.achievements li');
staggerItems('.skill-tag');

/* ===== TOUCH SUPPORT FOR MOBILE ===== */
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
}, false);

document.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, false);

function handleSwipe() {
    if (touchEndX < touchStartX - 50) {
        // Swiped left
        navMenu?.classList.remove('active');
    }
    if (touchEndX > touchStartX + 50) {
        // Swiped right
        navMenu?.classList.add('active');
    }
}

/* ===== CONTACT FORM ANIMATION ===== */
const socialBtns = document.querySelectorAll('.social-btn');

socialBtns.forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px) scale(1.1)';
    });
    
    btn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

/* ===== THEME DETECTION ===== */
const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)');

function updateTheme(isDark) {
    // You can add theme switching logic here if needed
}

prefersDarkMode.addEventListener('change', (e) => {
    updateTheme(e.matches);
});

/* ===== PAGE LOAD ANIMATION ===== */
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

/* ===== SMOOTH ANCHOR SCROLL FIX FOR NAVBAR ===== */
document.addEventListener('click', (e) => {
    if (e.target.matches('a[href^="#"]')) {
        const href = e.target.getAttribute('href');
        if (href !== '#') {
            const target = document.querySelector(href);
            if (target) {
                setTimeout(() => {
                    target.scrollIntoView({ behavior: 'smooth' });
                }, 100);
            }
        }
    }
});

/* ===== INTERSECTION OBSERVER FOR CODE WINDOWS ===== */
const codeWindowObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeIn 0.8s ease-out forwards';
            codeWindowObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.code-window').forEach(el => {
    codeWindowObserver.observe(el);
});

/* ===== UTILITY FUNCTION TO ADD CUSTOM STYLES ===== */
const addCustomStyles = () => {
    const customStyle = document.createElement('style');
    customStyle.textContent = `
        * {
            transition: background-color 0.3s ease, color 0.3s ease;
        }
        
        html {
            scroll-behavior: smooth;
        }
        
        body.loaded {
            animation: pageLoad 0.5s ease-out;
        }
        
        @keyframes pageLoad {
            from {
                opacity: 0;
            }
            to {
                opacity: 1;
            }
        }
        
        /* Custom scrollbar */
        ::-webkit-scrollbar {
            width: 10px;
        }
        
        ::-webkit-scrollbar-track {
            background: #f1f1f1;
        }
        
        ::-webkit-scrollbar-thumb {
            background: linear-gradient(135deg, #667eea, #764ba2);
            border-radius: 5px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
            background: linear-gradient(135deg, #5568d3, #6a4094);
        }
    `;
    document.head.appendChild(customStyle);
};

addCustomStyles();

/* ===== LIGHT ANIMATION FOR HERO SECTION ===== */
const createStars = () => {
    const starsContainer = document.querySelector('.stars');
    if (!starsContainer) return;
    
    const starCount = window.innerWidth > 768 ? 50 : 20;
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.style.position = 'absolute';
        star.style.width = Math.random() * 2 + 1 + 'px';
        star.style.height = star.style.width;
        star.style.background = 'rgba(102, 126, 234, ' + (Math.random() * 0.5 + 0.3) + ')';
        star.style.borderRadius = '50%';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animation = `twinkle ${Math.random() * 3 + 2}s infinite`;
        starsContainer.appendChild(star);
    }
};

// Add twinkle animation CSS
const twinkleStyle = document.createElement('style');
twinkleStyle.textContent = `
    @keyframes twinkle {
        0%, 100% { opacity: 0.3; }
        50% { opacity: 1; }
    }
`;
document.head.appendChild(twinkleStyle);

createStars();

/* ===== RESPONSIVE IMAGE LOADING ===== */
const optionalImages = document.querySelectorAll('img[data-src]');
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            observer.unobserve(img);
        }
    });
});

optionalImages.forEach(img => imageObserver.observe(img));

/* ===== CONTACT FORM HANDLER ===== */
function handleSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // Create mailto link with form data
    const mailtoLink = `mailto:sastry.aditya01@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
        `Name: ${name}\n` +
        `Email: ${email}\n\n` +
        `Message:\n${message}`
    )}`;
    
    // Open email client
    window.location.href = mailtoLink;
    
    // Reset form
    form.reset();
    
    // Show success message
    alert('Thank you for your message! Your email client has been opened to send the message.');
}

console.log('✓ Portfolio website loaded successfully!');
