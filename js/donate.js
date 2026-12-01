window.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('loaded');
});

window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    updateCustomScrollbar();
});

const amountInput = document.getElementById('amount-input');
const summaryPrice = document.getElementById('summary-price');

if (amountInput && summaryPrice) {
    amountInput.addEventListener('input', (e) => {
        summaryPrice.textContent = e.target.value || 0;
    });
}

const burgerBtn = document.getElementById('burgerBtn');
const mainNav = document.getElementById('mainNav');

if (burgerBtn && mainNav) {
    burgerBtn.addEventListener('click', function () {
        this.classList.toggle('active');
        mainNav.classList.toggle('active');
        if (mainNav.classList.contains('active')) {
            document.body.classList.add('menu-open');
        } else {
            document.body.classList.remove('menu-open');
        }
    });

    const navLinks = document.querySelectorAll('#mainNav a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            burgerBtn.classList.remove('active');
            mainNav.classList.remove('active');
            document.body.classList.remove('menu-open');
        });
    });

    document.addEventListener('click', function (event) {
        const isClickInsideNav = mainNav.contains(event.target);
        const isClickOnBurger = burgerBtn.contains(event.target);

        if (!isClickInsideNav && !isClickOnBurger && mainNav.classList.contains('active')) {
            burgerBtn.classList.remove('active');
            mainNav.classList.remove('active');
            document.body.classList.remove('menu-open');
        }
    });
}

const revealElements = document.querySelectorAll(
    '.news-card, .media-item, .media-info, .hero, .footer, .header'
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
});

const updateCustomScrollbar = () => {
    const thumb = document.querySelector('.custom-scrollbar__thumb');
    if (!thumb) return;

    const scrollHeight = document.documentElement.scrollHeight;
    const viewportHeight = window.innerHeight;
    const maxScroll = scrollHeight - viewportHeight;

    if (maxScroll <= 0) {
        thumb.style.display = 'none';
        return;
    }

    thumb.style.display = 'block';

    const thumbHeight = Math.max(42, viewportHeight * (viewportHeight / scrollHeight));
    const maxThumbTop = viewportHeight - thumbHeight;
    const thumbTop = (window.scrollY / maxScroll) * maxThumbTop;

    thumb.style.height = `${thumbHeight}px`;
    thumb.style.transform = `translateY(${thumbTop}px)`;
};

window.addEventListener('scroll', updateCustomScrollbar, { passive: true });
window.addEventListener('resize', updateCustomScrollbar);
updateCustomScrollbar();
