// Initialize EmailJS with your public key
(function(){
    emailjs.init("SE2Z0Sg_thBslXzYH"); // Your EmailJS public key
})();

// Typing effect
const typedTextSpan = document.querySelector('.typed-text');
const textArray = [
    'Full-Stack Web Engineer',
    'Flutter & Cross-Platform Mobile Developer',
    'Custom API & Dashboard Architect'
];
let textArrayIndex = 0;
let charIndex = 0;

function type() {
    if (!typedTextSpan) return;
    if (charIndex < textArray[textArrayIndex].length) {
        typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, 90);
    } else {
        setTimeout(erase, 2000);
    }
}

function erase() {
    if (!typedTextSpan) return;
    if (charIndex > 0) {
        typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, 45);
    } else {
        textArrayIndex++;
        if (textArrayIndex >= textArray.length) textArrayIndex = 0;
        setTimeout(type, 800);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(type, 1000);
});

// Particles effect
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
            value: '#ffffff'
        },
        shape: {
            type: 'circle'
        },
        opacity: {
            value: 0.5,
            random: false
        },
        size: {
            value: 3,
            random: true
        },
        line_linked: {
            enable: true,
            distance: 150,
            color: '#ffffff',
            opacity: 0.4,
            width: 1
        },
        move: {
            enable: true,
            speed: 2,
            direction: 'none',
            random: false,
            straight: false,
            out_mode: 'out',
            bounce: false
        }
    },
    interactivity: {
        detect_on: 'canvas',
        events: {
            onhover: {
                enable: true,
                mode: 'grab'
            },
            onclick: {
                enable: true,
                mode: 'push'
            },
            resize: true
        },
        modes: {
            grab: {
                distance: 140,
                line_linked: {
                    opacity: 1
                }
            },
            push: {
                particles_nb: 4
            }
        }
    },
    retina_detect: true
});

// Custom cursor
const cursor = document.createElement('div');
cursor.classList.add('custom-cursor');
document.body.appendChild(cursor);

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// Scroll reveal animation
const reveal = () => {
    const reveals = document.querySelectorAll('.reveal');

    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('active');
        }
    });
};

window.addEventListener('scroll', reveal);
window.addEventListener('load', reveal);
document.addEventListener('DOMContentLoaded', reveal);

// Smooth scrolling for navigation links with navbar offset
document.querySelectorAll('a[href^="#"], a[href*="index.html#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (!href) return;
        const hashIndex = href.indexOf('#');
        if (hashIndex === -1) return;
        const hash = href.substring(hashIndex);
        if (!hash || hash === '#' || hash === '#!') return;

        // Support #hero alias targeting #home
        const targetSelector = (hash === '#hero') ? '#home' : hash;
        const target = document.querySelector(targetSelector);
        if (target) {
            e.preventDefault();
            const navHeight = document.querySelector('.navbar')?.offsetHeight || 75;
            const targetPos = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
            window.scrollTo({
                top: targetPos,
                behavior: 'smooth'
            });

            // Close mobile navbar dropdown if open
            const navCollapse = document.getElementById('navbarNav');
            if (navCollapse && navCollapse.classList.contains('show') && window.bootstrap) {
                const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
                if (bsCollapse) bsCollapse.hide();
            }
        }
    });
});

// Active navigation link highlighting (ScrollSpy)
const updateNav = () => {
    const navLinks = document.querySelectorAll('.modern-navbar .nav-link');
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;

    // Bottom of page detection (activates contact link)
    if (window.pageYOffset + windowHeight >= documentHeight - 60) {
        navLinks.forEach(link => {
            const href = link.getAttribute('href') || '';
            const hash = href.includes('#') ? href.split('#')[1] : href;
            link.classList.toggle('active', hash === 'contact');
        });
        return;
    }

    const sectionIds = ['home', 'services', 'skills', 'projects', 'about', 'experience', 'contact'];
    let current = 'home';

    sectionIds.forEach(id => {
        const section = document.getElementById(id);
        if (section) {
            const top = section.offsetTop - 110;
            const height = section.offsetHeight;
            if (window.pageYOffset >= top && window.pageYOffset < top + height) {
                current = id;
            }
        }
    });

    navLinks.forEach(link => {
        const href = link.getAttribute('href') || '';
        const hash = href.includes('#') ? href.split('#')[1] : href;
        // Support home / hero matching
        const isMatch = (hash === current) || (current === 'home' && (hash === 'home' || hash === 'hero'));
        link.classList.toggle('active', isMatch);
    });
};

window.addEventListener('scroll', updateNav, { passive: true });
window.addEventListener('resize', updateNav, { passive: true });
window.addEventListener('load', updateNav);
document.addEventListener('DOMContentLoaded', updateNav);

