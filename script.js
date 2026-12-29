const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => {
  nav.classList.toggle('open');
  menuToggle.textContent = nav.classList.contains('open') ? '×' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.textContent = '☰';
}));

document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelector('.filter.active')?.classList.remove('active');
    button.classList.add('active');
    const filter = button.dataset.filter;
    document.querySelectorAll('.destination-card').forEach(card => {
      card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter);
    });
  });
});

const form = document.getElementById('bookingForm');
const toast = document.getElementById('toast');
form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const destination = data.get('destination');
  const date = data.get('date');
  const travelers = data.get('travelers');
  toast.textContent = `تم تجهيز طلبك التجريبي إلى ${destination} — ${date} — ${travelers}. اربط النموذج بواتساب أو بخادم لاستقبال الطلبات فعلياً.`;
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 5200);
  form.reset();
});
document.getElementById('year').textContent = new Date().getFullYear();
