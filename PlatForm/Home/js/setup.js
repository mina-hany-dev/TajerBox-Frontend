const $ = (s) => document.querySelector(s);
const store = storeApi.load();

function render() {
  $('#title').textContent = store.name || 'اسم محلك';
  $('#url').textContent = `${store.slug || 'my-shop'}.tajerbox.com`;
  $('#phone').style.setProperty('--c', store.color);
  $('#phone').dataset.design = store.design;
  $('#logoImg').hidden = !store.logo;
  if (store.logo) $('#logoImg').src = store.logo;
}

$('#name').value = store.name;
$('#slug').value = store.slug;
document.querySelector(`[name=color][value="${store.color}"]`).checked = true;
document.querySelector(`[name=design][value="${store.design}"]`).checked = true;
render();

$('#form').addEventListener('input', (e) => {
  const { id, name, value } = e.target;
  if (id === 'name') store.name = value.trim();
  if (id === 'slug') store.slug = e.target.value = value.toLowerCase().replace(/[^a-z0-9-]/g, '');
  if (name === 'color' || name === 'design') store[name] = value;
  if ($(`#${id}Err`)) $(`#${id}Err`).textContent = '';
  $('#msg').textContent = '';
  render();
});

$('#logo').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 1024 * 1024) {
    $('#logoErr').textContent = 'صورة أقل من 1 ميجا';
    e.target.value = '';
    return;
  }
  const reader = new FileReader();
  reader.onload = () => { store.logo = reader.result; render(); };
  reader.readAsDataURL(file);
});

$('#form').addEventListener('submit', (e) => {
  e.preventDefault();
  $('#nameErr').textContent = store.name ? '' : 'اكتب اسم المحل';
  const slugOk = /^[a-z0-9][a-z0-9-]{1,28}[a-z0-9]$/.test(store.slug);
  $('#slugErr').textContent = slugOk ? '' : '3 حروف إنجليزي على الأقل';
  if (!store.name || !slugOk) return;
  $('#msg').textContent = storeApi.save(store) ? 'اتحفظ على المتصفح ده (تجريبي).' : 'ماقدرناش نحفظ. جرب لوجو أصغر.';
});
