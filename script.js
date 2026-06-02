// Ambil elemen form login
const loginForm = document.getElementById('login-form');
const loginPage = document.getElementById('login-page');
const dashboardPage = document.getElementById('dashboard-page');

// Fungsi saat tombol Login ditekan
loginForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Mencegah reload halaman
    
    // Ambil nama lengkap dan email
    const fullname = document.getElementById('fullname').value;
    const email = document.getElementById('email').value;

    // Validasi sederhana
    if(fullname !== "" && email !== "") {
        // sembunyikan halaman login, tampilkan dashboard
        loginPage.style.display = 'none';
        dashboardPage.style.display = 'flex';
        
        // Isi nama di dashboard
        document.getElementById('display-name').textContent = fullname;
        document.getElementById('welcome-name').textContent = fullname;
    } else {
        alert("Mohon isi Nama Lengkap dan Email dengan benar!");
    }
});

// Fungsi untuk pindah menu (Tab)
function showPage(pageName) {
    // 1. Sembunyikan semua konten
    document.getElementById('content-home').style.display = 'none';
    document.getElementById('content-emodul').style.display = 'none';
    document.getElementById('content-rpl').style.display = 'none';
	document.getElementById('content-refleksi').style.display = 'none';
	document.getElementById('content-contact').style.display = 'none';
    
    // 2. Hapus warna aktif di sidebar
    const links = document.querySelectorAll('.nav-link');
    links.forEach(link => link.classList.remove('active'));

    // 3. Tampilkan konten yang dipilih
    document.getElementById('content-' + pageName).style.display = 'block';
    
    // 4. Tambahkan warna aktif ke tombol yang ditekan
    // Cari link yang onclick-nya sesuai dengan pageName
    const activeLink = document.querySelector(`.nav-link[onclick="showPage('${pageName}')"]`);
    if(activeLink) {
        activeLink.classList.add('active');
    }
}

// Fungsi Logout
function logout() {
    // Tampilkan kembali halaman login
    loginPage.style.display = 'flex';
    dashboardPage.style.display = 'none';
    
    // Kosongkan form login
    document.getElementById('fullname').value = '';
    document.getElementById('email').value = '';
    
    // Kembalikan ke halaman Home
    showPage('home');
}