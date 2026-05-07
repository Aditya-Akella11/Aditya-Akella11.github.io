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

/* ===== INTERACTIVE TERMINAL ===== */
class PortfolioTerminal {
    constructor(terminalElement = null) {
        this.terminal = terminalElement || document.getElementById('terminal-window');
        if (!this.terminal) return;
        
        this.output = this.terminal.querySelector('.terminal-output');
        this.input = this.terminal.querySelector('.terminal-input');
        this.commandHistory = [];
        this.historyIndex = -1;
        
        this.commands = {
            help: () => this.showHelp(),
            about: () => this.showAbout(),
            skills: () => this.showSkills(),
            projects: () => this.showProjects(),
            contact: () => this.showContact(),
            experience: () => this.showExperience(),
            education: () => this.showEducation(),
            achievements: () => this.showAchievements(),
            clear: () => this.clearTerminal(),
            date: () => this.showDate(),
            whoami: () => this.showWhoami(),
            social: () => this.showSocial(),
            matrix: () => this.matrixEffect(),
            color: (args) => this.changeColor(args),
            reset: () => this.resetTerminal(),
            echo: (args) => this.echo(args)
        };
        
        this.init();
    }
    
    init() {
        if (!this.terminal || !this.output || !this.input) return;
        
        this.input.addEventListener('keydown', (e) => this.handleKeyPress(e));
        this.input.focus();
        
        // Add click handler for command hints
        this.terminal.addEventListener('click', () => {
            this.input.focus();
            this.terminal.classList.add('active');
            if (this.input.value === '') {
                this.showCommandHint();
            }
        });
        
        // Add hover effect
        this.terminal.addEventListener('mouseenter', () => {
            if (!this.terminal.classList.contains('active')) {
                this.terminal.style.transform = 'scale(1.02)';
                this.terminal.style.boxShadow = '0 10px 30px rgba(102, 126, 234, 0.3)';
            }
        });
        
        this.terminal.addEventListener('mouseleave', () => {
            if (!this.terminal.classList.contains('active')) {
                this.terminal.style.transform = '';
                this.terminal.style.boxShadow = '';
            }
        });
        
        // Add initial welcome message with command hints
        setTimeout(() => {
            this.addOutput('🚀 Interactive Terminal Ready!', 'terminal-success');
            this.addOutput('💬 This is a LIVE terminal - try typing commands!', 'terminal-info');
            this.addOutput('💡 Type "help" to see all available commands', 'terminal-warning');
            this.addOutput('⌨️  Use Tab for autocomplete, ↑/↓ for history', 'terminal-warning');
            this.addOutput('🎯 Click here and start typing...', 'terminal-warning');
        }, 1000);
    }
    
