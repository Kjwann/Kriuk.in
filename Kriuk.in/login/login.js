// Scripts khusus halaman login.html

function togglePasswordVisibility() {
  const input = document.getElementById('loginPassword');
  const eyeIcon = document.getElementById('eyeIcon');
  const eyeOffIcon = document.getElementById('eyeOffIcon');

  const isHidden = input.type === 'password';
  input.type = isHidden ? 'text' : 'password';
  eyeIcon.classList.toggle('hidden', isHidden);
  eyeOffIcon.classList.toggle('hidden', !isHidden);
}

const ALLOWED_LOGIN_EMAIL = 'kenzikeren@gmail.com';

function handleLoginSubmit(e) {
  e.preventDefault();
  const emailInput = document.getElementById('loginEmail');
  const email = emailInput.value.trim().toLowerCase();

  if (email !== ALLOWED_LOGIN_EMAIL) {
    App.showToast('Login Gagal', `Email tidak valid! Gunakan email ${ALLOWED_LOGIN_EMAIL} untuk masuk.`, 'error');
    emailInput.focus();
    return;
  }

  const userName = ALLOWED_LOGIN_EMAIL.split('@')[0];

  const user = {
    name: userName.charAt(0).toUpperCase() + userName.slice(1),
    email: ALLOWED_LOGIN_EMAIL,
    phone: "0812-3456-7890",
    address: "Jl. Tanimbar No. 22, Kasin, Klojen, Kota Malang 65117"
  };
  localStorage.setItem('kriuk_user', JSON.stringify(user));
  if (typeof App !== 'undefined' && App.syncUserToRegistry) App.syncUserToRegistry(user);
  App.setRole('user');

  App.showToast('Login Berhasil', `Selamat datang kembali, ${user.name}!`, 'success');
  
  const params = new URLSearchParams(window.location.search);
  const redirectUrl = params.get('redirect');
  setTimeout(() => {
    window.location.href = redirectUrl ? decodeURIComponent(redirectUrl) : '../index/index.html';
  }, 500);
}

function loginWithGoogle() {
  const user = {
    name: "Budi Santoso",
    email: "budi.santoso@gmail.com",
    phone: "0812-3456-7890",
    address: "Jl. Tanimbar No. 22, Kasin, Klojen, Kota Malang 65117"
  };
  localStorage.setItem('kriuk_user', JSON.stringify(user));
  if (typeof App !== 'undefined' && App.syncUserToRegistry) App.syncUserToRegistry(user);
  App.setRole('user');
  App.showToast('Google OAuth', 'Login berhasil via akun Google!', 'success');
  
  const params = new URLSearchParams(window.location.search);
  const redirectUrl = params.get('redirect');
  setTimeout(() => {
    window.location.href = redirectUrl ? decodeURIComponent(redirectUrl) : '../index/index.html';
  }, 500);
}
