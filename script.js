/* ============================================
   NAVBAR: scroll shadow shrink + active link
   ============================================ */
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id], header[id]');

function onScroll(){
  // shrink navbar shadow after scrolling a bit
  navbar.classList.toggle('scrolled', window.scrollY > 40);

  // highlight active section link
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 140;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ============================================
   MOBILE MENU
   ============================================ */
const navBurger = document.getElementById('navBurger');
const mobileMenu = document.getElementById('mobileMenu');

navBurger.addEventListener('click', () => {
  navBurger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    navBurger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

/* ============================================
   TYPEWRITER EFFECT
   ============================================ */
const typewriterEl = document.getElementById('typewriter');
const roles = ['Voice AI Engineer', 'Full-Stack Developer', 'Open-Source Contributor', 'Hackathon Builder'];
let roleIndex = 0;
let charIndex = 0;
let typingSpeed = 90;

function typeRole(){
  const current = roles[roleIndex];

  if (charIndex < current.length){
    typewriterEl.textContent += current.charAt(charIndex);
    charIndex++;
    setTimeout(typeRole, typingSpeed);
  } else {
    setTimeout(eraseRole, 1400);
  }
}

function eraseRole(){
  const current = typewriterEl.textContent;
  if (current.length > 0){
    typewriterEl.textContent = current.slice(0, -1);
    setTimeout(eraseRole, 40);
  } else {
    roleIndex = (roleIndex + 1) % roles.length;
    charIndex = 0;
    setTimeout(typeRole, 400);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  setTimeout(typeRole, 600);
});

/* ============================================
   SCROLL REVEAL (IntersectionObserver)
   ============================================ */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting){
      // small stagger for elements revealing together
      setTimeout(() => entry.target.classList.add('in-view'), i * 60);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

revealEls.forEach(el => revealObserver.observe(el));

/* ============================================
   SMOOTH SCROLL for in-page anchor links
   ============================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e){
    const targetId = this.getAttribute('href');
    if (targetId.length > 1){
      const target = document.querySelector(targetId);
      if (target){
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});