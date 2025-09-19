// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initCountdown();
    initFAQ();
    initRegistrationForm();
    initScrollAnimations();
    initSmoothScrolling();
    initInteractiveGrid();
    initMouseTrail();
});

// Navigation functionality
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');

    // Toggle mobile menu
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(10, 10, 10, 0.98)';
        } else {
            navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        }
    });
}

// Countdown Timer
function initCountdown() {
    // Set the date we're counting down to (April 1, 2025)
    const countDownDate = new Date("Apr 1, 2025 09:00:00").getTime();

    // Update the countdown every 1 second
    const countdownInterval = setInterval(function() {
        const now = new Date().getTime();
        const distance = countDownDate - now;

        // Time calculations for days, hours, minutes and seconds
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // Display the result in the elements
        document.getElementById("days").innerHTML = days.toString().padStart(2, '0');
        document.getElementById("hours").innerHTML = hours.toString().padStart(2, '0');
        document.getElementById("minutes").innerHTML = minutes.toString().padStart(2, '0');
        document.getElementById("seconds").innerHTML = seconds.toString().padStart(2, '0');

        // If the countdown is finished, display a message
        if (distance < 0) {
            clearInterval(countdownInterval);
            document.querySelector('.countdown-container').innerHTML = 
                '<h3 style="color: #667eea; font-size: 2rem;">🎉 TechOtsav 2025 is Live! 🎉</h3>';
        }
    }, 1000);
}

// FAQ Accordion
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // Close all FAQ items
            faqItems.forEach(faqItem => {
                faqItem.classList.remove('active');
            });
            
            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

// Registration Form
function initRegistrationForm() {
    const form = document.getElementById('registrationForm');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        // Validate form
        if (validateForm(data)) {
            // Show success message
            showNotification('Registration successful! We will contact you soon.', 'success');
            
            // Reset form
            form.reset();
            
            // Store registration data (in real app, send to server)
            storeRegistration(data);
        }
    });
}

// Form validation
function validateForm(data) {
    const requiredFields = ['teamName', 'teamLeader', 'email', 'phone', 'college', 'teamSize', 'experience'];
    
    for (let field of requiredFields) {
        if (!data[field] || data[field].trim() === '') {
            showNotification(`Please fill in the ${field.replace(/([A-Z])/g, ' $1').toLowerCase()} field.`, 'error');
            return false;
        }
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showNotification('Please enter a valid email address.', 'error');
        return false;
    }
    
    // Phone validation
    const phoneRegex = /^[+]?[\d\s\-\(\)]{10,}$/;
    if (!phoneRegex.test(data.phone)) {
        showNotification('Please enter a valid phone number.', 'error');
        return false;
    }
    
    return true;
}

// Store registration data
function storeRegistration(data) {
    // Add timestamp
    data.timestamp = new Date().toISOString();
    data.id = 'reg_' + Date.now();
    
    // Get existing registrations
    let registrations = JSON.parse(localStorage.getItem('techotsav_registrations') || '[]');
    
    // Add new registration
    registrations.push(data);
    
    // Store back to localStorage
    localStorage.setItem('techotsav_registrations', JSON.stringify(registrations));
    
    console.log('Registration stored:', data);
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10B981' : type === 'error' ? '#EF4444' : '#3B82F6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 400px;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', function() {
        hideNotification(notification);
    });
    
    // Auto hide after 5 seconds
    setTimeout(() => {
        hideNotification(notification);
    }, 5000);
}

function hideNotification(notification) {
    notification.style.transform = 'translateX(400px)';
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
}

// Scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationDelay = '0s';
                entry.target.style.animationFillMode = 'both';
                entry.target.style.animation = 'fadeInUp 0.8s ease-out';
            }
        });
    }, observerOptions);
    
    // Observe elements
    const elementsToAnimate = document.querySelectorAll('.feature-card, .stat-card, .timeline-item, .sponsor-logo, .faq-item');
    elementsToAnimate.forEach(el => {
        observer.observe(el);
    });
}

// Smooth scrolling
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Utility functions
function formatDate(date) {
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    }).format(new Date(date));
}

function generateTeamId() {
    return 'TEAM_' + Math.random().toString(36).substr(2, 9).toUpperCase();
}

// Admin functions (for demo purposes)
function getRegistrations() {
    return JSON.parse(localStorage.getItem('techotsav_registrations') || '[]');
}

