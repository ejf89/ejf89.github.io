// Portfolio site interactions
console.log('Portfolio site loaded');

// Smooth scrolling for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Add subtle parallax effect to hero image on scroll
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector('.hero-image');
    if (heroImage) {
        heroImage.style.transform = `translateY(${scrolled * 0.2}px)`;
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const copyButton = document.querySelector('.copy-email');
    const feedback = document.querySelector('.copy-feedback');
    let feedbackTimeout = null;

    if (copyButton && feedback) {
        copyButton.addEventListener('click', async () => {
            const email = copyButton.dataset.email;
            if (!email) {
                return;
            }

            let message = '';
            let isError = false;

            if (navigator.clipboard && navigator.clipboard.writeText) {
                try {
                    await navigator.clipboard.writeText(email);
                    message = 'Email copied';
                } catch (err) {
                    console.error('Clipboard copy failed', err);
                    message = `Copy unavailable—feel free to paste manually: ${email}`;
                    isError = true;
                }
            } else {
                message = `Copy unavailable—feel free to paste manually: ${email}`;
                isError = true;
            }

            if (feedbackTimeout) {
                clearTimeout(feedbackTimeout);
            }

            feedback.textContent = message;
            feedback.classList.remove('error', 'show');

            if (isError) {
                feedback.classList.add('error');
            }

            requestAnimationFrame(() => feedback.classList.add('show'));

            feedbackTimeout = setTimeout(() => {
                feedback.classList.remove('show');
                feedbackTimeout = setTimeout(() => {
                    feedback.textContent = '';
                    feedback.classList.remove('error');
                }, 200);
            }, isError ? 4000 : 2500);
        });
    }
});