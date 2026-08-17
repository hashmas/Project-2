const transitionLinks = document.querySelectorAll('[data-transition="true"]');
const transitionScreen = document.querySelector('.transition-screen');
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

revealElements.forEach((item) => revealObserver.observe(item));

transitionLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#')) return;
    if (link.target === '_blank') return;
    event.preventDefault();
    transitionScreen.classList.add('active');
    setTimeout(() => {
      window.location.href = href;
    }, 350);
  });
});

const galleryImages = document.querySelectorAll('.gallery-card img');
const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox?.querySelector('img');
const closeButton = document.querySelector('.lightbox-close');

galleryImages.forEach((image) => {
  image.addEventListener('click', () => {
    lightboxImage.src = image.src;
    lightbox.classList.add('active');
  });
});

closeButton?.addEventListener('click', () => {
  lightbox.classList.remove('active');
});

lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox) {
    lightbox.classList.remove('active');
  }
});
