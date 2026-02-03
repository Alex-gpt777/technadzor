document.addEventListener('DOMContentLoaded', () => {
    // 1. Fullpage Navigation with Wheel for smoother control if needed
    // However, CSS scroll-snap does most of the heavy lifting.
    // We can add a simple observer to trigger some entry animations.
    
    const sections = document.querySelectorAll('section');
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Could update navigation indicators here
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    // 2. Form Submission Handling
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Collect form data
            const name = contactForm.querySelector('input[type="text"]').value;
            const phone = contactForm.querySelector('input[type="tel"]').value;
            
            // Simulate submission
            const submitBtn = contactForm.querySelector('button');
            const originalText = submitBtn.innerText;
            
            submitBtn.disabled = true;
            submitBtn.innerText = 'ОТПРАВЛЯЕМ...';
            
            setTimeout(() => {
                alert(`Спасибо, ${name}! Ваша заявка принята. Я свяжусь с вами в ближайшее время.`);
                submitBtn.innerText = 'ОТПРАВЛЕНО';
                contactForm.reset();
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerText = originalText;
                }, 3000);
            }, 1000);
        });
    }

    // 3. Smooth scroll for internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
