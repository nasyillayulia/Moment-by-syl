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

  // 7. HERO VIDEO & PORTFOLIO AUDIO COORDINATION (DEPLOYMENT-READY)
  const heroVideo = document.getElementById('hero-video');
  const heroSoundToggle = document.getElementById('hero-sound-toggle');
  const soundIconMuted = document.getElementById('hero-sound-icon-muted');
  const soundIconUnmuted = document.getElementById('hero-sound-icon-unmuted');
  const soundLabel = document.getElementById('hero-sound-label');
  const soundPing = document.getElementById('sound-ping');
  const portfolioVideos = document.querySelectorAll('#portofolio video');
  
  // Helper: Cek apakah ada salah satu video portofolio yang sedang diputar
  const isAnyPortfolioPlaying = () => {
    return Array.from(portfolioVideos).some(v => !v.paused && !v.ended && v.currentTime > 0);
  };

  let audioUnlocked = false;

  // Fungsi sinkronisasi visual tombol suara hero
  const updateSoundUI = (isPlayingAudio) => {
    if (isPlayingAudio) {
      soundIconMuted?.classList.add('hidden');
      soundIconUnmuted?.classList.remove('hidden');
      if (soundLabel) soundLabel.textContent = 'Suara Aktif';
      if (soundPing) soundPing.classList.add('hidden');
      heroSoundToggle?.classList.remove('border-gold/50');
      heroSoundToggle?.classList.add('border-gold', 'bg-gold/20');
    } else {
      soundIconMuted?.classList.remove('hidden');
      soundIconUnmuted?.classList.add('hidden');
      if (soundLabel) soundLabel.textContent = 'Aktifkan Suara';
      if (soundPing) soundPing.classList.remove('hidden');
      heroSoundToggle?.classList.remove('border-gold', 'bg-gold/20');
      heroSoundToggle?.classList.add('border-gold/50');
    }
  };

  const unmuteHeroVideo = () => {
    if (!heroVideo) return;
    if (isAnyPortfolioPlaying()) {
      audioUnlocked = true;
      return;
    }
    heroVideo.muted = false;
    heroVideo.volume = 1.0;
    const playPromise = heroVideo.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        audioUnlocked = true;
        updateSoundUI(true);
      }).catch(() => {
        heroVideo.muted = true;
        updateSoundUI(false);
      });
    }
  };

  const muteHeroVideo = () => {
    if (!heroVideo) return;
    heroVideo.muted = true;
    updateSoundUI(false);
  };

  if (heroVideo) {
    // 1. Di lingkungan hosting/domain nyata, video harus diawali muted agar browser langsung memutar visualnya
    heroVideo.muted = true;
    heroVideo.play().catch(() => {});

    // 2. Klik pada tombol sound toggle langsung mengaktifkan / mematikan suara
    if (heroSoundToggle) {
      heroSoundToggle.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (heroVideo.muted) {
          unmuteHeroVideo();
        } else {
          muteHeroVideo();
        }
      });
    }

    // 3. Interaksi sentuh / klik pertama pengunjung di mana saja pada halaman untuk menyalakan audio
    const handleFirstUserGesture = () => {
      if (!audioUnlocked && heroVideo.muted) {
        unmuteHeroVideo();
      }
      ['click', 'touchstart', 'pointerdown', 'keydown'].forEach(evt => {
        document.removeEventListener(evt, handleFirstUserGesture, { capture: true });
      });
    };

    ['click', 'touchstart', 'pointerdown', 'keydown'].forEach(evt => {
      document.addEventListener(evt, handleFirstUserGesture, { capture: true, once: true });
    });

    // 4. Pastikan saat video hero me-loop ke detik 0 (setiap 26 detik), suara tetap berlanjut
    heroVideo.addEventListener('timeupdate', () => {
      if (audioUnlocked) {
        if (isAnyPortfolioPlaying()) {
          if (!heroVideo.muted) {
            heroVideo.muted = true;
            updateSoundUI(false);
          }
        } else {
          if (heroVideo.muted) {
            heroVideo.muted = false;
            updateSoundUI(true);
          }
        }
      }
    });

    heroVideo.addEventListener('ended', () => {
      heroVideo.currentTime = 0;
      if (audioUnlocked && !isAnyPortfolioPlaying()) {
        heroVideo.muted = false;
        updateSoundUI(true);
      } else {
        heroVideo.muted = true;
        updateSoundUI(false);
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
        updateSoundUI(false);
      }
    });

    // Saat video portofolio di-pause
    video.addEventListener('pause', () => {
      setTimeout(() => {
        if (!isAnyPortfolioPlaying() && audioUnlocked && heroVideo) {
          heroVideo.muted = false;
          updateSoundUI(true);
        }
      }, 100);
    });

    // Saat video portofolio selesai ditonton sampai habis
    video.addEventListener('ended', () => {
      setTimeout(() => {
        if (!isAnyPortfolioPlaying() && audioUnlocked && heroVideo) {
          heroVideo.muted = false;
          updateSoundUI(true);
        }
      }, 100);
    });
  });

  // 8. DATA & LOGIKA REKOMENDASI ADAT & FORMULIR QUICK BOOKING KE WHATSAPP
  const ADAT_DATABASE = {
    jawa: {
      name: 'Adat Jawa (Solo / Yogyakarta)',
      duration: '6 – 9 Jam (Full Day)',
      packageKey: 'platinum',
      packageValue: 'Paket Platinum (Full Day 6-9 Jam - 850K)',
      badgePkg: '🎯 Rekomendasi: Paket Platinum (Full Day)',
      ctaText: 'Pilih Paket Platinum (Adat Jawa) ➔',
      summary: 'Rangkaian prosesi tradisi Jawa sarat ritual sakral berurutan: Siraman, Midodareni, Akad Nikah, Upacara Panggih (Balang Suruh, Ngidak Endhog, Sinduran, Kacar Kucur, Dulangan, Sungkeman) hingga Resepsi & Kirab Pengantin. Membutuhkan liputan 6–9 jam dengan 2 crew agar momen sakral tidak terlewat.',
      processions: [
        'Akad Nikah / Ijab Qabul',
        'Upacara Panggih (Balang Suruh & Ngidak Endhog)',
        'Sinduran & Bobot Timbang',
        'Kacar-Kucur & Dulangan (Kembul)',
        'Sungkeman Orang Tua & Sesepuh',
        'Kirab Pengantin & Resepsi',
        'Siraman & Midodareni (Pre-Wedding)',
        'Tumplak Punjen / Adat Khusus'
      ],
      defaultChecked: [0, 1, 2, 3, 4, 5]
    },
    sunda: {
      name: 'Adat Sunda',
      duration: '5 – 8 Jam',
      packageKey: 'gold',
      packageValue: 'Paket Gold (Most Popular 5-8 Jam - 680K)',
      badgePkg: '🎯 Rekomendasi: Paket Gold (5–8 Jam)',
      ctaText: 'Pilih Paket Gold (Adat Sunda) ➔',
      summary: 'Prosesi adat Sunda sarat kehangatan dan keceriaan pasca-akad: Sungkeman, Saweran, Meuleum Harupat, Nincak Endog, hingga Huap Lingkung & Pabetot Bakakak Hayam. Durasi 5–8 jam pada Paket Gold adalah pilihan paling pas dan favorit pengantin.',
      processions: [
        'Akad Nikah & Ijab Qabul',
        'Sungkeman Khidmat',
        'Saweran & Meuleum Harupat',
        'Nincak Endog & Elekan',
        'Huap Lingkung & Pabetot Bakakak',
        'Resepsi & Ramah Tamah',
        'Ngeuyeuk Seureuh (Opsional)'
      ],
      defaultChecked: [0, 1, 2, 3, 4, 5]
    },
    minang: {
      name: 'Adat Minang (Padang)',
      duration: '6 – 9 Jam',
      packageKey: 'platinum',
      packageValue: 'Paket Platinum (Full Day 6-9 Jam - 850K)',
      badgePkg: '🎯 Rekomendasi: Paket Platinum (6–9 Jam)',
      ctaText: 'Pilih Paket Platinum (Adat Minang) ➔',
      summary: 'Pernikahan adat Minangkabau kental dengan kemewahan budaya, arak-arakan Manjapuik Marapulai, Tari Pasambahan, Basandiang di pelaminan megah berjam-gadang, hingga pesta resepsi Baralek yang meriah.',
      processions: [
        'Akad Nikah',
        'Manjapuik Marapulai & Arak-arakan',
        'Tari Pasambahan & Sirih Carano',
        'Basandiang di Pelaminan',
        'Pesta Resepsi Baralek',
        'Malam Bainai (Opsional)'
      ],
      defaultChecked: [0, 1, 2, 3, 4]
    },
    modern: {
      name: 'Modern / Holy Matrimony / Nasional',
      duration: '3 – 5 Jam',
      packageKey: 'gold',
      packageValue: 'Paket Gold (Most Popular 5-8 Jam - 680K)',
      badgePkg: '🎯 Rekomendasi: Paket Gold (atau Basic untuk Intimate)',
      ctaText: 'Pilih Paket Gold / Basic ➔',
      summary: 'Pemberkatan gereja (Holy Matrimony) atau akad pernikahan minimalis dengan alur dinamis dan visual estetik: Vow exchange, photo session intimate, Tea Ceremony (Teapai), serta pesta cocktail/dinner santai.',
      processions: [
        'Holy Matrimony / Pemberkatan Gereja / Akad',
        'Vow Exchange & First Look',
        'Sesi Foto Intimate Keluarga & Bridesmaid',
        'Tea Ceremony / Teapai Tradisi',
        'Cocktail / Dinner Reception & Toast',
        'First Dance / After Party'
      ],
      defaultChecked: [0, 1, 2, 4]
    },
    batak: {
      name: 'Adat Batak & Tradisi Panjang',
      duration: '7 – 10 Jam (Full Day)',
      packageKey: 'platinum',
      packageValue: 'Paket Platinum (Full Day 6-9 Jam - 850K)',
      badgePkg: '🎯 Rekomendasi: Paket Platinum (Full Day)',
      ctaText: 'Pilih Paket Platinum (Adat Batak) ➔',
      summary: 'Tradisi adat Batak memiliki tata urutan ritual sakral yang panjang dan melibatkan seluruh rumpun keluarga besar, dari pemberkatan gereja hingga Pesta Adat Unjuk dan Mangulosi seharian penuh.',
      processions: [
        'Pemberkatan Nikah di Gereja',
        'Pesta Adat Unjuk',
        'Prosesi Mangulosi (Pemberian Ulos)',
        'Pembagian Jambar & Ulos Hela',
        'Makan Adat Bersama Rumpun Keluarga',
        'Martumpol / Ibadah Pra-Nikah'
      ],
      defaultChecked: [0, 1, 2, 3, 4]
    },
    palembang: {
      name: 'Adat Palembang / Melayu',
      duration: '5 – 8 Jam',
      packageKey: 'gold',
      packageValue: 'Paket Gold (Most Popular 5-8 Jam - 680K)',
      badgePkg: '🎯 Rekomendasi: Paket Gold (5–8 Jam)',
      ctaText: 'Pilih Paket Gold (Adat Palembang/Melayu) ➔',
      summary: 'Keanggunan busana Aesan Gede khas Palembang, Tari Sambut Gending Sriwijaya, prosesi Cacap-cacapan & Suap-suapan yang sakral serta jamuan resepsi hangat bersama kerabat.',
      processions: [
        'Akad Nikah',
        'Tari Sambut Gending Sriwijaya',
        'Prosesi Cacap-cacapan & Suap-suapan',
        'Upacara Munggah',
        'Resepsi & Jamuan Tamu'
      ],
      defaultChecked: [0, 1, 2, 4]
    },
    bugis: {
      name: 'Adat Bugis / Makassar',
      duration: '6 – 9 Jam',
      packageKey: 'platinum',
      packageValue: 'Paket Platinum (Full Day 6-9 Jam - 850K)',
      badgePkg: '🎯 Rekomendasi: Paket Platinum (6–9 Jam)',
      ctaText: 'Pilih Paket Platinum (Adat Bugis) ➔',
      summary: 'Tradisi luhur suku Bugis Makassar dengan kemegahan Baju Bodo, ritual Mappacci, arak-arakan pengantin, hingga prosesi Madduppa Botting dan Mappasikarawa yang sakral.',
      processions: [
        'Akad Nikah',
        'Arak-arakan & Madduppa Botting',
        'Mappasikarawa (Sentuhan Pertama)',
        'Resepsi Pesta Adat Bugis',
        'Malam Mappacci (Opsional)'
      ],
      defaultChecked: [0, 1, 2, 3]
    },
    lainnya: {
      name: 'Adat Lainnya / Campuran (Custom)',
      duration: 'Fleksibel',
      packageKey: 'gold',
      packageValue: 'Paket Gold (Most Popular 5-8 Jam - 680K)',
      badgePkg: '🎯 Rekomendasi: Paket Gold / Platinum',
      ctaText: 'Pilih Paket Ini & Konsultasi ➔',
      summary: 'Kombinasi dua tradisi keluarga yang dipersonalisasi khusus. Bebas menentukan rangkaian acara dan prosesi yang ingin diabadikan dalam konten video vertikal estetik siap tayang.',
      processions: [
        'Akad Nikah / Upacara Janji Suci',
        'Rangkaian Prosesi Adat Keluarga',
        'Sungkeman & Restu Orang Tua',
        'Sesi Foto Intimate Keluarga',
        'Resepsi Pernikahan Utama'
      ],
      defaultChecked: [0, 1, 2, 4]
    }
  };

  // 8A. INTERAKSI TAB REKOMENDASI ADAT PADA SECTION PAKET LAYANAN
  const adatTabButtons = document.querySelectorAll('.adat-tab-btn');
  const recomBadgeDuration = document.getElementById('recom-badge-duration');
  const recomBadgePackage = document.getElementById('recom-badge-package');
  const recomTitle = document.getElementById('recom-title');
  const recomDesc = document.getElementById('recom-desc');
  const recomProcessions = document.getElementById('recom-processions');
  const recomCtaBtn = document.getElementById('recom-cta-btn');

  const cardBasic = document.getElementById('card-package-basic');
  const cardGold = document.getElementById('card-package-gold');
  const cardPlatinum = document.getElementById('card-package-platinum');

  const updateCardHighlights = (recommendedKey) => {
    // Reset all cards
    [cardBasic, cardGold, cardPlatinum].forEach(card => {
      if (!card) return;
      card.classList.remove('ring-4', 'ring-gold/60', 'scale-[1.02]');
    });

    let targetCard = null;
    if (recommendedKey === 'basic') targetCard = cardBasic;
    else if (recommendedKey === 'gold') targetCard = cardGold;
    else if (recommendedKey === 'platinum') targetCard = cardPlatinum;

    if (targetCard) {
      targetCard.classList.add('ring-4', 'ring-gold/60', 'scale-[1.02]');
    }
  };

  const setAdatRecommendation = (adatKey) => {
    const data = ADAT_DATABASE[adatKey] || ADAT_DATABASE.jawa;

    // Update active tab buttons style
    adatTabButtons.forEach(btn => {
      const target = btn.getAttribute('data-target-adat');
      if (target === adatKey) {
        btn.classList.add('active', 'bg-gold', 'text-navy', 'font-semibold', 'border-gold', 'shadow-md');
        btn.classList.remove('border-navy-border', 'bg-navy/70', 'text-gray-300');
      } else {
        btn.classList.remove('active', 'bg-gold', 'text-navy', 'font-semibold', 'border-gold', 'shadow-md');
        btn.classList.add('border-navy-border', 'bg-navy/70', 'text-gray-300');
      }
    });

    // Update recommendation box text
    if (recomBadgeDuration) recomBadgeDuration.textContent = `⏱️ Estimasi Durasi: ${data.duration}`;
    if (recomBadgePackage) recomBadgePackage.textContent = data.badgePkg;
    if (recomTitle) recomTitle.textContent = data.name;
    if (recomDesc) recomDesc.textContent = data.summary;
    if (recomCtaBtn) recomCtaBtn.textContent = data.ctaText;

    if (recomProcessions) {
      let procHtml = '<span class="text-gray-300 font-medium">Prosesi umum:</span>';
      data.processions.slice(0, 5).forEach(proc => {
        procHtml += `<span class="px-2.5 py-1 rounded-lg bg-navy-card border border-navy-border text-gray-300">${proc}</span>`;
      });
      recomProcessions.innerHTML = procHtml;
    }

    // Highlight recommended card
    updateCardHighlights(data.packageKey);
  };

  adatTabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const adatKey = btn.getAttribute('data-target-adat');
      setAdatRecommendation(adatKey);
    });
  });

  // CTA dari Kotak Rekomendasi ke Form Booking
  if (recomCtaBtn) {
    recomCtaBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const activeBtn = document.querySelector('.adat-tab-btn.active');
      const activeAdatKey = activeBtn ? activeBtn.getAttribute('data-target-adat') : 'jawa';
      
      applyAdatToForm(activeAdatKey);

      const bookSection = document.getElementById('book-visit');
      if (bookSection) {
        bookSection.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
          document.getElementById('book-name')?.focus();
        }, 500);
      }
    });
  }

  // Tombol "Pilih Paket" pada setiap kartu
  const choosePackageBtns = document.querySelectorAll('.btn-choose-package');
  choosePackageBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const pkgKey = btn.getAttribute('data-choose-pkg');
      const bookPackageSelect = document.getElementById('book-package');
      if (bookPackageSelect) {
        if (pkgKey === 'basic') {
          bookPackageSelect.value = 'Paket Basic (Starter 3 Jam - 250K)';
        } else if (pkgKey === 'gold') {
          bookPackageSelect.value = 'Paket Gold (Most Popular 5-8 Jam - 680K)';
        } else if (pkgKey === 'platinum') {
          bookPackageSelect.value = 'Paket Platinum (Full Day 6-9 Jam - 850K)';
        }
      }
      const bookSection = document.getElementById('book-visit');
      if (bookSection) {
        bookSection.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
          document.getElementById('book-name')?.focus();
        }, 500);
      }
    });
  });

  // 8B. RENDER PROSESI & LOGIKA FORM BOOKING
  const bookAdatSelect = document.getElementById('book-adat');
  const processionGroup = document.getElementById('procession-checkbox-group');
  const formAdatRecomText = document.getElementById('form-adat-recommendation-text');
  const bookPackageSelect = document.getElementById('book-package');

  const renderProcessionCheckboxes = (adatKey) => {
    if (!processionGroup) return;
    const data = ADAT_DATABASE[adatKey] || ADAT_DATABASE.jawa;
    
    let html = '';
    data.processions.forEach((proc, idx) => {
      const isChecked = data.defaultChecked.includes(idx);
      const inputId = `proc_${adatKey}_${idx}`;
      const checkedClass = "flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all duration-200 text-sm bg-gradient-to-r from-amber-500/20 to-yellow-400/10 border-amber-400 text-amber-100 shadow-md shadow-amber-500/20 ring-1 ring-amber-400/30";
      const uncheckedClass = "flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all duration-200 text-sm bg-navy/50 border-slate-600/60 text-gray-400 hover:border-amber-500/40 hover:bg-navy/80 hover:text-gray-200";
      html += `
        <label for="${inputId}" class="${isChecked ? checkedClass : uncheckedClass}">
          <span class="shrink-0 w-5 h-5 rounded flex items-center justify-center border-2 transition-all duration-200 ${isChecked ? 'bg-amber-400 border-amber-400' : 'bg-transparent border-slate-500'}">
            ${isChecked ? '<svg class="w-3 h-3 text-navy" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3.5"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>' : ''}
          </span>
          <input 
            type="checkbox" 
            id="${inputId}" 
            value="${proc}" 
            ${isChecked ? 'checked' : ''} 
            class="procession-checkbox sr-only"
            onchange="(function(el){
              const lbl = el.closest('label');
              const icon = lbl.querySelector('span.shrink-0');
              const checked = '${checkedClass.replace(/'/g,"\\'")}';
              const unchecked = '${uncheckedClass.replace(/'/g,"\\'")}';
              if(el.checked){
                lbl.className = checked;
                icon.className = 'shrink-0 w-5 h-5 rounded flex items-center justify-center border-2 transition-all duration-200 bg-amber-400 border-amber-400';
                icon.innerHTML = '<svg class=\\'w-3 h-3 text-navy\\' fill=\\'none\\' viewBox=\\'0 0 24 24\\' stroke=\\'currentColor\\' stroke-width=\\'3.5\\'><path stroke-linecap=\\'round\\' stroke-linejoin=\\'round\\' d=\\'M5 13l4 4L19 7\\'/></svg>';
              } else {
                lbl.className = unchecked;
                icon.className = 'shrink-0 w-5 h-5 rounded flex items-center justify-center border-2 transition-all duration-200 bg-transparent border-slate-500';
                icon.innerHTML = '';
              }
            })(this)"
          >
          <span class="select-none leading-snug font-medium">${proc}</span>
        </label>
      `;
    });
    processionGroup.innerHTML = html;
  };

  const applyAdatToForm = (adatKey) => {
    const data = ADAT_DATABASE[adatKey] || ADAT_DATABASE.jawa;

    if (bookAdatSelect) {
      bookAdatSelect.value = adatKey;
    }

    if (formAdatRecomText) {
      formAdatRecomText.innerHTML = `Rekomendasi untuk <strong>${data.name} (${data.duration})</strong>: Disarankan memilih <strong>${data.packageValue}</strong> agar seluruh rangkaian prosesi terabadikan maksimal.`;
    }

    if (bookPackageSelect) {
      bookPackageSelect.value = data.packageValue;
    }

    renderProcessionCheckboxes(adatKey);
  };

  if (bookAdatSelect) {
    bookAdatSelect.addEventListener('change', (e) => {
      applyAdatToForm(e.target.value);
    });

    // Inisialisasi awal prosesi nikahan
    applyAdatToForm(bookAdatSelect.value || 'jawa');
  }

  // SUBMIT FORM KE WHATSAPP DENGAN ADAT & PROSESI LENGKAP
  const bookingForm = document.getElementById('quick-booking-form');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('book-name')?.value.trim() || '';
      const date = document.getElementById('book-date')?.value || '';
      const venue = document.getElementById('book-venue')?.value.trim() || '';
      const adatKey = document.getElementById('book-adat')?.value || 'jawa';
      const adatData = ADAT_DATABASE[adatKey] || ADAT_DATABASE.jawa;
      const pkg = document.getElementById('book-package')?.value || '';
      const notes = document.getElementById('book-notes')?.value.trim() || '';

      // Kumpulkan prosesi yang dicentang
      const checkedBoxes = document.querySelectorAll('.procession-checkbox:checked');
      const selectedProcesses = Array.from(checkedBoxes).map(cb => cb.value);
      const processString = selectedProcesses.length > 0 ? selectedProcesses.join(', ') : 'Belum ditentukan';

      let message = `Halo Moment by Syl, saya ingin reservasi jadwal Wedding Content Creator:\n\n` +
        `• Nama Pasangan: ${name}\n` +
        `• Tanggal Acara: ${date}\n` +
        `• Lokasi / Venue: ${venue}\n` +
        `• Gaya Adat: ${adatData.name}\n` +
        `• Estimasi Durasi Adat: ${adatData.duration}\n` +
        `• Prosesi yang Ingin Diliput: ${processString}\n` +
        `• Pilihan Paket: ${pkg}\n`;

      if (notes) {
        message += `• Catatan Khusus: ${notes}\n`;
      }

      message += `\nMohon informasi apakah jadwal tanggal tersebut masih available? Terima kasih!`;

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
