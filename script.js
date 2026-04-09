// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling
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

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(18, 18, 18, 0.98)';
    } else {
        header.style.background = 'rgba(18, 18, 18, 0.95)';
    }
});

// Theme toggle
const themeToggleBtn = document.querySelector('.theme-btn:not([data-theme])');
const themeOptions = document.querySelector('.theme-options');
const html = document.documentElement;

function setTheme(theme) {
// Remove all theme classes (cleanup)
    html.className = html.className.replace(/theme-\w+/g, '');
    
    html.setAttribute('data-theme', theme);
    
    // Switch hero image based on theme
    const heroGif = document.getElementById('hero-gif');
    if (heroGif) {
        heroGif.src = theme === 'dark' ? 'Raiden Shogun.gif' : 'furina.gif';
    }
    
    localStorage.setItem('theme', theme);
    
    // Dynamically load CSS
    const existingLink = document.querySelector('#theme-stylesheet');
    if (existingLink) {
        existingLink.remove();
    }
    const link = document.createElement('link');
    link.id = 'theme-stylesheet';
    link.rel = 'stylesheet';
    link.href = theme === 'dark' ? 'style-theme/dark.css' : 'style-theme/light.css';
    document.head.appendChild(link);
}

function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);
}

// Theme toggle dropdown
if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        themeOptions.classList.toggle('open');
    });
}

document.querySelectorAll('[data-theme]').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const theme = btn.dataset.theme;
        setTheme(theme);
        themeOptions.classList.remove('open');
    });
});

document.addEventListener('click', () => {
    themeOptions.classList.remove('open');
});

// Skills animation on scroll
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBars = entry.target.querySelectorAll('.skill-progress');
            progressBars.forEach(bar => {
                const width = bar.getAttribute('data-width');
                bar.style.width = width;
            });
        }
    });
}, observerOptions);

document.querySelectorAll('.skill-card').forEach(card => {
    observer.observe(card);
});

// Contact form - kirim email
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = 'Nama: ' + this.querySelector('input[type="text"]').value + '\nEmail: ' + this.querySelector('input[type="email"]').value + '\nPesan: ' + this.querySelector('textarea').value;
    window.location.href = 'mailto:kyxiinez@gmail.com?subject=Portofolio Contact&body=' + encodeURIComponent(formData);
    this.reset();
});

// Fade in animation on scroll
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    revealObserver.observe(section);
});

// Close mobile menu on window resize
window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// Init theme on load
initTheme();