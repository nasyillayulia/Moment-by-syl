/**
 * Moment by Syl — Main JavaScript (Vanilla JS)
 * Mengatur interaktivitas Header, Navigasi Mobile, dan Dropdown
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. ELEMEN SELEKTOR
  const mainHeader = document.getElementById('main-header');
  const navbarContainer = document.getElementById('navbar-container');
  
  // Mobile Hamburger Elements
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const hamburgerIcon = document.getElementById('hamburger-icon');
  const closeIcon = document.getElementById('close-icon');

  // Mobile Accordion Elements
  const mobileBlogBtn = document.getElementById('mobile-blog-btn');
  const mobileBlogSublinks = document.getElementById('mobile-blog-sublinks');
  const mobileBlogArrow = document.getElementById('mobile-blog-arrow');

  // 2. STICKY HEADER SCROLL EFFECT
  // Menambahkan bayangan halus dan memperkecil padding navbar saat di-scroll
  const handleScroll = () => {
    if (window.scrollY > 20) {
      mainHeader.classList.add('shadow-lg', 'bg-navy/98');
      mainHeader.classList.remove('bg-navy/95');
      if (navbarContainer) {
        navbarContainer.classList.remove('h-20', 'md:h-24');
        navbarContainer.classList.add('h-16', 'md:h-20');
      }
    } else {
      mainHeader.classList.remove('shadow-lg', 'bg-navy/98');
      mainHeader.classList.add('bg-navy/95');
      if (navbarContainer) {
        navbarContainer.classList.remove('h-16', 'md:h-20');
        navbarContainer.classList.add('h-20', 'md:h-24');
      }
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });

  // 3. TOGGLE MOBILE MENU DRAWER
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      
      // Toggle state
      mobileMenuBtn.setAttribute('aria-expanded', !isExpanded);
      mobileMenu.classList.toggle('hidden');

      // Swap icons
      if (hamburgerIcon && closeIcon) {
        hamburgerIcon.classList.toggle('hidden');
        closeIcon.classList.toggle('hidden');
      }
    });
  }

  // 4. ACCORDION BLOG PADA TAMPILAN MOBILE
  if (mobileBlogBtn && mobileBlogSublinks && mobileBlogArrow) {
    mobileBlogBtn.addEventListener('click', () => {
      const isHidden = mobileBlogSublinks.classList.contains('hidden');
      
      if (isHidden) {
        mobileBlogSublinks.classList.remove('hidden');
        mobileBlogArrow.classList.add('rotate-180');
      } else {
        mobileBlogSublinks.classList.add('hidden');
        mobileBlogArrow.classList.remove('rotate-180');
      }
    });
  }

  // 5. TUTUP MOBILE MENU OTOMATIS KETIKA TAUTAN ANCHOR DIKLIK
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.add('hidden');
        if (hamburgerIcon && closeIcon) {
          hamburgerIcon.classList.remove('hidden');
          closeIcon.classList.add('hidden');
        }
        if (mobileMenuBtn) {
          mobileMenuBtn.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });

  // 6. TUTUP DROPDOWN DESKTOP JIKA KLIK DI LUAR
  document.addEventListener('click', (e) => {
    const blogDropdownWrapper = document.getElementById('blog-dropdown-wrapper');
    if (blogDropdownWrapper && !blogDropdownWrapper.contains(e.target)) {
      const blogBtn = document.getElementById('blog-dropdown-btn');
      if (blogBtn) {
        blogBtn.setAttribute('aria-expanded', 'false');
      }
    }
  });

  // 7. HERO VIDEO BERSUARA PERMANEN & OPTIMASI AUDIO LOOP
  const heroVideo = document.getElementById('hero-video');
  const portfolioVideos = document.querySelectorAll('#portofolio video');
  
  if (heroVideo) {
    let audioUnlocked = false;

    // Fungsi untuk mengaktifkan audio secara permanen
    const activateAudio = () => {
      heroVideo.muted = false;
      heroVideo.volume = 1.0;
      const playPromise = heroVideo.play();
      if (playPromise !== undefined) {
        playPromise.then(() => {
          audioUnlocked = true;
          // Lepas listener HANYA jika audio sudah benar-benar berhasil diputar bersuara
          validGestures.forEach(evt => {
            document.removeEventListener(evt, activateAudio, true);
          });
        }).catch(() => {
          // Jika browser masih memblokir, biarkan listener tetap aktif untuk klik berikutnya
        });
      }
    };

    // Daftar gestur pengguna yang SAH di browser (Scroll BUKAN gestur sah dan dilarang browser)
    const validGestures = ['pointerdown', 'click', 'touchstart', 'keydown'];

    // 1. Coba putar audio langsung di awal
    heroVideo.muted = false;
    heroVideo.volume = 1.0;
    const initialPlay = heroVideo.play();

    if (initialPlay !== undefined) {
      initialPlay.then(() => {
        audioUnlocked = true;
      }).catch(() => {
        // Jika kebijakan browser (Chrome/Edge/Safari Autoplay Policy) memblokir audio di awal,
        // jalankan visual video terlebih dahulu (muted) agar visual tidak macet/blank...
        heroVideo.muted = true;
        heroVideo.play().catch(() => {});

        // ...dan pasang listener gestur nyata (klik/tap) agar audio langsung aktif permanen saat interaksi pertama
        validGestures.forEach(evt => {
          document.addEventListener(evt, activateAudio, { capture: true });
        });
      });
    }

    // Pastikan saat video me-loop kembali ke detik 0 (setiap 26 detik), suara tetap aktif dan tidak putus
    heroVideo.addEventListener('timeupdate', () => {
      if (audioUnlocked && heroVideo.muted) {
        heroVideo.muted = false;
      }
    });

    heroVideo.addEventListener('ended', () => {
      heroVideo.currentTime = 0;
      if (audioUnlocked) heroVideo.muted = false;
      heroVideo.play().catch(() => {});
    });
  }

  // Auto-pause video portofolio jika video portofolio lain diputar
  portfolioVideos.forEach(video => {
    video.addEventListener('play', () => {
      portfolioVideos.forEach(otherVideo => {
        if (otherVideo !== video && !otherVideo.paused) {
          otherVideo.pause();
        }
      });
    });
  });

  // 8. LOGIKA FORMULIR QUICK BOOKING KE WHATSAPP (TANPA BACKEND)
  const bookingForm = document.getElementById('quick-booking-form');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('book-name')?.value.trim() || '';
      const date = document.getElementById('book-date')?.value || '';
      const venue = document.getElementById('book-venue')?.value.trim() || '';
      const pkg = document.getElementById('book-package')?.value || '';

      const message = `Halo Moment by Syl, saya ingin reservasi jadwal Wedding Content Creator:\n\n` +
        `• Nama Pasangan: ${name}\n` +
        `• Tanggal Acara: ${date}\n` +
        `• Lokasi / Venue: ${venue}\n` +
        `• Pilihan Paket: ${pkg}\n\n` +
        `Mohon informasi apakah tanggal tersebut masih available? Terima kasih!`;

      const waUrl = `https://wa.me/6285881248675?text=${encodeURIComponent(message)}`;
      window.open(waUrl, '_blank');
    });
  }

  // 9. BACK TO TOP BUTTON LOGIC
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTopBtn.classList.remove('opacity-0', 'invisible', 'translate-y-3');
        backToTopBtn.classList.add('opacity-100', 'visible', 'translate-y-0');
      } else {
        backToTopBtn.classList.add('opacity-0', 'invisible', 'translate-y-3');
        backToTopBtn.classList.remove('opacity-100', 'visible', 'translate-y-0');
      }
    }, { passive: true });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // 10. BLOG CATEGORY FILTERING LOGIC
  const categoryTabs = document.querySelectorAll('.category-tab');
  const articleItems = document.querySelectorAll('.article-item');
  const noArticlesMsg = document.getElementById('no-articles');

  if (categoryTabs.length > 0 && articleItems.length > 0) {
    const filterArticles = (filter) => {
      let visibleCount = 0;
      
      articleItems.forEach(item => {
        const itemCat = item.getAttribute('data-category');
        if (filter === 'all' || itemCat === filter) {
          item.classList.remove('hidden');
          visibleCount++;
        } else {
          item.classList.add('hidden');
        }
      });

      if (noArticlesMsg) {
        if (visibleCount === 0) {
          noArticlesMsg.classList.remove('hidden');
        } else {
          noArticlesMsg.classList.add('hidden');
        }
      }

      // Update active tab style
      categoryTabs.forEach(tab => {
        if (tab.getAttribute('data-filter') === filter) {
          tab.classList.add('active');
        } else {
          tab.classList.remove('active');
        }
      });
    };

    // Click handler for category buttons
    categoryTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const filter = tab.getAttribute('data-filter');
        filterArticles(filter);

        // Update URL parameter without reload
        const newUrl = new URL(window.location.href);
        if (filter === 'all') {
          newUrl.searchParams.delete('category');
        } else {
          newUrl.searchParams.set('category', filter);
        }
        window.history.replaceState({}, '', newUrl);
      });
    });

    // Check URL query param on page load
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');
    if (categoryParam) {
      filterArticles(categoryParam);
    }
  }
});
