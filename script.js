// Mobile nav
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
toggle?.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', open);
});
links?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  links.classList.remove('open');
  toggle.classList.remove('open');
}));

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Booking form (mailto handoff)
const form = document.getElementById('bookingForm');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const msg = form.querySelector('.form-msg');
  const data = Object.fromEntries(new FormData(form));
  if (!data.name || !data.email || !data.checkin || !data.checkout) {
    msg.textContent = 'Please fill in all required fields.';
    msg.style.color = '#a33';
    return;
  }
  const body = `Name: ${data.name}%0AEmail: ${data.email}%0ACheck-in: ${data.checkin}%0ACheck-out: ${data.checkout}%0AGuests: ${data.guests}%0A%0A${encodeURIComponent(data.message || '')}`;
  window.location.href = `mailto:hello@altierra.ph?subject=Booking%20Inquiry%20-%20${encodeURIComponent(data.name)}&body=${body}`;
  msg.style.color = '';
  msg.textContent = 'Opening your email app to send the inquiry…';
  form.reset();
});

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      en.target.style.opacity = 1;
      en.target.style.transform = 'none';
      io.unobserve(en.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.section, .card, .frame').forEach(el => {
  el.style.opacity = 0;
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity .8s ease, transform .8s ease';
  io.observe(el);
});
