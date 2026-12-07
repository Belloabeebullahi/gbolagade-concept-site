// Mobile navigation
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const allNavLinks = document.querySelectorAll('.nav-link');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
});

allNavLinks.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Reveal sections gently as they enter the viewport.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('is-visible'));
}

// Highlight the navigation item for the section currently in view.
const sections = document.querySelectorAll('main section[id]');
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        allNavLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach(section => sectionObserver.observe(section));
}

// Contact form validation. Replace the email address below with your real business email.
const CONTACT_EMAIL = 'belloabeebullahig@gmail.com';
const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');

function setFieldError(field, message) {
  const wrapper = field.closest('.form-row');
  wrapper.classList.toggle('invalid', Boolean(message));
  wrapper.querySelector('.error-message').textContent = message;
}

contactForm.addEventListener('submit', event => {
  event.preventDefault();
  formStatus.textContent = '';
  const name = contactForm.elements.name;
  const email = contactForm.elements.email;
  const service = contactForm.elements.service;
  const message = contactForm.elements.message;
  let valid = true;

  [name, email, service, message].forEach(field => setFieldError(field, ''));
  if (name.value.trim().length < 2) {
    setFieldError(name, 'Please enter your name (at least 2 characters).'); valid = false;
  }
  if (!email.validity.valid || !email.value.trim()) {
    setFieldError(email, 'Please enter a valid email address.'); valid = false;
  }
  if (!service.value) {
    setFieldError(service, 'Please choose a service.'); valid = false;
  }
  if (message.value.trim().length < 10) {
    setFieldError(message, 'Please provide at least 10 characters about your project.'); valid = false;
  }
  if (!valid) {
    formStatus.textContent = 'Please review the highlighted fields.';
    const firstInvalid = contactForm.querySelector('.form-row.invalid input, .form-row.invalid select, .form-row.invalid textarea');
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  if (CONTACT_EMAIL === 'belloabeebullahig@gmail.com') {
    formStatus.textContent = 'Your details are valid. Update CONTACT_EMAIL in js/script.js with your business email to receive enquiries.';
    return;
  }

  const subject = encodeURIComponent(`Website enquiry: ${service.value}`);
  const body = encodeURIComponent(`Name: ${name.value.trim()}\nEmail: ${email.value.trim()}\nService: ${service.value}\n\nProject details:\n${message.value.trim()}`);
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  formStatus.textContent = 'Your email app should open with your enquiry ready to send.';
});

// Keep the copyright year current.
document.querySelector('#year').textContent = new Date().getFullYear();