    handleKeyPress(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            this.executeCommand();
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            this.navigateHistory(-1);
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            this.navigateHistory(1);
        } else if (e.key === 'Tab') {
            e.preventDefault();
            this.autocomplete();
        }
    }
    
    executeCommand() {
        const command = this.input.value.trim();
        if (!command) return;
        
        // Add command to output
        this.addOutput(`$ ${command}`, 'terminal-command');
        
        // Add to history
        this.commandHistory.push(command);
        this.historyIndex = this.commandHistory.length;
        
        // Parse and execute command
        const [cmd, ...args] = command.toLowerCase().split(' ');
        
        if (this.commands[cmd]) {
            try {
                this.commands[cmd](args);
            } catch (error) {
                this.addOutput(`Error executing command: ${error.message}`, 'terminal-error');
            }
        } else {
            this.addOutput(`Command not found: ${cmd}`, 'terminal-error');
            this.addOutput(`Type 'help' for available commands.`, 'terminal-warning');
        }
        
        // Clear input
        this.input.value = '';
    }
    
    navigateHistory(direction) {
        if (direction === -1 && this.historyIndex > 0) {
            this.historyIndex--;
        } else if (direction === 1 && this.historyIndex < this.commandHistory.length - 1) {
            this.historyIndex++;
        } else if (direction === 1 && this.historyIndex === this.commandHistory.length - 1) {
            this.historyIndex = this.commandHistory.length;
            this.input.value = '';
            return;
        }
        
        if (this.historyIndex >= 0 && this.historyIndex < this.commandHistory.length) {
            this.input.value = this.commandHistory[this.historyIndex];
        }
    }
    
    autocomplete() {
        const input = this.input.value.toLowerCase();
        const availableCommands = Object.keys(this.commands);
        const matches = availableCommands.filter(cmd => cmd.startsWith(input));
        
        if (matches.length === 1) {
            this.input.value = matches[0];
        } else if (matches.length > 1) {
            this.addOutput(`Possible commands: ${matches.join(', ')}`, 'terminal-info');
        }
    }
    
    addOutput(text, className = 'terminal-output-text') {
        const line = document.createElement('p');
        line.className = `terminal-line ${className}`;
        line.textContent = text;
        this.output.appendChild(line);
        this.output.scrollTop = this.output.scrollHeight;
    }
    
    showCommandHint() {
        const hints = [
            'Try: help, about, skills, projects, contact',
            'Try: experience, education, achievements, social',
            'Try: clear, date, whoami, matrix',
            'Try: color blue, echo Hello World'
        ];
        const randomHint = hints[Math.floor(Math.random() * hints.length)];
        this.addOutput(`💡 ${randomHint}`, 'terminal-warning');
    }
    
    showHelp() {
        this.addOutput('🚀 Portfolio Terminal Commands:', 'terminal-success');
        this.addOutput('', 'terminal-output-text');
        this.addOutput('📊 INFORMATION COMMANDS:', 'terminal-info');
        this.addOutput('  help     - Show this help message');
        this.addOutput('  about    - Display about information');
        this.addOutput('  skills   - List technical skills');
        this.addOutput('  projects - Show featured projects');
        this.addOutput('  experience - Show work experience');
        this.addOutput('  education - Show education details');
        this.addOutput('  achievements - Show achievements');
        this.addOutput('  social   - Display social media links');
        this.addOutput('  contact  - Display contact information');
        this.addOutput('', 'terminal-output-text');
        this.addOutput('🎮 INTERACTIVE COMMANDS:', 'terminal-info');
        this.addOutput('  clear    - Clear terminal');
        this.addOutput('  date     - Show current date and time');
        this.addOutput('  whoami   - Display current user');
        this.addOutput('  matrix   - Trigger matrix effect');
        this.addOutput('', 'terminal-output-text');
        this.addOutput('🎨 CUSTOMIZATION COMMANDS:', 'terminal-info');
        this.addOutput('  color    - Change terminal color (color <color>)');
        this.addOutput('           Available: red, green, blue, yellow, purple, cyan');
        this.addOutput('  reset    - Reset terminal to default theme');
        this.addOutput('  echo     - Echo back your message (echo <message>)');
        this.addOutput('', 'terminal-output-text');
        this.addOutput('⌨️  KEYBOARD SHORTCUTS:', 'terminal-info');
        this.addOutput('  Tab      - Autocomplete commands');
        this.addOutput('  ↑/↓      - Navigate command history');
        this.addOutput('  Ctrl+K   - Focus terminal');
        this.addOutput('  Ctrl+H   - Show help');
        this.addOutput('  Escape   - Unfocus terminal');
        this.addOutput('', 'terminal-output-text');
        this.addOutput('💡 Examples: color blue, echo Hello World, matrix', 'terminal-warning');
    }
    
    showAbout() {
        this.addOutput('Aditya Akella - Full Stack Developer', 'terminal-success');
        this.addOutput('Building scalable, innovative solutions with modern technologies.');
        this.addOutput('Specializing in microservices, AI/LLM integration, and cloud-native applications.');
    }
    
    showSkills() {
        this.addOutput('Core Technical Skills:', 'terminal-info');
        this.addOutput('Backend: .NET, C#, ASP.NET Core, Microservices, REST APIs, Kafka');
        this.addOutput('Frontend: Angular, TypeScript, JavaScript, HTML5, CSS3');
        this.addOutput('AI/ML: LLM Integration, RAG, Vector Search, OpenAI GPT');
        this.addOutput('Cloud: AWS, Kubernetes, Docker, CI/CD');
        this.addOutput('Databases: SQL Server, MongoDB, MySQL, Power BI');
    }
    
    showProjects() {
        this.addOutput('Featured Projects:', 'terminal-info');
        this.addOutput('1. USDA AI Chatbot - Domain-specific AI with vector search');
        this.addOutput('2. Travel Discovery App - Mobile-first with AI itinerary generation');
        this.addOutput('3. Real-time Analytics Platform - Kafka-based event streaming');
        this.addOutput('Type "projects" or visit projects page for more details.');
    }
    
    showContact() {
        this.addOutput('Contact Information:', 'terminal-info');
        this.addOutput('Email: sastry.aditya01@gmail.com');
        this.addOutput('LinkedIn: https://www.linkedin.com/in/sastry-a/');
        this.addOutput('GitHub: https://github.com/Aditya-Akella11');
    }
    
    showExperience() {
        this.addOutput('Work Experience:', 'terminal-info');
        this.addOutput('Ascend Learning LLC - Full Stack Developer');
        this.addOutput('• Architecting microservices-based solutions');
        this.addOutput('• Real-time event streaming with Kafka');
        this.addOutput('• Monitoring with Datadog');
        this.addOutput('• Cloud deployment on AWS');
    }
    
    showEducation() {
        this.addOutput('Education:', 'terminal-info');
        this.addOutput('Master\'s in Computer Engineering');
        this.addOutput('University of Houston Clear Lake');
        this.addOutput('Certification: Foundational C# Microsoft Developer');
    }
    
    showAchievements() {
        this.addOutput('Achievements:', 'terminal-info');
        this.addOutput('🏆 USDA AI Challenge Winner - Hack Midwest 2024');
        this.addOutput('🏆 2x Hackathon Winner');
        this.addOutput('📊 4+ Years of Professional Experience');
        this.addOutput('💻 15+ Technologies Mastered');
    }
    
    showSocial() {
        this.addOutput('Social Media Links:', 'terminal-info');
        this.addOutput('GitHub: https://github.com/Aditya-Akella11');
        this.addOutput('LinkedIn: https://www.linkedin.com/in/sastry-a/');
    }
    
    clearTerminal() {
        this.output.innerHTML = '';
        this.addOutput('Terminal cleared.', 'terminal-success');
    }
    
    showDate() {
        const now = new Date();
        this.addOutput(now.toString(), 'terminal-info');
    }
    
    showWhoami() {
        this.addOutput('guest@portfolio:~', 'terminal-success');
        this.addOutput('You are exploring Aditya Akella\'s portfolio terminal.');
    }
    
    matrixEffect() {
        this.addOutput('🌐 Initiating Matrix effect...', 'terminal-warning');
        this.addOutput('💻 Enter the Matrix...', 'terminal-info');
        
        const originalBg = this.terminal.querySelector('.window-body').style.background;
        const originalText = this.input.style.color;
        const originalPrompt = this.terminal.querySelector('.terminal-prompt').style.color;
        
        // Change to Matrix theme
        this.terminal.querySelector('.window-body').style.background = '#000';
        this.input.style.color = '#0f0';
        this.terminal.querySelector('.terminal-prompt').style.color = '#0f0';
        
        // Add Matrix rain effect
        this.createMatrixRain();
        
        // Add Matrix-style messages
        setTimeout(() => {
            this.addOutput('Wake up, Neo...', 'terminal-success');
        }, 500);
        
        setTimeout(() => {
            this.addOutput('The Matrix has you...', 'terminal-success');
        }, 1000);
        
        setTimeout(() => {
            this.addOutput('Follow the white rabbit.', 'terminal-success');
        }, 1500);
        
        setTimeout(() => {
            this.addOutput('🐇 Matrix effect completed.', 'terminal-success');
            this.addOutput('Type "reset" to return to normal.', 'terminal-info');
        }, 4000);
    }
    
    createMatrixRain() {
        const matrixContainer = this.terminal.querySelector('.window-body');
        const columns = Math.floor(matrixContainer.offsetWidth / 20);
        
        for (let i = 0; i < columns; i++) {
            const drop = document.createElement('div');
            drop.style.position = 'absolute';
            drop.style.left = i * 20 + 'px';
            drop.style.top = '-20px';
            drop.style.color = '#0f0';
            drop.style.fontSize = '14px';
            drop.style.fontFamily = 'monospace';
            drop.style.pointerEvents = 'none';
            drop.style.zIndex = '1';
            drop.style.opacity = Math.random() * 0.5 + 0.5;
            
            const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()';
            let text = '';
            for (let j = 0; j < 15; j++) {
                text += characters[Math.floor(Math.random() * characters.length)] + '<br>';
            }
            drop.innerHTML = text;
            
            matrixContainer.appendChild(drop);
            
            // Animate the drop
            const duration = Math.random() * 3000 + 2000;
            const animation = drop.animate([
                { transform: 'translateY(-20px)' },
                { transform: `translateY(${matrixContainer.offsetHeight + 20}px)` }
            ], {
                duration: duration,
                easing: 'linear'
            });
            
            animation.onfinish = () => drop.remove();
        }
    }
    
    changeColor(args) {
        const color = args[0];
        if (!color) {
            this.addOutput('Usage: color <color>', 'terminal-warning');
            this.addOutput('Available colors: red, green, blue, yellow, purple, cyan', 'terminal-warning');
            return;
        }
        
        const colors = {
            red: { text: '#ff6b6b', bg: '#2d1b1b', accent: '#ff4444' },
            green: { text: '#51cf66', bg: '#1b2d1b', accent: '#2ecc2e' },
            blue: { text: '#74c0fc', bg: '#1b1d2d', accent: '#3498db' },
            yellow: { text: '#ffd43b', bg: '#2d2a1b', accent: '#f1c40f' },
            purple: { text: '#da77f2', bg: '#2d1b2d', accent: '#9b59b6' },
            cyan: { text: '#3bc9db', bg: '#1b2d2d', accent: '#1abc9c' }
        };
        
        if (colors[color]) {
            const colorScheme = colors[color];
            
            // Change terminal appearance
            this.terminal.querySelector('.window-body').style.background = colorScheme.bg;
            this.input.style.color = colorScheme.text;
            this.terminal.querySelector('.terminal-prompt').style.color = colorScheme.accent;
            
            // Add visual feedback
            this.terminal.style.border = `2px solid ${colorScheme.accent}`;
            this.terminal.style.boxShadow = `0 0 20px ${colorScheme.accent}40`;
            
            // Reset border after 2 seconds
            setTimeout(() => {
                this.terminal.style.border = '';
                this.terminal.style.boxShadow = '';
            }, 2000);
            
            this.addOutput(`✨ Terminal theme changed to ${color}!`, 'terminal-success');
            this.addOutput(`Background and text colors updated.`, 'terminal-info');
        } else {
            this.addOutput(`❌ Color '${color}' not recognized.`, 'terminal-error');
            this.addOutput(`Available: red, green, blue, yellow, purple, cyan`, 'terminal-warning');
        }
    }
    
    resetTerminal() {
        // Reset terminal to original colors
        this.terminal.querySelector('.window-body').style.background = '#1e1e1e';
        this.input.style.color = '#d4d4d4';
        this.terminal.querySelector('.terminal-prompt').style.color = '#4ec9b0';
        
        // Add visual feedback
        this.terminal.style.border = '2px solid #4ec9b0';
        this.terminal.style.boxShadow = '0 0 20px rgba(78, 201, 176, 0.4)';
        
        // Reset border after 2 seconds
        setTimeout(() => {
            this.terminal.style.border = '';
            this.terminal.style.boxShadow = '';
        }, 2000);
        
        this.addOutput('🔄 Terminal reset to default theme!', 'terminal-success');
        this.addOutput('All colors restored to original settings.', 'terminal-info');
    }
    
    echo(args) {
        const message = args.join(' ');
        if (message) {
            this.addOutput(message, 'terminal-output-text');
        } else {
            this.addOutput('', 'terminal-output-text');
        }
    }
}

