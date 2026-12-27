const $ = (s) => document.querySelector(s);

// الكود، الاسم، المفتاح، أقل وأكبر عدد أرقام من غير الصفر
const countries = [
  ['EG','مصر','20',10,10],['SA','السعودية','966',9,9],['AE','الإمارات','971',9,9],['KW','الكويت','965',8,8],
  ['QA','قطر','974',8,8],['BH','البحرين','973',8,8],['OM','عُمان','968',8,8],['JO','الأردن','962',9,9],
  ['LB','لبنان','961',7,8],['SY','سوريا','963',9,9],['IQ','العراق','964',10,10],['PS','فلسطين','970',9,9],
  ['YE','اليمن','967',9,9],['LY','ليبيا','218',9,9],['TN','تونس','216',8,8],['DZ','الجزائر','213',9,9],
  ['MA','المغرب','212',9,9],['MR','موريتانيا','222',8,8],['SD','السودان','249',9,9],['SO','الصومال','252',7,9],
  ['DJ','جيبوتي','253',8,8],['KM','جزر القمر','269',7,7],
];
const flag = (code) => String.fromCodePoint(...[...code].map((c) => 127397 + c.charCodeAt(0)));
countries.forEach(([code, name]) => $('#country').add(new Option(`${flag(code)} ${name}`, code)));

const selected = () => countries.find(([code]) => code === $('#country').value);
function updateCountry() {
  $('#dial').textContent = `+${selected()[2]}`;
  $('#phone').value = '';
}
$('#country').addEventListener('change', updateCountry);
updateCountry();

function validPhone() {
  const [code, , , min, max] = selected();
  const local = $('#phone').value.replace(/[\s-]/g, '').replace(/^0/, '');
  return /^\d+$/.test(local) && local.length >= min && local.length <= max
    && (code !== 'EG' || /^1[0125]/.test(local));
}

document.querySelectorAll('.eye').forEach((button) => button.addEventListener('click', () => {
  const input = document.getElementById(button.dataset.for);
  const show = input.type === 'password';
  input.type = show ? 'text' : 'password';
  button.setAttribute('aria-pressed', show);
}));

$('#password').addEventListener('input', () => {
  const length = $('#password').value.length;
  $('#bar').style.width = `${Math.min(length / 12, 1) * 100}%`;
  $('#bar').style.background = length < 8 ? '#e8a100' : '#0f766e';
});

// TODO: اربط بـ Google OAuth و ASP.NET Core Identity
$('#google').addEventListener('click', () => {
  $('#msg').textContent = 'التسجيل بـ Google لسه مش متفعّل.';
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

function genderError(text) {
  const title = document.querySelector('fieldset > span');
  title.textContent = text || 'النوع';
  title.classList.toggle('err', Boolean(text));
}

['name', 'email', 'phone', 'password', 'confirm'].forEach((id) => {
  document.getElementById(id).addEventListener('input', () => {
    setError(id, '');
    $('#msg').textContent = '';
  });
});
$('#country').addEventListener('change', () => setError('phone', ''));
document.querySelectorAll('[name=gender]').forEach((r) => r.addEventListener('change', () => genderError('')));

$('#authForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const password = $('#password').value;
  const errors = {
    name: $('#name').value.trim() ? '' : 'اكتب اسمك',
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($('#email').value.trim()) ? '' : 'إيميل غير صحيح',
    phone: validPhone() ? '' : 'رقم غير صحيح',
    password: password.length >= 8 ? '' : '8 حروف على الأقل',
    confirm: $('#confirm').value && $('#confirm').value === password ? '' : 'مش متطابقة',
  };
  Object.entries(errors).forEach(([id, text]) => setError(id, text));
  const gender = document.querySelector('[name=gender]:checked');
  genderError(gender ? '' : 'اختار النوع');

  const first = Object.keys(errors).find((id) => errors[id]);
  if (first) document.getElementById(first).focus();
  $('#msg').textContent = first || !gender ? '' : 'البيانات صحيحة، بس الحسابات لسه مش متفعّلة.';
});
