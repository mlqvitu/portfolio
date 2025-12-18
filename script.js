// CAROUSEL

const slides = document.querySelectorAll('.slide');
let currentIndex = 0;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
  });
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % slides.length;
  showSlide(currentIndex);
}

// Auto play
let carouselInterval = setInterval(nextSlide, 5000);

// Pause on hover (UX)
const carousel = document.querySelector('.carousel');

carousel.addEventListener('mouseenter', () => {
  clearInterval(carouselInterval);
});

carousel.addEventListener('mouseleave', () => {
  carouselInterval = setInterval(nextSlide, 5000);
});

// Scroll Reveal

const cards = document.querySelectorAll('.card');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.2 }
);

cards.forEach(card => {
  observer.observe(card);
});

//  About scroll animation

const aboutContent = document.querySelector('.about-content');

const aboutObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.3 }
);

aboutObserver.observe(aboutContent);


// Indicadores (DOTS) 

const indicatorsContainer = document.createElement('div');
indicatorsContainer.classList.add('carousel-indicators');
carousel.appendChild(indicatorsContainer);

slides.forEach((_, index) => {
  const dot = document.createElement('button');
  dot.classList.add('indicator');
  if (index === 0) dot.classList.add('active');

  dot.addEventListener('click', () => {
    currentIndex = index;
    showSlide(currentIndex);
    updateIndicators();
  });

  indicatorsContainer.appendChild(dot);
});

function updateIndicators() {
  document.querySelectorAll('.indicator').forEach((dot, i) => {
    dot.classList.toggle('active', i === currentIndex);
  });
}

// Atualiza indicadores junto com o autoplay
const originalNextSlide = nextSlide;
setInterval(() => {
  originalNextSlide();
  updateIndicators();
}, 5000);