// Initialize terminal when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all terminals on the page
    const terminals = document.querySelectorAll('.code-window[id="terminal-window"]');
    terminals.forEach((terminal, index) => {
        const terminalInstance = new PortfolioTerminal(terminal);
        if (index === 0) {
            window.terminal = terminalInstance; // Keep reference to first terminal for global shortcuts
        }
    });
    
    // Add interactive features to other elements
    addInteractiveFeatures();
});

/* ===== ENHANCED INTERACTIVE FEATURES ===== */
function addInteractiveFeatures() {
    // Add floating animation to various elements across all pages
    addFloatingAnimations();
    
    // Add glow effect to terminal on hover
    const terminal = document.getElementById('terminal-window');
    if (terminal) {
        terminal.addEventListener('mouseenter', () => {
            terminal.classList.add('glow');
        });
        terminal.addEventListener('mouseleave', () => {
            terminal.classList.remove('glow');
        });
    }
    
    // Add interactive click effects to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            createRippleEffect(e, this);
        });
    });
    
    // Add typing effect to hero title (only on homepage)
    const heroTitle = document.querySelector('.title-main');
    if (heroTitle) {
        animateText(heroTitle, heroTitle.textContent);
    }
    
    // Add page-specific animations
    addPageSpecificAnimations();
    
    // Add interactive hover sounds (visual feedback)
    addHoverFeedback();
    
    // Add keyboard shortcuts
    addKeyboardShortcuts();
}

