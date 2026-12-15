// Жизнь как игра — интерактив

// Появление блоков при скролле
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal--in');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// Тень шапки при скролле
const header = document.getElementById('header');
const stickyCta = document.getElementById('stickyCta');

function onScroll() {
  header.classList.toggle('header--scrolled', window.scrollY > 24);
  // Липкая кнопка появляется после первого экрана и прячется у финального CTA
  const past = window.scrollY > window.innerHeight * 0.9;
  const nearBottom =
    window.innerHeight + window.scrollY >
    document.body.scrollHeight - window.innerHeight * 1.1;
  stickyCta.classList.toggle('sticky-cta--visible', past && !nearBottom);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Плавный скролл для якорей (с учётом фиксированной шапки)
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    const id = link.getAttribute('href');
    if (id.length < 2) return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 76;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// FAQ: закрывать остальные при открытии
document.querySelectorAll('.faq__item').forEach((item) => {
  item.addEventListener('toggle', () => {
    if (!item.open) return;
    document.querySelectorAll('.faq__item[open]').forEach((other) => {
      if (other !== item) other.open = false;
    });
  });
});

// Текущий год в футере
document.getElementById('year').textContent = new Date().getFullYear();
