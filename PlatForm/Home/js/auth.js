const $ = (s) => document.querySelector(s);

$('#toggle').addEventListener('click', () => {
  const show = $('#password').type === 'password';
  $('#password').type = show ? 'text' : 'password';
  $('#toggle').setAttribute('aria-pressed', show);
});


// رسالة الخطأ فوق الخانة، على نفس سطر العنوان
function setError(id, text) {
  const input = document.getElementById(id);
  const label = document.querySelector(`label[for="${id}"]`);
  let error = label.querySelector('.err');
  if (!error) {
    error = document.createElement('small');
    error.className = 'err';
    error.id = `${id}-error`;
    label.append(error);
    input.setAttribute('aria-describedby', error.id);
  }
  error.textContent = text;
  input.setAttribute('aria-invalid', Boolean(text));
}

['identity', 'password'].forEach((id) => {
  document.getElementById(id).addEventListener('input', () => {
    setError(id, '');
    $('#msg').textContent = '';
  });
});

$('#authForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const identity = $('#identity').value.trim();
  const phone = identity.replace(/[\s-]/g, '');
  // موبايل مصري محلي، أو أي رقم دولي بيبدأ بـ +
  const identityOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identity)
    || /^01[0125]\d{8}$/.test(phone) || /^\+\d{8,15}$/.test(phone);
  const passwordOk = $('#password').value.length >= 8;
  setError('identity', identityOk ? '' : 'رقم أو إيميل غير صحيح');
  setError('password', passwordOk ? '' : '8 حروف على الأقل');
  if (!identityOk) $('#identity').focus();
  else if (!passwordOk) $('#password').focus();

  // TODO: اربط بـ ASP.NET Core Identity
  $('#msg').textContent = identityOk && passwordOk ? 'البيانات صحيحة، بس الحسابات لسه مش متفعّلة.' : '';
});

// TODO: اربط بـ Google OAuth من الـ backend
$('#google').addEventListener('click', () => {
  $('#msg').textContent = 'الدخول بـ Google لسه مش متفعّل.';
});

// مؤشر طول كلمة السر
$('#password').addEventListener('input', () => {
  if (!$('#bar')) return;
  const length = $('#password').value.length;
  $('#bar').style.width = `${Math.min(length / 12, 1) * 100}%`;
  $('#bar').style.background = length < 8 ? '#e8a100' : '#0f766e';
});