function addFloatingAnimations() {
    // Homepage specific elements
    const homepageElements = document.querySelectorAll('.stat-card, .skill-category');
    homepageElements.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.2}s`;
        el.classList.add('floating');
    });
    
    // Projects page elements
    const projectCards = document.querySelectorAll('.project-detailed-card, .project-card');
    projectCards.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.3}s`;
        el.classList.add('floating');
    });
    
    // Experience page elements
    const timelineItems = document.querySelectorAll('.timeline-content');
    timelineItems.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.2}s`;
        el.classList.add('floating');
    });
    
    // About page elements
    const skillGroups = document.querySelectorAll('.skill-group');
    skillGroups.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.2}s`;
        el.classList.add('floating');
    });
    
    // Achievement and certification cards
    const achievementCards = document.querySelectorAll('.achievement-card, .cert-card, .specialization-card');
    achievementCards.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.2}s`;
        el.classList.add('floating');
    });
    
    // Navigation elements
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.1}s`;
        el.classList.add('pulse');
    });
    
    // Page headers - keep static as requested
    const pageHeaders = document.querySelectorAll('.page-header h1');
    pageHeaders.forEach(el => {
        el.classList.remove('pulse');
        el.style.animation = 'none';
    });
}

function addPageSpecificAnimations() {
    // Projects page specific animations
    if (window.location.pathname.includes('projects.html') || document.title.includes('Projects')) {
        const projectImages = document.querySelectorAll('.project-image-large');
        projectImages.forEach((el, index) => {
            el.style.animationDelay = `${index * 0.2}s`;
            el.classList.add('pulse');
        });
        
        // Add hover effects to project tech stacks
        const techDetails = document.querySelectorAll('.tech-detail');
        techDetails.forEach(el => {
            el.addEventListener('mouseenter', function() {
                this.style.transform = 'scale(1.05)';
                this.style.boxShadow = '0 10px 25px rgba(102, 126, 234, 0.2)';
            });
            el.addEventListener('mouseleave', function() {
                this.style.transform = '';
                this.style.boxShadow = '';
            });
        });
    }
    
    // Experience page specific animations
    if (window.location.pathname.includes('experience.html') || document.title.includes('Experience')) {
        const timelineDots = document.querySelectorAll('.timeline-dot');
        timelineDots.forEach((el, index) => {
            el.style.animationDelay = `${index * 0.3}s`;
            el.classList.add('pulse');
        });
        
        // Add hover effects to role sections
        const roleSections = document.querySelectorAll('.role-section');
        roleSections.forEach(el => {
            el.addEventListener('mouseenter', function() {
                this.style.transform = 'translateX(5px)';
                this.style.boxShadow = '0 5px 15px rgba(102, 126, 234, 0.15)';
            });
            el.addEventListener('mouseleave', function() {
                this.style.transform = '';
                this.style.boxShadow = '';
            });
        });
    }
    
    // About page specific animations
    if (window.location.pathname.includes('about.html') || document.title.includes('About')) {
        const avatar = document.querySelector('.avatar');
        if (avatar) {
            avatar.classList.add('pulse');
        }
        
        // Add hover effects to education highlight
        const educationHighlight = document.querySelector('.education-highlight');
        if (educationHighlight) {
            educationHighlight.addEventListener('mouseenter', function() {
                this.style.transform = 'scale(1.02)';
                this.style.boxShadow = '0 8px 20px rgba(102, 126, 234, 0.15)';
            });
            educationHighlight.addEventListener('mouseleave', function() {
                this.style.transform = '';
                this.style.boxShadow = '';
            });
        }
    }
}

