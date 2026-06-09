// CDK Automotive Repairs - Script
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');
    
    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            const spans = mobileToggle.querySelectorAll('span');
            if (navLinks.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
            } else {
                spans.forEach(s => { s.style.transform = 'none'; s.style.opacity = '1'; });
            }
        });
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
                const spans = mobileToggle.querySelectorAll('span');
                spans.forEach(s => { s.style.transform = 'none'; s.style.opacity = '1'; });
            });
        });
    }
    
    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const offset = 130;
                    window.scrollTo({
                        top: target.getBoundingClientRect().top + window.pageYOffset - offset,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // Appointment form
    const appointmentForm = document.getElementById('appointmentForm');
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const btn = appointmentForm.querySelector('button[type="submit"]');
            const original = btn.textContent;
            btn.textContent = 'Appointment Requested!';
            btn.style.background = '#059669';
            btn.disabled = true;
            
            setTimeout(() => {
                alert('Thank you! CDK Automotive Repairs will contact you within one business day to confirm your appointment.');
                appointmentForm.reset();
                btn.textContent = original;
                btn.style.background = '';
                btn.disabled = false;
            }, 600);
        });
    }
    
    // Intersection animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.service-card, .why-item').forEach((el, i) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.5s ease ' + (i * 0.08) + 's, transform 0.5s ease ' + (i * 0.08) + 's';
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
    
    const style = document.createElement('style');
    style.textContent = '.animate-on-scroll.visible { opacity: 1 !important; transform: translateY(0) !important; }';
    document.head.appendChild(style);
});
