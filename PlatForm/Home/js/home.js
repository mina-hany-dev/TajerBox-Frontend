const $ = (s) => document.querySelector(s);
const all = (s) => document.querySelectorAll(s);

const observer = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) e.target.classList.add('shown');
}));
all('.reveal').forEach((el) => observer.observe(el));

// لوحة الطلبات التجريبية
let filter = 'all';
const apply = () => all('#orders li').forEach((li) => {
  li.hidden = filter !== 'all' && li.dataset.s !== filter;
});
all('.tabs button').forEach((tab) => tab.addEventListener('click', () => {
  filter = tab.dataset.f;
  all('.tabs button').forEach((t) => t.setAttribute('aria-pressed', t === tab));
  apply();
}));
const next = { new: ['ship', 'في الشحن'], ship: ['done', 'اتسلم'], done: ['new', 'جديد'] };
all('.state').forEach((button) => button.addEventListener('click', () => {
  const li = button.closest('li');
  const [state, label] = next[li.dataset.s];
  li.dataset.s = state;
  button.textContent = label;
  apply();
}));

