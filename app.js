/**
 * G-Flo Civils Suppliers - Interactive Javascript Logic
 * Hand-tailored UX improvements and form handling
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- Mobile Menu Toggle ---
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    const navItems = document.querySelectorAll('.nav-item');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('active');
            navLinks.classList.toggle('active');
            // Toggle body scroll when menu is open
            document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
        });

        // Close menu when clicking nav items
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                mobileMenuBtn.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // --- Active Link Highlight on Scroll (ScrollSpy) ---
    const sections = document.querySelectorAll('section[id]');
    
    function highlightNavigation() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120; // offset header height + breathing room
            const sectionId = current.getAttribute('id');
            
            // Find corresponding link
            const correspondingLink = document.querySelector(`.nav-links a[href*=${sectionId}]`);
            
            if (correspondingLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navItems.forEach(item => item.classList.remove('active'));
                    correspondingLink.classList.add('active');
                }
            }
        });
    }
    
    window.addEventListener('scroll', highlightNavigation);

    // --- Header Background opacity tweak on scroll ---
    const header = document.querySelector('.main-header');
    
    function checkHeaderBackground() {
        if (window.scrollY > 50) {
            header.style.backgroundColor = 'rgba(15, 23, 42, 0.9)';
            header.style.boxShadow = 'var(--shadow-lg)';
        } else {
            header.style.backgroundColor = 'var(--clr-glass-bg)';
            header.style.boxShadow = 'none';
        }
    }
    
    window.addEventListener('scroll', checkHeaderBackground);
    checkHeaderBackground(); // Run on startup too

    // --- Contact Form Interception & Feedback Mock ---
    const quoteForm = document.getElementById('quoteForm');
    const formFeedback = document.getElementById('formFeedback');

    if (quoteForm && formFeedback) {
        quoteForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Stop standard redirect

            // Retrieve form fields
            const submitBtn = quoteForm.querySelector('button[type="submit"]');
            const originalBtnContent = submitBtn.innerHTML;
            
            // Visual loading state
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Requesting Quote <i class="fa-solid fa-circle-notch fa-spin"></i>';
            formFeedback.classList.add('hidden');
            formFeedback.className = 'form-feedback';

            // Simulate server network latency
            setTimeout(() => {
                // Mock success message
                formFeedback.innerHTML = '<strong>Success!</strong> Your inquiry has been sent to Gary Potgieter and team. We will get back to you shortly.';
                formFeedback.classList.add('success');
                formFeedback.classList.remove('hidden');

                // Reset button and form fields
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnContent;
                quoteForm.reset();

                // Smooth scroll to feedback message if on mobile
                formFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 1500);
        });
    }

    // --- Smooth Scroll for Anchor Links (Backup just in case CSS smooth scroll isn't supported) ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                
                const headerOffset = 100;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});
