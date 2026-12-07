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

// Contact form validation and Formspree submission.
const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');
const submitButton = contactForm.querySelector('button[type="submit"]');

function setFieldError(field, message) {
  const wrapper = field.closest('.form-row');
  wrapper.classList.toggle('invalid', Boolean(message));
  wrapper.querySelector('.error-message').textContent = message;
}

contactForm.addEventListener('submit', async event => {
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

  submitButton.disabled = true;
  formStatus.textContent = 'Sending your enquiry...';

  try {
    const response = await fetch(contactForm.action, {
      method: contactForm.method,
      body: new FormData(contactForm),
      headers: { Accept: 'application/json' }
    });

    if (!response.ok) {
      formStatus.textContent = `We couldn't send your enquiry (error ${response.status}). Please try again.`;
      return;
    }

    contactForm.reset();
    formStatus.textContent = 'Thanks! Your enquiry has been sent.';
  } catch (error) {
    formStatus.textContent = 'We could not connect to send your enquiry. Please check your connection and try again.';
  } finally {
    submitButton.disabled = false;
  }
});

// Keep the copyright year current.
document.querySelector('#year').textContent = new Date().getFullYear();
