const CONTACT_EMAIL = "elisaulac@ufps.edu.co";

const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

menuToggle?.addEventListener('click', () => {
  const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isExpanded));
  menuToggle.setAttribute('aria-label', isExpanded ? 'Abrir menú' : 'Cerrar menú');
  mainNav?.classList.toggle('is-open', !isExpanded);
});

mainNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Abrir menú');
    mainNav.classList.remove('is-open');
  });
});

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

document.querySelector('#year').textContent = new Date().getFullYear();

document.querySelector('#contact-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const formData = new FormData(form);
  const subject = encodeURIComponent(`Nuevo proyecto — ${formData.get('name')}`);
  const body = encodeURIComponent(
    `Nombre: ${formData.get('name')}\nCorreo: ${formData.get('email')}\n\nProyecto:\n${formData.get('project')}`
  );
  const note = document.querySelector('#form-note');

  if (CONTACT_EMAIL === 'hola@tudominio.com') {
    note.textContent = 'El formulario está listo. Cambia CONTACT_EMAIL en script.js por el correo de Engrane Labs para recibir consultas.';
    note.classList.add('form-warning');
    return;
  }

  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  note.textContent = 'Tu aplicación de correo se abrirá con el mensaje preparado. ¡Gracias por escribirnos!';
});