// Circular Progress Animation for Skills Gauges
const animateCircularProgress = () => {
    const circles = document.querySelectorAll('.skill-circle');
    if (!circles.length) return;

    const width = window.innerWidth;
    let circleRadius, svgSize, strokeWidth;

    if (width <= 360) {
        circleRadius = 28;
        svgSize = 70;
        strokeWidth = 4;
    } else if (width <= 480) {
        circleRadius = 32;
        svgSize = 80;
        strokeWidth = 5;
    } else if (width <= 768) {
        circleRadius = 38;
        svgSize = 95;
        strokeWidth = 6;
    } else if (width <= 991) {
        circleRadius = 42;
        svgSize = 105;
        strokeWidth = 6;
    } else {
        circleRadius = 48;
        svgSize = 120;
        strokeWidth = 7;
    }

    circles.forEach(circle => {
        const percentage = parseFloat(circle.getAttribute('data-percentage')) || 0;
        const circumference = 2 * Math.PI * circleRadius;
        const offset = circumference - (percentage / 100) * circumference;

        let svg = circle.querySelector('svg');
        let path;

        if (!svg) {
            svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            path = document.createElementNS('http://www.w3.org/2000/svg', 'circle');

            const centerPoint = svgSize / 2;

            svg.setAttribute('width', svgSize);
            svg.setAttribute('height', svgSize);
            svg.style.position = 'absolute';
            svg.style.top = '0';
            svg.style.left = '0';
            svg.style.transform = 'rotate(-90deg)';
            svg.style.zIndex = '2';
            svg.style.pointerEvents = 'none';

            path.setAttribute('cx', centerPoint);
            path.setAttribute('cy', centerPoint);
            path.setAttribute('r', circleRadius);
            path.setAttribute('fill', 'none');
            path.setAttribute('stroke', '#00f2fe');
            path.setAttribute('stroke-width', strokeWidth);
            path.setAttribute('stroke-linecap', 'round');
            path.style.strokeDasharray = circumference;
            path.style.strokeDashoffset = circumference;
            path.style.transition = 'stroke-dashoffset 1.4s cubic-bezier(0.4, 0, 0.2, 1)';
            path.style.filter = 'drop-shadow(0 0 6px rgba(0, 242, 254, 0.7))';

            svg.appendChild(path);
            const progressContainer = circle.querySelector('.circle-progress');
            if (progressContainer) {
                progressContainer.appendChild(svg);
            }

            setTimeout(() => {
                path.style.strokeDashoffset = offset;
            }, 120);
        } else {
            path = svg.querySelector('circle');
            if (path) {
                path.style.strokeDashoffset = offset;
            }
        }
    });
};

// Linear Progress Bar Animation for Skills Cards
const animateSkillProgressBars = () => {
    const progressBars = document.querySelectorAll('.skill-card .skill-progress');
    progressBars.forEach(container => {
        const progress = parseFloat(container.getAttribute('data-progress')) || 0;
        const bar = container.querySelector('.progress-bar');
        if (bar) {
            bar.style.transform = `scaleX(${progress / 100})`;
        }
    });
};

// Observer for Skills animations
const observeSkills = () => {
    const skillsSection = document.getElementById('skills');
    if (!skillsSection) return;

    if (!('IntersectionObserver' in window)) {
        animateCircularProgress();
        animateSkillProgressBars();
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCircularProgress();
                animateSkillProgressBars();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    observer.observe(skillsSection);
};

document.addEventListener('DOMContentLoaded', () => {
    observeSkills();
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            document.querySelectorAll('.circle-progress svg').forEach(s => s.remove());
            animateCircularProgress();
        }, 200);
    });
});

// Newsletter form handling
document.querySelector('.newsletter-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const emailInput = this.querySelector('input[type="email"]');
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalContent = submitBtn.innerHTML;

    if (emailInput.value) {
        // Show loading state
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';

        // Simulate API call
        setTimeout(() => {
            submitBtn.innerHTML = '<i class="fas fa-check"></i>';
            submitBtn.style.background = '#28a745';
            emailInput.value = '';

            // Reset button after delay
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalContent;
                submitBtn.style.background = '';
            }, 2000);
        }, 1500);
    }
});

