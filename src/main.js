import './style.css';

// Hero background slideshow
const hero = document.getElementById('hero-section');
const images = [
  '/images/MACROLEV-hero-background-1.jpg',
  '/images/MACROLEV-hero-background-2.jpg',
  '/images/MACROLEV-hero-background-3.jpg',
  '/images/MACROLEV-hero-background-4.jpg',
  '/images/MACROLEV-hero-background-5.jpg',
  '/images/MACROLEV-hero-background-6.jpg',
  '/images/MACROLEV-hero-background-7.jpg',
  '/images/MACROLEV-hero-background-8.jpg',
  '/images/MACROLEV-hero-background-9.jpg',
  '/images/MACROLEV-hero-background-10.jpg',
  '/images/MACROLEV-hero-background-11.jpg',
];
let currentImage = 0;

function changeBackground() {
  const img = new Image();
  img.src = images[currentImage];
  img.onload = () => {
    hero.style.backgroundImage = `url(${images[currentImage]})`;
    currentImage = (currentImage + 1) % images.length;
  };
}

setInterval(changeBackground, 5000);

// Slide-in animation using IntersectionObserver (performant alternative to scroll events)
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle('active', entry.isIntersecting);
    });
  },
  { threshold: 0.5 }
);

document.querySelectorAll('.slide-in').forEach((el) => observer.observe(el));
