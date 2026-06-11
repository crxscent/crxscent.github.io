// burger menu
const burger = document.querySelector('.nav-burger');
if (burger) burger.addEventListener('click', () => document.querySelector('.nav').classList.toggle('open'));

// scroll reveal
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// subscribe form (plug your provider: Mailchimp / Buttondown / ConvertKit action URL)
const form = document.querySelector('.subscribe-form');
if (form) form.addEventListener('submit', (e) => {
  if (!form.getAttribute('action')) {
    e.preventDefault();
    const btn = form.querySelector('button');
    btn.textContent = 'SET FORM ACTION URL';
    setTimeout(() => btn.textContent = 'Subscribe', 2200);
  }
});
