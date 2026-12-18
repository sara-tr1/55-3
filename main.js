document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('.menu-btn');
  const menu = document.querySelector('.menu');
  if (button && menu) button.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    button.setAttribute('aria-expanded', String(open));
    button.textContent = open ? '✕' : '☰';
  });
  const form = document.getElementById('contactForm');
  const output = document.getElementById('formMessage');
  if (form && output) form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    output.textContent = 'تم استلام رسالتك بنجاح (نموذج تجريبي).';
    form.reset();
  });
});