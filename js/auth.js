// js/auth.js
function login() {
  const email = document.getElementById('email')?.value.trim();
  const password = document.getElementById('password')?.value;

  if (!email || !password) {
    alert("Email dan password wajib diisi!");
    return;
  }

  let role = '';
  if (email.includes('buyer')) role = 'pembeli';
  else if (email.includes('seller')) role = 'pedagang';
  else if (email.includes('courier')) role = 'kurir';
  else if (email.includes('admin')) role = 'admin';
  else {
    alert("Email tidak dikenali!");
    return;
  }

  if (password !== '123456') {
    alert("Password salah! Gunakan: 123456");
    return;
  }

  const user = {
    name: getUserName(email),
    email: email,
    role: role
  };

  localStorage.setItem('userRole', role);
  localStorage.setItem('currentUser', JSON.stringify(user));

  window.location.href = `${role}.html`;
}

function logout() {
  if (confirm("Yakin ingin logout?")) {
    localStorage.removeItem('userRole');
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
  }
}

function checkAuth(expectedRole) {
  const role = localStorage.getItem('userRole');
  const user = localStorage.getItem('currentUser');

  if (!role || !user) {
    alert("Silakan login terlebih dahulu!");
    window.location.href = 'index.html';
    return false;
  }

  const currentUser = JSON.parse(user);
  if (currentUser.role !== expectedRole) {
    alert("Akses ditolak!");
    window.location.href = 'index.html';
    return false;
  }

  return true;
}

function getUserName(email) {
  const map = {
    'buyer': 'Budi Santoso',
    'seller': 'Pak Dedi',
    'courier': 'Anton Kurir',
    'admin': 'Admin PASARIN'
  };
  const key = email.split('@')[0];
  return map[key] || key;
}

// Redirect otomatis jika sudah login
window.onload = function() {
  const role = localStorage.getItem('userRole');
  const currentPage = window.location.pathname.split('/').pop();

  if (role && currentPage === 'index.html') {
    if (confirm(`Anda sudah login sebagai ${role}. Buka halaman ${role}?`)) {
      window.location.href = `${role}.html`;
    }
  }

  if (!['index.html', ''].includes(currentPage) && !role) {
    alert("Silakan login terlebih dahulu!");
    window.location.href = 'index.html';
  }
};