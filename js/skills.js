// Initialize AOS
AOS.init({
    duration: 800,
    offset: 50,
    once: true
});

// Circular Progress Animation
const animateCircularProgress = () => {
    const circles = document.querySelectorAll('.skill-circle');

    // Granular responsive sizing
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

        // Check if SVG circle exists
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

            // Animate stroke offset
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

// Handle resize events for responsive behavior
const handleResize = () => {
    document.querySelectorAll('.circle-progress svg').forEach(svg => {
        svg.remove();
    });
    animateCircularProgress();
};

// Linear Progress Bar Animation
const animateProgressBars = () => {
    const progressBars = document.querySelectorAll('.skill-progress');

    progressBars.forEach(container => {
        const progress = parseFloat(container.getAttribute('data-progress')) || 0;
        const bar = container.querySelector('.progress-bar');
        if (bar) {
            bar.style.transform = `scaleX(${progress / 100})`;
        }
    });
};

// Scroll Observer for Progress Bars & Circles
const observeProgress = () => {
    if (!('IntersectionObserver' in window)) {
        animateProgressBars();
        animateCircularProgress();
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains('skill-progress') || entry.target.querySelector('.skill-progress')) {
                    animateProgressBars();
                }
                if (entry.target.classList.contains('skills-overview') || entry.target.closest('.skills-hero')) {
                    animateCircularProgress();
                }
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('.skill-card, .skills-overview, .skills-hero').forEach(element => {
        observer.observe(element);
    });
};

// Smooth In-Page Scrolling
const initSmoothScroll = () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (!href || href === '#' || href === '#!') return;

            try {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();

                    // Close mobile navbar dropdown if open
                    const navbarCollapse = document.querySelector('.navbar-collapse');
                    if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                        const toggler = document.querySelector('.navbar-toggler');
                        if (toggler) toggler.click();
                    }

                    const navbarHeight = document.querySelector('.modern-navbar')?.offsetHeight || 75;
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            } catch (err) {
                // If selector is invalid, fallback to normal browser behavior
            }
        });
    });
};

// Initialize on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
    animateCircularProgress();
    setTimeout(animateProgressBars, 300);
    observeProgress();
    initSmoothScroll();

    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(handleResize, 200);
    });
});
