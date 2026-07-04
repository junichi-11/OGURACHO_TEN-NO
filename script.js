const planData = {
  1: { src: 'assets/plan_1f.jpg', alt: '1階平面図', caption: '1階：44.20㎡・46.17㎡・57.50㎡' },
  2: { src: 'assets/plan_2f.jpg', alt: '2階平面図', caption: '2階：44.20㎡・46.17㎡・57.50㎡' },
  3: { src: 'assets/plan_3f.jpg', alt: '3階平面図', caption: '3階：42.34㎡・46.17㎡・56.05㎡' }
};

document.querySelectorAll('[data-plan-tabs]').forEach((tabs) => {
  const image = tabs.querySelector('#planImage');
  const caption = tabs.querySelector('#planCaption');
  tabs.querySelectorAll('[data-plan]').forEach((button) => {
    button.addEventListener('click', () => {
      const key = button.dataset.plan;
      const data = planData[key];
      if (!data || button.classList.contains('active')) return;
      tabs.querySelectorAll('[data-plan]').forEach((b) => {
        b.classList.toggle('active', b === button);
        b.setAttribute('aria-selected', b === button ? 'true' : 'false');
      });
      image.classList.add('is-switching');
      window.setTimeout(() => {
        image.src = data.src;
        image.alt = data.alt;
        caption.textContent = data.caption;
        image.classList.remove('is-switching');
      }, 220);
    });
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll('.reveal, .reveal-stagger').forEach((el) => observer.observe(el));

const nav = document.querySelector('.nav');
const heroImg = document.querySelector('.hero-img');
window.addEventListener('scroll', () => {
  const y = window.scrollY || 0;
  nav?.classList.toggle('is-scrolled', y > 60);
  if (heroImg && y < window.innerHeight) {
    heroImg.style.transform = `scale(${1.015 + y * 0.00004}) translate3d(${-1.2 + y * 0.002}%, ${1 + y * 0.003}%, 0)`;
  }
}, { passive: true });
