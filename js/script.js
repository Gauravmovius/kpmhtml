// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const mainNav = document.getElementById('mainNav');
hamburger.addEventListener('click', () => {
  mainNav.classList.toggle('open');
});
mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => mainNav.classList.remove('open'));
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Scroll reveal animation
const animatedEls = document.querySelectorAll('[data-animate]');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
animatedEls.forEach(el => observer.observe(el));

// Amenities grid (rendered via JS to keep markup lean)
const amenities = [
  { name: '24/7 Front Desk', icon: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 4v5l3 3' },
  { name: 'High-Speed Wi-Fi', icon: 'M2 8.5a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0M8.5 15.5a6 6 0 0 1 7 0M12 19h.01' },
  { name: 'Power Backup', icon: 'M13 2 4 14h6l-1 8 9-12h-6z' },
  { name: 'Medical Assistance', icon: 'M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6C19 16.5 12 21 12 21z' },
  { name: 'CCTV Surveillance', icon: 'M3 7h14v10H3zM17 10l4-2v8l-4-2' },
  { name: 'Hot Food', icon: 'M6 3v6a3 3 0 0 0 3 3h0a3 3 0 0 0 3-3V3M18 3v18M6 12v9' },
  { name: 'Hot Water', icon: 'M12 2c1.5 3-2 4.5-2 7.5A4 4 0 0 0 12 14a4 4 0 0 0 2-7.5C13 4 12.5 3 12 2z' },
  { name: 'Locker Facility', icon: 'M4 4h16v16H4zM12 12v4M9 8h6' },
  { name: 'Security Guards', icon: 'M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5z' },
  { name: 'Housekeeping & Laundry Support', icon: 'M4 4h16v16H4zM8 4v16M16 4v16' }
];
const grid = document.getElementById('amenityGrid');
if (grid) {
  grid.innerHTML = amenities.map(a => `
    <div class="amenity-card" data-animate>
      <svg class="icon" viewBox="0 0 24 24"><path d="${a.icon}"/></svg>
      <span>${a.name}</span>
    </div>
  `).join('');
  grid.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));
}

// Sticky header shrink on scroll
const header = document.getElementById('siteHeader');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) header.style.boxShadow = '0 4px 20px rgba(17,24,63,0.08)';
  else header.style.boxShadow = 'none';
});
