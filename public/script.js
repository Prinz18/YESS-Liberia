// Daily Growth Tips Rotation
const growthTips = [
    "A true leader creates a safe space for others to grow and succeed.",
    "Small positive changes every day lead to big results in the future.",
    "Education is your most powerful tool to change your world.",
    "Health is wealth—clean hands and a clean mind are your best defense.",
    "Leading change starts with leading yourself with integrity.",
    "Your potential is endless when you stay focused and drug-free.",
    "Responsibility is the foundation of future leadership.",
    "Community strength comes from individual commitment to a safe society.",
    "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    "Believe in the power of your voice to inspire and lead your peers."
];

function rotateTip() {
    const tipEl = document.getElementById('daily-tip');
    if (tipEl) {
        const randomIndex = Math.floor(Math.random() * growthTips.length);
        tipEl.innerText = `"${growthTips[randomIndex]}"`;
    }
}

// Initialize when DOM is fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    rotateTip();
    
    // 1. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled', 'shadow-sm');
        } else {
            navbar.classList.remove('scrolled', 'shadow-sm');
        }
    });

    // 2. Smooth Scrolling for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });

                // Close mobile menu if open
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                    bsCollapse.hide();
                }
            }
        });
    });

    // 3. Formspree Submission Handling
    const contactForm = document.querySelector('#contact form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            const url = contactForm.getAttribute('action');
            if (!url || url === 'YOUR_FORMSPREE_URL_HERE') {
                e.preventDefault();
                alert('Form submission is currently in demonstration mode. Please provide a valid Formspree URL in the code.');
                return;
            }

            e.preventDefault();
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerText;
            const data = new FormData(contactForm);

            submitBtn.disabled = true;
            submitBtn.innerText = 'Sending...';

            fetch(url, {
                method: 'POST',
                body: data,
                headers: {
                    'Accept': 'application/json'
                }
            }).then(response => {
                if (response.ok) {
                    alert('Thank you! Your message has been sent successfully.');
                    contactForm.reset();
                } else {
                    alert('Oops! There was a problem sending your message. Please try again.');
                }
            }).catch(error => {
                alert('Oops! There was a problem sending your message. Please try again.');
            }).finally(() => {
                submitBtn.disabled = false;
                submitBtn.innerText = originalText;
            });
        });
    }

    // 4. Reveal Animation on Scroll (Basic Implementation)
    const revealElements = document.querySelectorAll('.card, .section-padding h2, .gallery-item');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease-out';
        revealObserver.observe(el);
    });
});