function createRippleEffect(event, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

function animateText(element, text) {
    element.textContent = '';
    element.style.opacity = '1';
    let index = 0;
    
    const typeInterval = setInterval(() => {
        if (index < text.length) {
            element.textContent += text[index];
            index++;
        } else {
            clearInterval(typeInterval);
        }
    }, 50);
}

function addHoverFeedback() {
    const interactiveElements = document.querySelectorAll('.btn, .nav-link, .project-card, .stat-card');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });
    });
}

function addKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + K to focus terminal
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            const terminalInput = document.getElementById('terminal-input');
            if (terminalInput) {
                terminalInput.focus();
                terminalInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
        
        // Ctrl/Cmd + H to show help
        if ((e.ctrlKey || e.metaKey) && e.key === 'h') {
            e.preventDefault();
            if (window.terminal) {
                window.terminal.executeCommand('help');
            }
        }
        
        // Escape to clear terminal focus
        if (e.key === 'Escape') {
            const terminalInput = document.getElementById('terminal-input');
            if (terminalInput && document.activeElement === terminalInput) {
                terminalInput.blur();
            }
        }
    });
}

/* ===== PARTICLE EFFECTS ===== */
function createParticle(x, y) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    
    const colors = ['#667eea', '#764ba2', '#f5576c', '#43e97b'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    particle.style.background = color;
    
    document.body.appendChild(particle);
    
    const angle = Math.random() * Math.PI * 2;
    const velocity = Math.random() * 50 + 30;
    const lifetime = Math.random() * 1000 + 500;
    
    particle.animate([
        { transform: 'translate(0, 0) scale(1)', opacity: 1 },
        { 
            transform: `translate(${Math.cos(angle) * velocity}px, ${Math.sin(angle) * velocity}px) scale(0)`, 
            opacity: 0 
        }
    ], {
        duration: lifetime,
        easing: 'ease-out'
    }).onfinish = () => particle.remove();
}

