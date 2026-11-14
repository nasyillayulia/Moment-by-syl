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

  // 7. HERO VIDEO & PORTFOLIO AUDIO COORDINATION (NO AUDIO OVERLAP)
  const heroVideo = document.getElementById('hero-video');
  const portfolioVideos = document.querySelectorAll('#portofolio video');
  
  // Helper: Cek apakah ada salah satu video portofolio yang sedang diputar
  const isAnyPortfolioPlaying = () => {
    return Array.from(portfolioVideos).some(v => !v.paused && !v.ended && v.currentTime > 0);
  };

  let audioUnlocked = false;

  if (heroVideo) {
    // Fungsi untuk mengaktifkan audio hero video secara aman
    const activateHeroAudio = () => {
      // Jika salah satu video portofolio sedang diputar, jangan bunyikan hero video
      if (isAnyPortfolioPlaying()) {
        audioUnlocked = true;
        heroVideo.muted = true;
        return;
      }

      heroVideo.muted = false;
      heroVideo.volume = 1.0;
      const playPromise = heroVideo.play();
      if (playPromise !== undefined) {
        playPromise.then(() => {
          audioUnlocked = true;
          validGestures.forEach(evt => {
            document.removeEventListener(evt, activateHeroAudio, true);
          });
        }).catch(() => {
          // Jika browser masih memblokir, biarkan listener tetap aktif
        });
      }
    };

    // Gestur pengguna yang sah di browser (klik, tap, keydown)
    const validGestures = ['pointerdown', 'click', 'touchstart', 'keydown'];

    // 1. Coba putar audio hero langsung di awal (jika diizinkan browser)
    heroVideo.muted = false;
    heroVideo.volume = 1.0;
    const initialPlay = heroVideo.play();

    if (initialPlay !== undefined) {
      initialPlay.then(() => {
        audioUnlocked = true;
      }).catch(() => {
        // Jika kebijakan browser memblokir audio otomatis, putar muted dulu
        heroVideo.muted = true;
        heroVideo.play().catch(() => {});

        // Tunggu interaksi pertama pengguna untuk membuka audio
        validGestures.forEach(evt => {
          document.addEventListener(evt, activateHeroAudio, { capture: true });
        });
      });
    }

    // Pastikan saat video hero me-loop ke detik 0, suara tetap aktif HANYA JIKA portofolio tidak sedang diputar
    heroVideo.addEventListener('timeupdate', () => {
      if (audioUnlocked) {
        if (isAnyPortfolioPlaying()) {
          if (!heroVideo.muted) heroVideo.muted = true;
        } else {
          if (heroVideo.muted) heroVideo.muted = false;
        }
      }
    });

    heroVideo.addEventListener('ended', () => {
      heroVideo.currentTime = 0;
      if (audioUnlocked && !isAnyPortfolioPlaying()) {
        heroVideo.muted = false;
      } else {
        heroVideo.muted = true;
      }
      heroVideo.play().catch(() => {});
    });
  }

  // KOORDINASI AUDIO PORTOFOLIO:
  // 1. Saat video portofolio di-play:
  //    - Hentikan video portofolio lain
  //    - Mute suara hero video seketika agar audio TIDAK BERTABRAKAN
  // 2. Saat video portofolio di-pause atau selesai (ended):
  //    - Jika tidak ada video portofolio lain yang berputar, kembalikan suara hero video
  portfolioVideos.forEach(video => {
    // Saat video portofolio mulai diputar
    video.addEventListener('play', () => {
      // Pause video portofolio lain yang sedang aktif
      portfolioVideos.forEach(otherVideo => {
        if (otherVideo !== video && !otherVideo.paused) {
          otherVideo.pause();
        }
      });

      // Mute suara video hero seketika agar suara tidak bertabrakan
      if (heroVideo) {
        heroVideo.muted = true;
      }
    });

    // Saat video portofolio di-pause
    video.addEventListener('pause', () => {
      setTimeout(() => {
        if (!isAnyPortfolioPlaying() && audioUnlocked && heroVideo) {
          heroVideo.muted = false;
        }
      }, 100);
    });

    // Saat video portofolio selesai ditonton sampai habis
    video.addEventListener('ended', () => {
      setTimeout(() => {
        if (!isAnyPortfolioPlaying() && audioUnlocked && heroVideo) {
          heroVideo.muted = false;
        }
      }, 100);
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
