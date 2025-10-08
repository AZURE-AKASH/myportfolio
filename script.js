// Smooth Scroll Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Mobile Navigation Toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
  });
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Intersection Observer for section animations
const sections = document.querySelectorAll('.section');
const observerOptions = { threshold: 0.15, rootMargin: '0px 0px -100px 0px' };

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, observerOptions);

sections.forEach(section => { sectionObserver.observe(section); });

// Form submission
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const formData = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    subject: document.getElementById('subject').value,
    message: document.getElementById('message').value
  };

  // Show success message
  alert('Thank you for your message! I will get back to you soon.');

  // Reset form
  contactForm.reset();
});

// Add parallax effect to orbs
document.addEventListener('mousemove', (e) => {
  const orbs = document.querySelectorAll('.orb');
  const x = e.clientX / window.innerWidth;
  const y = e.clientY / window.innerHeight;

  orbs.forEach((orb, index) => {
    const speed = (index + 1) * 20;
    const xMove = (x - 0.5) * speed;
    const yMove = (y - 0.5) * speed;
    orb.style.transform = `translate(${xMove}px, ${yMove}px)`;
  });
});

// Skill card hover effect z-index fix
const skillCards = document.querySelectorAll('.skill-card');
skillCards.forEach(card => {
  card.addEventListener('mouseenter', function() { this.style.zIndex = '10'; });
  card.addEventListener('mouseleave', function() { this.style.zIndex = '1'; });
});

// Add subtle animation to tech badges
const techBadges = document.querySelectorAll('.tech-badge');
techBadges.forEach((badge, index) => {
  badge.style.animationDelay = `${index * 0.1}s`;
  badge.style.animation = 'fadeInUp 0.6s ease-out backwards';
});

// Profile picture tilt effect
const profilePic = document.querySelector('.profile-pic');
if (profilePic) {
  profilePic.addEventListener('mousemove', (e) => {
    const rect = profilePic.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;

    profilePic.style.transform = `translate(-50%, -50%) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
  });

  profilePic.addEventListener('mouseleave', () => {
    profilePic.style.transform = 'translate(-50%, -50%) rotateX(0) rotateY(0) scale(1)';
  });
}