function exportRegistrations() {
    const registrations = getRegistrations();
    const dataStr = JSON.stringify(registrations, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = 'techotsav_registrations.json';
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
}

// Console commands for admin
console.log('%cTechOtsav 2025 Admin Commands:', 'color: #667eea; font-size: 16px; font-weight: bold;');
console.log('%cgetRegistrations() - View all registrations', 'color: #10B981;');
console.log('%cexportRegistrations() - Export registrations as JSON', 'color: #10B981;');
console.log('%cshowNotification("message", "type") - Show notification', 'color: #10B981;');

// Easter egg
const konamiCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
let konamiIndex = 0;

document.addEventListener('keydown', function(e) {
    if (e.keyCode === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            showNotification('🎉 Konami Code activated! You found the easter egg!', 'success');
            document.body.style.filter = 'hue-rotate(180deg)';
            setTimeout(() => {
                document.body.style.filter = 'none';
            }, 3000);
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});

// Interactive Grid Background
function initInteractiveGrid() {
    const container = document.querySelector("#grid-container");
    const tile = document.querySelector(".grid-tile");
    
    if (!container || !tile) return;
    
    // Create 900 tiles (30x30 grid)
    for (let i = 0; i < 899; i++) {
        container.appendChild(tile.cloneNode());
    }
}

// Mouse Trail Effects
function initMouseTrail() {
    let start = new Date().getTime();
    const originPosition = { x: 0, y: 0 };

    const last = {
        starTimestamp: start,
        starPosition: originPosition,
        mousePosition: originPosition
    };

    const config = {
        starAnimationDuration: 1500,
        minimumTimeBetweenStars: 250,
        minimumDistanceBetweenStars: 75,
        glowDuration: 75,
        maximumGlowPointSpacing: 10,
        colors: ["102 126 234", "118 75 162", "249 146 253"],
        sizes: ["1.4rem", "1rem", "0.6rem"],
        animations: ["fall-1", "fall-2", "fall-3"]
    };

    let count = 0;

    const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
    const selectRandom = items => items[rand(0, items.length - 1)];

    const withUnit = (value, unit) => `${value}${unit}`;
    const px = value => withUnit(value, "px");
    const ms = value => withUnit(value, "ms");

    const calcDistance = (a, b) => {
        const diffX = b.x - a.x;
        const diffY = b.y - a.y;
        return Math.sqrt(Math.pow(diffX, 2) + Math.pow(diffY, 2));
    };

    const calcElapsedTime = (start, end) => end - start;

    const appendElement = element => document.body.appendChild(element);
    const removeElement = (element, delay) => setTimeout(() => {
        if (element.parentNode) {
            document.body.removeChild(element);
        }
    }, delay);

    const createStar = position => {
        const star = document.createElement("span");
        const color = selectRandom(config.colors);
        
        star.className = "star";
        star.innerHTML = "✦"; // Star character
        
        star.style.left = px(position.x);
        star.style.top = px(position.y);
        star.style.fontSize = selectRandom(config.sizes);
        star.style.color = `rgb(${color})`;
        star.style.textShadow = `0px 0px 1.5rem rgb(${color} / 0.5)`;
        star.style.animationName = config.animations[count++ % 3];
        star.style.animationDuration = ms(config.starAnimationDuration);
        
        appendElement(star);
        removeElement(star, config.starAnimationDuration);
    };

    const createGlowPoint = position => {
        const glow = document.createElement("div");
        glow.className = "glow-point";
        glow.style.left = px(position.x);
        glow.style.top = px(position.y);
        appendElement(glow);
        removeElement(glow, config.glowDuration);
    };

    const determinePointQuantity = distance => Math.max(
        Math.floor(distance / config.maximumGlowPointSpacing),
        1
    );

    const createGlow = (last, current) => {
        const distance = calcDistance(last, current);
        const quantity = determinePointQuantity(distance);
        
        const dx = (current.x - last.x) / quantity;
        const dy = (current.y - last.y) / quantity;
        
        Array.from(Array(quantity)).forEach((_, index) => { 
            const x = last.x + dx * index;
            const y = last.y + dy * index;
            createGlowPoint({ x, y });
        });
    };

    const updateLastStar = position => {
        last.starTimestamp = new Date().getTime();
        last.starPosition = position;
    };

    const updateLastMousePosition = position => last.mousePosition = position;

    const adjustLastMousePosition = position => {
        if(last.mousePosition.x === 0 && last.mousePosition.y === 0) {
            last.mousePosition = position;
        }
    };

    const handleOnMove = e => {
        const mousePosition = { x: e.clientX, y: e.clientY };
        adjustLastMousePosition(mousePosition);
        
        const now = new Date().getTime();
        const hasMovedFarEnough = calcDistance(last.starPosition, mousePosition) >= config.minimumDistanceBetweenStars;
        const hasBeenLongEnough = calcElapsedTime(last.starTimestamp, now) > config.minimumTimeBetweenStars;
        
        if(hasMovedFarEnough || hasBeenLongEnough) {
            createStar(mousePosition);
            updateLastStar(mousePosition);
        }
        
        createGlow(last.mousePosition, mousePosition);
        updateLastMousePosition(mousePosition);
    };

    // Only enable mouse trail on hero section
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        heroSection.addEventListener('mousemove', handleOnMove);
        heroSection.addEventListener('touchmove', e => handleOnMove(e.touches[0]));
        heroSection.addEventListener('mouseleave', () => updateLastMousePosition(originPosition));
    }
}

// Performance monitoring
window.addEventListener('load', function() {
    const loadTime = performance.now();
    console.log(`%cPage loaded in ${Math.round(loadTime)}ms`, 'color: #667eea;');
});

// Service Worker registration (for PWA capabilities)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful');
            })
            .catch(function(err) {
                console.log('ServiceWorker registration failed');
            });
    });
}
