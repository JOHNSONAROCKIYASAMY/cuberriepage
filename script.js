document.addEventListener('scroll', function() {
    const scrollPosition = window.pageYOffset;
    const zoomBackground = document.querySelector('.zoom-background');
    
    // Increase the background size based on the scroll position
    const zoomFactor = 1 + scrollPosition / 3000;
    zoomBackground.style.backgroundSize = `${100 * zoomFactor}%`;
});



document.addEventListener("DOMContentLoaded", function () {
    const content1 = document.querySelector('.content1');
    const cards = document.querySelectorAll('.card');

    // Observer for left content
    const observerContent1 = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observerContent1.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    observerContent1.observe(content1);

    // Observer for right content cards
    const observerCards = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observerCards.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => observerCards.observe(card));
});




document.addEventListener("DOMContentLoaded", function () {
    const cards = document.querySelectorAll('.card');

    // Observer for cards
    const observerCards = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observerCards.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => observerCards.observe(card));
});



