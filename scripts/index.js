// index.js - Login dengan SweetAlert & GSAP

document.addEventListener('DOMContentLoaded', () => {
  // Animasi awal menggunakan GSAP
  gsap.from("#loginContainer", {
    duration: 1.5,
    y: 50,
    opacity: 0,
    ease: "power3.out"
  });

  gsap.from("#loginTitle, #loginSubtitle", {
    duration: 1,
    opacity: 0,
    delay: 0.5,
    stagger: 0.3
  });

  document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();
    validateForm();
  });
});

function validateForm() {
  var username = document.getElementById("username").value;
  var password = document.getElementById("password").value;

  // Validasi username dan password
  if (username === "divia" && password === "03042025") {
    // 1. Tampilkan SweetAlert Sukses
    Swal.fire({
      title: "Akes masuk diterima! 🔑",
      text: "Selamat datang, Istriku Tercinta! Bersedia untuk kejutan?",
      icon: "success",
      confirmButtonText: "Bersedia",
      background: '#fff0f5', // Romantic background
      confirmButtonColor: '#ff69b4'
    }).then(() => {
      // 2. Transisi keluar menggunakan GSAP
      gsap.to("#loginContainer", {
        duration: 1,
        opacity: 0,
        scale: 0.8,
        y: -100,
        ease: "power2.in",
        onComplete: () => {
          // 3. Arahkan ke halaman berikutnya setelah transisi selesai
          window.location.href = "birthday.html";
        }
      });
    });

  } else {
    // Tampilkan SweetAlert Gagal
    Swal.fire({
      title: "Jalur Cinta Terblokir! ⛔",
      text: "Sayang, coba cek lagi Nama Panggilan dan Kata Sandi Rahasianya ya.",
      icon: "error",
      confirmButtonText: "Coba Lagi",
      background: '#fff0f5',
      confirmButtonColor: '#ff1493'
    });
  }
}