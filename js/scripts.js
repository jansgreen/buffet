document.addEventListener('DOMContentLoaded', function () {
  // Año en el footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const form = document.getElementById('contactForm');
  const alertPlaceholder = document.getElementById('formAlertPlaceholder');

  function showAlert(message, type = 'success') {
    alertPlaceholder.innerHTML = `
      <div class="alert alert-${type} alert-dismissible fade show" role="alert">
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Cerrar"></button>
      </div>
    `;
    window.scrollTo({ top: alertPlaceholder.getBoundingClientRect().top + window.scrollY - 100, behavior: 'smooth' });
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Campos
      const nombre = document.getElementById('nombre');
      const email = document.getElementById('email');
      const asunto = document.getElementById('asunto');
      const mensaje = document.getElementById('mensaje');

      let valid = true;

      // Validaciones simples
      [nombre, email, asunto, mensaje].forEach(field => {
        if (!field.value.trim()) {
          field.classList.add('is-invalid');
          valid = false;
        } else {
          field.classList.remove('is-invalid');
        }
      });

      if (email && email.value && !isValidEmail(email.value)) {
        email.classList.add('is-invalid');
        valid = false;
      }

      if (!valid) {
        showAlert('Por favor corrige los campos en rojo.', 'danger');
        return;
      }

      // Simular envío exitoso
      showAlert('Gracias. Su mensaje ha sido recibido. Nos comunicaremos pronto.', 'success');
      form.reset();
    });

    // Limpiar validación al escribir
    form.addEventListener('input', function (e) {
      const target = e.target;
      if (target.classList.contains('is-invalid') && target.value.trim()) {
        target.classList.remove('is-invalid');
      }
    });
  }

  // Navegación suave para enlaces internos
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href.length > 1) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});