// Add particle effects to mouse movements (throttled)
let particleTimeout;
document.addEventListener('mousemove', (e) => {
    clearTimeout(particleTimeout);
    particleTimeout = setTimeout(() => {
        if (Math.random() > 0.98) {
            createParticle(e.clientX, e.clientY);
        }
    }, 50);
});

/* ===== ADDITIONAL CSS FOR NEW EFFECTS ===== */
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .particle {
        position: fixed;
        width: 4px;
        height: 4px;
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
    }
    
    .terminal-input:focus {
        box-shadow: 0 0 0 2px rgba(102, 126, 234, 0.3);
        border-radius: 2px;
    }
    
    /* Enhanced scrollbar for terminal */
    .terminal-output::-webkit-scrollbar {
        width: 8px;
    }
    
    .terminal-output::-webkit-scrollbar-track {
        background: #1e1e1e;
        border-radius: 4px;
    }
    
    .terminal-output::-webkit-scrollbar-thumb {
        background: linear-gradient(135deg, #667eea, #764ba2);
        border-radius: 4px;
    }
    
    .terminal-output::-webkit-scrollbar-thumb:hover {
        background: linear-gradient(135deg, #5568d3, #6a4094);
    }
`;
document.head.appendChild(additionalStyles);

console.log('✓ Portfolio website loaded successfully!');
console.log('✓ Interactive terminal initialized!');
console.log('✓ Enhanced UI features activated!');
console.log('💡 Tip: Press Ctrl+K to focus terminal, Ctrl+H for help');
