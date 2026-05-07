// Анимации при прокрутке
function initScrollAnimations() {
    const fadeElements = document.querySelectorAll('.game-card, .news-card, .review-card, .team-member');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, { threshold: 0.1 });

    fadeElements.forEach(el => observer.observe(el));
}
