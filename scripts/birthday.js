// birthday.js - Transisi Manual dengan GSAP dan SweetAlert

document.addEventListener('DOMContentLoaded', () => {
  // Pastikan musik diputar saat ada interaksi pertama
  const song = document.querySelector('.song');
  if (song) {
    song.play().catch(e => console.log("Autoplay dicegah. Musik akan berjalan setelah interaksi."));
  }

  createFloatingHearts();

  // Semua 'card' yang akan ditransisikan
  const cardSelectors = [
    '#card-1',
    '#card-3',
    '#card-4',
    '#card-5',
    '#card-poetry',
    '#card-6',
    '#card-9'
  ];

  const cards = cardSelectors.map(selector => document.querySelector(selector)).filter(card => card);

  let currentCardIndex = 0;

  // WAJIB: Atur properti awal
  gsap.set('.btn-romantic', { opacity: 1 });
  gsap.set(cards, { opacity: 1, x: '100vw', zIndex: 0 }); // Inisialisasi tersembunyi

  // >> BARIS BARU DITAMBAHKAN DI SINI:
  // Inisialisasi opacity galeri ke 0, siap untuk dianimasikan oleh Card 9
  gsap.set('.gallery-img', { opacity: 1 });

  // Tampilkan card pertama dengan animasi masuk
  if (cards.length > 0) {
    animateCardIn(0);
  }

  // Fungsi untuk menganimasikan kartu masuk
  function animateCardIn(index, onCompleteCallback) {
    const card = cards[index];
    if (!card) return; // Tambahkan pengamanan

    // Transisi Masuk (Next Card) - Geser dari kanan ke tengah
    gsap.fromTo(card, { x: '100vw', opacity: 0, zIndex: 2 }, {
      x: 0,
      opacity: 1,
      duration: 0.8,
      ease: "power2.out",
      onStart: () => {
        card.classList.add('active-card');
        animateSpecificContent(card); // Panggil animasi konten
      },
      onComplete: onCompleteCallback
    });
  }

  // Fungsi Transisi Card
  function transitionCard(fromIndex, toIndex) {
    if (fromIndex === toIndex || toIndex < 0 || toIndex >= cards.length) return;

    const currentCard = cards[fromIndex];
    const nextCard = cards[toIndex];

    gsap.set(nextCard, { zIndex: 2 });
    gsap.set(currentCard, { zIndex: 1 });

    gsap.to(currentCard, {
      opacity: 0,
      x: '-100vw',
      duration: 0.6,
      ease: "power2.in",
      onComplete: () => {
        currentCard.classList.remove('active-card');
        gsap.set(currentCard, { x: '100vw', zIndex: 0 });
      }
    });

    // Transisi Masuk (Next Card)
    animateCardIn(toIndex);

    currentCardIndex = toIndex;
  }


 
  function animateSpecificContent(card) {
    const id = card.id;

    gsap.killTweensOf(card.querySelectorAll('*'));

    if (id === 'card-1') {
      gsap.from(".birthday-cake", { duration: 1, scale: 0.5, opacity: 0, rotationY: 180, ease: "back.out(1.7)" });
      gsap.from(".one h1", { opacity: 0, y: -20, duration: 0.5, delay: 0.1 });
      gsap.from(".one p", { opacity: 0, y: 20, duration: 0.5, delay: 0.4 });
      gsap.from("#btn-next-1", { opacity: 0, scale: 0.8, duration: 0.5, delay: 0.7 });
      
    } else if (id === 'card-3') {
      gsap.from(card.querySelector('p'), { opacity: 0, scale: 0.8, duration: 0.7, ease: "back.out(1.7)" });
      gsap.from("#btn-next-3", { opacity: 0, y: 20, duration: 0.5, delay: 0.8 });
    } else if (id === 'card-4') {
      gsap.from(".text-box", { opacity: 0, y: 30, duration: 0.8, delay: 0.1, ease: "power2.out" });
      gsap.from(".hbd-chatbox", { opacity: 0, duration: 1, delay: 0.5 });
      gsap.from("#btn-next-4", { opacity: 0, scale: 0.8, duration: 0.5, delay: 1.5 });
    } else if (id === 'card-5') {
      gsap.from(".idea-1", { opacity: 0, x: -50, duration: 0.5, delay: 0.1 });
      gsap.from(".idea-2", { opacity: 0, x: 50, duration: 0.5, delay: 0.3 });
      gsap.from(".idea-3", { opacity: 0, x: -50, duration: 0.5, delay: 0.5 });
      gsap.from(".idea-4", { opacity: 0, y: 20, duration: 0.5, delay: 0.7 });
      gsap.from(".idea-5", { opacity: 0, scale: 0.5, duration: 0.8, delay: 0.9, ease: "back.out(1.7)" });
      gsap.from(".idea-6 span", { opacity: 0, y: 10, stagger: 0.1, duration: 0.4, delay: 1.2 });
      gsap.from("#btn-next-5", { opacity: 0, scale: 0.8, duration: 0.5, delay: 1.6 });
    } else if (id === 'card-poetry') {
      gsap.from(".poetry-container", { duration: 0.8, opacity: 0, y: 50, ease: "power2.out" });
      gsap.from(".poetry-line", { opacity: 0, x: -20, stagger: 0.2, duration: 0.5, delay: 0.5 });
      gsap.from("#btn-next-poetry", { opacity: 0, y: 20, duration: 0.5, delay: 1.7 });
    } else if (id === 'card-6') {
      gsap.from(".photo-frame", { duration: 1, rotation: 360, scale: 0.5, opacity: 0, ease: "elastic.out(1, 0.3)" });
      gsap.from(".wish h3", { duration: 0.6, y: 20, opacity: 0, delay: 0.3 });
      gsap.from(".wish-text", { duration: 0.6, y: 20, opacity: 0, delay: 0.6 });
      gsap.from("#btn-next-6", { opacity: 0, scale: 0.8, duration: 0.5, delay: 0.9 });
    } else if (id === 'card-9') {
      gsap.from(".idea-text", { duration: 0.7, y: -20, opacity: 0, ease: "back.out(1.7)" });
      gsap.from("#replay", { duration: 0.5, scale: 0.8, opacity: 0, delay: 0.5 });
      gsap.from(".social-love span", { duration: 0.4, scale: 0, opacity: 0, stagger: 0.15, delay: 0.8 });
      gsap.from(".gallery-img", {
        opacity: 0,
        scale: 0.5,
        duration: 0.6,
        stagger: 0.1,
        delay: 1.0,
        ease: "back.out(1.7)"
      });
    }
  }

  // Handler untuk tombol next (di luar loop)
  document.querySelectorAll('[id^="btn-next-"]').forEach(button => {
    button.addEventListener('click', () => {
      // Dapatkan index kartu saat ini berdasarkan tombol yang diklik
      const currentCardElement = button.closest('.section-card');
      const fromIndex = cards.indexOf(currentCardElement);
      // Pindah ke kartu berikutnya dalam array
      transitionCard(fromIndex, fromIndex + 1);
    });
  });
  
  // Event replay (SweetAlert) - Dipisahkan dari loop di atas
  const replayBtn = document.getElementById("replay");
  if (replayBtn) {
    replayBtn.addEventListener("click", () => {
      Swal.fire({
        title: 'Putar Ulang Kejutan? ✨',
        text: "Ingin menikmati setiap kata cinta ini lagi dari awal?",
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#ff69b4',
        cancelButtonColor: '#ffc0cb',
        confirmButtonText: 'Ya, Ulangi!',
        cancelButtonText: 'Tidak, Terima Kasih',
        background: '#fff0f5'
      }).then((result) => {
        if (result.isConfirmed) {
          transitionCard(currentCardIndex, 0); // Kembali ke Card 1 (index 0)
        }
      });
    });
  }


  // Fungsi untuk membuat hearts floating (Menggunakan GSAP)
  function createFloatingHearts() {
    const heartsContainer = document.querySelector('.floating-hearts');
    if (!heartsContainer) return;

    const heartSymbols = ['❤️', '💖', '✨', '🌸', '💫', '💕'];
    const heartCount = 30;

    for (let i = 0; i < heartCount; i++) {
      const heart = document.createElement('div');
      heart.className = 'heart';
      heart.innerHTML = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];

      // Atur properti awal yang akan dianimasikan menggunakan GSAP
      gsap.set(heart, {
        left: Math.random() * 100 + 'vw',
        fontSize: (Math.random() * 20 + 15) + 'px',
        y: '110vh', // Mulai dari bawah layar
        opacity: 0
      });
      heartsContainer.appendChild(heart);

      // Animasi GSAP untuk heart (loop)
      gsap.to(heart, {
        y: '-10vh', // Bergerak ke atas
        opacity: 1,
        duration: (Math.random() * 5 + 8),
        delay: Math.random() * 6,
        repeat: -1,
        yoyo: false,
        ease: 'linear',
        onRepeat: function () {
          // Atur ulang posisi X dan ukuran saat mengulang
          gsap.set(this.targets()[0], {
            y: '110vh',
            left: Math.random() * 100 + 'vw',
            fontSize: (Math.random() * 20 + 15) + 'px',
            opacity: 0
          });
          gsap.to(this.targets()[0], { opacity: 1, duration: 0.5 });
        }
      });
    }
  }
});