// Enhanced contact form handling
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const inputs = contactForm.querySelectorAll('.form-control');

    // Add focus effects to form inputs
    inputs.forEach(input => {
        input.addEventListener('focus', function () {
            this.parentElement.classList.add('input-focused');
        });

        input.addEventListener('blur', function () {
            if (!this.value) {
                this.parentElement.classList.remove('input-focused');
            }
        });
    });

    // Form submission handling
    contactForm.addEventListener('submit', async function (e) {
        e.preventDefault();

        // Validate form
        if (!this.checkValidity()) {
            this.classList.add('was-validated');
            return;
        }

        // Show loading state
        const originalContent = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
            <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
            Sending...
        `;

        try {
            // Get form data
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData.entries());
            
            // Send email using EmailJS with your credentials
            const templateParams = {
                from_name: data.name,
                from_email: data.email,
                subject: data.subject,
                message: data.message,
                to_email: 'shabbeerumer@gmail.com' // Your email address
            };

            // Using your EmailJS service and template IDs
            const response = await emailjs.send('service_c97owwc', 'template_6bpcer3', templateParams);
            
            // Show success message
            showNotification('Message sent successfully! I will get back to you soon.', 'success');

            // Reset form
            this.reset();
            this.classList.remove('was-validated');
            inputs.forEach(input => {
                input.parentElement.classList.remove('input-focused');
            });

        } catch (error) {
            console.error('Email sending failed:', error);
            // Show error message
            showNotification('Failed to send message. Please try again or contact me directly at shabbeerumer@gmail.com', 'error');
        } finally {
            // Reset button state
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalContent;
        }
    });
}

// Notification system
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;

    document.body.appendChild(notification);

    // Trigger animation
    setTimeout(() => notification.classList.add('show'), 10);

    // Remove notification after delay
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Contact info items animation
document.querySelectorAll('.contact-info-item').forEach(item => {
    item.addEventListener('mouseenter', function () {
        const icon = this.querySelector('.icon-box');
        const iconInner = this.querySelector('.icon-box i');

        icon.style.transform = 'rotate(0deg)';
        iconInner.style.transform = 'rotate(0deg)';
    });

    item.addEventListener('mouseleave', function () {
        const icon = this.querySelector('.icon-box');
        const iconInner = this.querySelector('.icon-box i');

        icon.style.transform = 'rotate(45deg)';
        iconInner.style.transform = 'rotate(-45deg)';
    });
});

// Social links hover effect
document.querySelectorAll('.social-links a').forEach(link => {
    link.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-5px)';
    });

    link.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0)';
    });
});

// Add CSS for notifications
const style = document.createElement('style');
style.textContent = `
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        background: var(--card-bg);
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        display: flex;
        align-items: center;
        gap: 10px;
        transform: translateX(120%);
        transition: transform 0.3s ease;
        z-index: 9999;
    }

    .notification.show {
        transform: translateX(0);
    }

    .notification i {
        font-size: 1.2rem;
    }

    .notification-success {
        border-left: 4px solid #28a745;
    }

    .notification-success i {
        color: #28a745;
    }

    .notification-error {
        border-left: 4px solid #dc3545;
    }

    .notification-error i {
        color: #dc3545;
    }
`;
document.head.appendChild(style);

// Footer links hover animation
document.querySelectorAll('.footer-links ul li a').forEach(link => {
    link.addEventListener('mouseenter', function () {
        this.style.transform = 'translateX(10px)';
    });

    link.addEventListener('mouseleave', function () {
        this.style.transform = 'translateX(0)';
    });
});

// Add data-text attribute to section titles for background effect
document.querySelectorAll('.section-title').forEach(title => {
    title.setAttribute('data-text', title.textContent);
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero-section');
    const scrolled = window.pageYOffset;
    hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
});

// Project image hover effect
document.querySelectorAll('.project-card').forEach(card => {
    const img = card.querySelector('.project-img');

    card.addEventListener('mouseenter', () => {
        img.style.transform = 'scale(1.1)';
    });

    card.addEventListener('mouseleave', () => {
        img.style.transform = 'scale(1)';
    });
});

// Animate skill progress bars when in view
const animateSkills = () => {
    const skillCards = document.querySelectorAll('.skill-card');

    skillCards.forEach(card => {
        const progressBars = card.querySelectorAll('.progress-bar');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    progressBars.forEach(bar => {
                        const width = bar.getAttribute('aria-valuenow') + '%';
                        bar.style.width = width;
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(card);
    });
};

// Animate stats counter
const animateStats = () => {
    const stats = document.querySelectorAll('.stat-info h4');

    stats.forEach(stat => {
        const target = parseInt(stat.textContent);
        let current = 0;
        const increment = target / 50; // Adjust speed of counting

        const updateCount = () => {
            if (current < target) {
                current += increment;
                stat.textContent = Math.ceil(current) + (stat.textContent.includes('+') ? '+' : '');
                requestAnimationFrame(updateCount);
            } else {
                stat.textContent = target + (stat.textContent.includes('+') ? '+' : '');
            }
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCount();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(stat);
    });
};

// Initialize animations
document.addEventListener('DOMContentLoaded', () => {
    animateSkills();
    animateStats();
});

// Experience tabs functionality
document.addEventListener('DOMContentLoaded', () => {
    const expTabs = document.querySelectorAll('.exp-tab');
    const expContents = document.querySelectorAll('.exp-content');

    expTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs and contents
            expTabs.forEach(t => t.classList.remove('active'));
            expContents.forEach(c => c.classList.remove('active'));

            // Add active class to clicked tab and corresponding content
            tab.classList.add('active');
            const target = tab.getAttribute('data-target');
            document.getElementById(target).classList.add('active');
        });
    });
});

// Project filtering (Homepage & Showcase)
const filterButtons = document.querySelectorAll('.project-filter-pill, .filter-btn');
const projectItems = document.querySelectorAll('.featured-project-card-col, .project-item');

if (filterButtons.length && projectItems.length) {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            projectItems.forEach(item => {
                const matches = filterValue === '*' || filterValue === 'all' || 
                    (filterValue.startsWith('.') ? item.matches(filterValue) : item.classList.contains(filterValue));

                if (matches) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.classList.add('show');
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    item.classList.remove('show');
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(15px)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 250);
                }
            });
        });
    });

    // Initialize all project items
    window.addEventListener('load', () => {
        projectItems.forEach(item => {
            item.classList.add('show');
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        });
    });
}