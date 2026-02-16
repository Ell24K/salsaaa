document.addEventListener('DOMContentLoaded', () => {
  // ===== ELEMEN =====
  const loading = document.getElementById('loading');
  const app = document.getElementById('app');
  const enterBtn = document.getElementById('enterBtn');
  const loadingBar = document.getElementById('loadingBar');
  const loadingText = document.getElementById('loadingText');
  const audio = document.getElementById('bgAudio');
  const audioBtn = document.getElementById('audioBtn');
  const dots = document.querySelectorAll('.dot');
  const pages = document.querySelectorAll('.page');
  const toPage1Btn = document.getElementById('toPage1Btn');
  const backBtns = [
    document.getElementById('backToPage0Btn'),
    document.getElementById('backToPage0Btn2'),
    document.getElementById('backToPage0Btn3')
  ];

  // ===== STATE =====
  let currentPage = 0;
  let audioPlaying = false;

  // ===== SIMULASI LOADING =====
  let progress = 0;
  const interval = setInterval(() => {
    progress += 1;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      enterBtn.disabled = false;
    }
    loadingBar.style.width = progress + '%';
    loadingText.textContent = progress + '%';
  }, 30);

  // ===== ENTER BUTTON =====
  enterBtn.addEventListener('click', () => {
    loading.classList.add('hidden');
    setTimeout(() => {
      loading.style.display = 'none';
      app.style.display = 'block';
      audio.play().catch(() => {});
      audioPlaying = true;
      audioBtn.textContent = '🔊';
    }, 800);
  });

  // ===== FUNGSI TANGGAL REALTIME =====
  function updateDateTime() {
    const now = new Date();
    const optionsDate = { year: 'numeric', month: 'long', day: 'numeric' };
    const optionsTime = { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false };
    
    const dateStr = now.toLocaleDateString('id-ID', optionsDate);
    const timeStr = now.toLocaleTimeString('id-ID', optionsTime);
    const hour = now.getHours();
    
    let greeting = '';
    if (hour < 12) greeting = 'GOOD MORNING SAYANGG 🌸';
    else if (hour < 18) greeting = 'Selamat soreee 🌼';
    else greeting = 'Selamat Malam, Sayanggg!🌙';
    
    document.getElementById('dateDisplay').textContent = dateStr;
    document.getElementById('timeDisplay').textContent = timeStr;
    document.getElementById('greetingDisplay').textContent = greeting;
  }
  updateDateTime();
  setInterval(updateDateTime, 1000);

  // ===== NAVIGASI HALAMAN =====
  function showPage(index) {
    pages.forEach((page, i) => {
      page.classList.toggle('active', i === index);
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
    currentPage = index;
  }

  // Tombol "Lihat Pesan" dari halaman 0 ke halaman 1
  toPage1Btn.addEventListener('click', () => showPage(1));

  // Tombol back dari halaman 1,2,3 ke halaman 0
  backBtns.forEach(btn => {
    btn.addEventListener('click', () => showPage(0));
  });

  // Klik dots
  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => showPage(idx));
  });

  // ===== SWIPE GESTURE (mobile) =====
  let touchStartX = 0;
  const mainContainer = document.querySelector('.main-container');
  
  mainContainer.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });

  mainContainer.addEventListener('touchend', (e) => {
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > 60) {
      if (diff > 0) {
        // swipe kiri -> next page
        if (currentPage < pages.length - 1) showPage(currentPage + 1);
      } else {
        // swipe kanan -> prev page
        if (currentPage > 0) showPage(currentPage - 1);
      }
    }
  });

  // ===== AUDIO CONTROL =====
  audioBtn.addEventListener('click', () => {
    if (audioPlaying) {
      audio.pause();
      audioBtn.textContent = '🔇';
    } else {
      audio.play().catch(() => {});
      audioBtn.textContent = '🔊';
    }
    audioPlaying = !audioPlaying;
  });

  // ===== CLOUDS ANIMATION (reset posisi) =====
  // sudah diatur dengan CSS

  // ===== INIT =====
  showPage(0);
});