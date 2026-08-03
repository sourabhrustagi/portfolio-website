/**
 * Sourabh Rustagi - Portfolio Website JavaScript Logic
 */

document.addEventListener('DOMContentLoaded', () => {

    /* --------------------------------------------------------------------------
       1. Theme Toggle (Dark / Light Mode)
       -------------------------------------------------------------------------- */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // Check localStorage or system preference
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
    } else {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        htmlElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
    }

    themeToggleBtn?.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('portfolio-theme', newTheme);
    });

    /* --------------------------------------------------------------------------
       2. Mobile Menu Navigation
       -------------------------------------------------------------------------- */
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');

    mobileMenuBtn?.addEventListener('click', () => {
        navLinks?.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (icon) {
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-xmark');
        }
    });

    // Close menu when clicking link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks?.classList.remove('active');
            const icon = mobileMenuBtn?.querySelector('i');
            if (icon) {
                icon.classList.add('fa-bars');
                icon.classList.remove('fa-xmark');
            }
        });
    });

    /* --------------------------------------------------------------------------
       3. Active Navigation Link Scrollspy
       -------------------------------------------------------------------------- */
    const sections = document.querySelectorAll('section[id]');
    
    function scrollSpy() {
        const scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute('id');
            const navLink = document.querySelector(`.nav-links a[href*=${sectionId}]`);

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink?.classList.add('active');
            } else {
                navLink?.classList.remove('active');
            }
        });
    }
    window.addEventListener('scroll', scrollSpy);

    /* --------------------------------------------------------------------------
       4. Animated Metric Counter
       -------------------------------------------------------------------------- */
    const statNumbers = document.querySelectorAll('.stat-number');
    let animated = false;

    function animateCounters() {
        const statsSection = document.querySelector('.stats-bar-wrapper');
        if (!statsSection) return;

        const sectionPos = statsSection.getBoundingClientRect().top;
        const screenPos = window.innerHeight / 1.2;

        if (sectionPos < screenPos && !animated) {
            animated = true;
            statNumbers.forEach(counter => {
                const target = +counter.getAttribute('data-target');
                const duration = 1500; // ms
                const stepTime = 30;
                const steps = duration / stepTime;
                const increment = target / steps;
                let current = 0;

                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        counter.textContent = target;
                        clearInterval(timer);
                    } else {
                        counter.textContent = Math.ceil(current);
                    }
                }, stepTime);
            });
        }
    }
    window.addEventListener('scroll', animateCounters);
    animateCounters(); // Initial check

    /* --------------------------------------------------------------------------
       5. Project Filtering Tabs
       -------------------------------------------------------------------------- */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active from all
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const categories = card.getAttribute('data-category') || '';
                if (filterValue === 'all' || categories.includes(filterValue)) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    /* --------------------------------------------------------------------------
       6. Resume Modal Controls
       -------------------------------------------------------------------------- */
    const resumeModal = document.getElementById('resume-modal');
    const btnOpenResume = document.getElementById('btn-open-resume');
    const btnCloseResume = document.getElementById('btn-close-resume');
    const btnCloseResume2 = document.getElementById('btn-close-resume-2');

    btnOpenResume?.addEventListener('click', () => {
        resumeModal?.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    const closeModal = () => {
        resumeModal?.classList.remove('active');
        document.body.style.overflow = 'auto';
    };

    btnCloseResume?.addEventListener('click', closeModal);
    btnCloseResume2?.addEventListener('click', closeModal);

    resumeModal?.addEventListener('click', (e) => {
        if (e.target === resumeModal) {
            closeModal();
        }
    });

    /* --------------------------------------------------------------------------
       7. Contact Form Simulation & Toast Alert
       -------------------------------------------------------------------------- */
    const contactForm = document.getElementById('contact-form');
    const toast = document.getElementById('toast');

    contactForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Show Toast
        if (toast) {
            toast.classList.add('show');
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3500);
        }

        contactForm.reset();
    });

    /* --------------------------------------------------------------------------
       8. Update Current Year
       -------------------------------------------------------------------------- */
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});
