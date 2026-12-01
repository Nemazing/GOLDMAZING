const burgerBtn = document.getElementById('burgerBtn');
const mainNav = document.querySelector('nav');

if (burgerBtn && mainNav) {
    burgerBtn.addEventListener('click', () => {
        burgerBtn.classList.toggle('active');
        mainNav.classList.toggle('active');
        document.body.classList.toggle('menu-open');
    });

    mainNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            burgerBtn.classList.remove('active');
            mainNav.classList.remove('active');
            document.body.classList.remove('menu-open');
        });
    });

    document.addEventListener('click', (e) => {
        if (!mainNav.contains(e.target) && !burgerBtn.contains(e.target)) {
            burgerBtn.classList.remove('active');
            mainNav.classList.remove('active');
            document.body.classList.remove('menu-open');
        }
    });
}

window.addEventListener('load', () => {
    document.body.classList.add('loaded');

    const elements = document.querySelectorAll(
        '.hero, .news, .media-section, .footer, .header'
    );

    elements.forEach((el, index) => {
        el.classList.add('fade-in');

        setTimeout(() => {
            el.classList.add('show');
        }, 150 * index);
    });
});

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
window.addEventListener('load', updateCustomScrollbar);
updateCustomScrollbar();

