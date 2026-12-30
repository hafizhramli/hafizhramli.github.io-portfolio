(() => {
  // Mobile navigation toggle
  const menuBtn = document.getElementById('mobile-menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
      const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!expanded));
      mobileNav.classList.toggle('hidden', expanded);
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuBtn.setAttribute('aria-expanded', 'false');
        mobileNav.classList.add('hidden');
      });
    });
  }

  // Portfolio category filter
  const filterButtons = document.querySelectorAll('[data-filter-btn]');
  const projectCards = document.querySelectorAll('[data-project-card]');
  const filterStatus = document.getElementById('portfolio-filter-status');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.filterBtn;

      filterButtons.forEach((other) => {
        const isActive = other === btn;
        other.setAttribute('aria-pressed', String(isActive));
        other.classList.toggle('bg-gradient-accent', isActive);
        other.classList.toggle('text-white', isActive);
        other.classList.toggle('bg-white/[0.08]', !isActive);
        other.classList.toggle('text-[#c6c6c6]', !isActive);
      });

      let visibleCount = 0;
      projectCards.forEach((card) => {
        const categories = (card.dataset.category || '').split(',').map((s) => s.trim());
        const show = selected === 'all' || categories.includes(selected);
        card.hidden = !show;
        if (show) visibleCount += 1;
      });

      if (filterStatus) {
        filterStatus.textContent = `Menampilkan ${visibleCount} proyek.`;
      }
    });
  });

  // Toast helper
  const toast = document.getElementById('action-toast');
  let toastTimer;
  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove('opacity-0', 'pointer-events-none');
    toast.classList.add('opacity-100');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.add('opacity-0', 'pointer-events-none');
      toast.classList.remove('opacity-100');
    }, 3500);
  };

  // Feedback toast when opening CV PDF in a new tab
  document.querySelectorAll('[data-download-cv]').forEach((link) => {
    link.addEventListener('click', () => {
      showToast('Membuka CV Hafizh Ramli (PDF) di tab baru.');
    });
  });

  // Project case study details from portfolio PDF
  const PROJECTS = {
    krops: {
      meta: '01 · Apple Developer Academy (Cohort 2026)',
      title: 'Krops — Precision Fertilization untuk Petani Sawit Mandiri',
      subtitle: 'IoT Engineer · Team Project (8 anggota) · Mar – Des 2026',
      tech: ['Swift', 'SwiftUI', 'Swift Testing', 'SwiftData', 'CloudKit', 'WeatherKit', 'MapKit', 'CoreML', 'C++', 'CoreBluetooth'],
      images: [
        { src: './assets/images/krops-image-1.png', alt: 'Tampilan aplikasi mobile Krops 1' },
        { src: './assets/images/krops-image-2.png', alt: 'Tampilan aplikasi mobile Krops 2' },
        { src: './assets/images/krops-image-3.png', alt: 'Tampilan aplikasi mobile Krops 3' },
        { src: './assets/images/krops-desktop.png', alt: 'Tampilan aplikasi macOS desktop Krops' }
      ],
      sections: [
        {
          heading: 'Peran Spesifik',
          text: 'IoT Engineer — merangkai drone dan menyolder rangkaian elektronik untuk sistem perangkat keras Krops.'
        },
        {
          heading: 'Problem',
          text: 'Menilai kondisi pohon sawit dari darat atau lewat uji lab memakan waktu, mahal, dan cakupannya terbatas. Akibatnya petani sering memupuk secara seragam padahal kebutuhan tiap pohon berbeda.'
        },
        {
          heading: 'Solusi',
          text: 'Aplikasi yang membantu petani sawit mandiri menilai kondisi pohon lewat citra drone, menemukan area yang perlu perhatian, dan memutuskan pemupukan berdasarkan kebutuhan tiap pohon, didukung alat penabur pupuk otomatis agar pemberian dosis presisi.'
        },
        {
          heading: 'Fitur Utama & Riset Lapangan',
          list: [
            'Drone photo assessment: drone berkamera RGB memotret kebun dari udara, lalu aplikasi macOS menganalisis tingkat kehijauan pohon sawit.',
            'Farm condition mapping: peta interaktif mengelompokkan pohon ke dalam zona dan menandai area yang perlu diperiksa lebih dekat.',
            'Rekomendasi pupuk & perencanaan biaya: jenis dan jumlah pupuk per zona atau per pohon, riwayat keseimbangan nutrisi, serta perbandingan biaya dengan anggaran petani.',
            'Jadwal & progres pemupukan: timeline periode pemupukan, waktu aplikasi, masa tunggu, dengan penanda tugas selesai.',
            'Automatic fertilizer dosing: smart spreader menaburkan dosis rekomendasi tiap pohon secara otomatis saat pemupukan.',
            'Riset lapangan: Sebagai final challenge, tim turun langsung ke lapangan, tidak hanya bekerja dari balik layar.'
          ]
        },
        {
          heading: 'Dampak yang Dituju',
          text: 'Mengurangi pemborosan pupuk dan limpasan nutrisi, serta berpotensi menekan kebutuhan perluasan lahan lewat peningkatan produktivitas kebun yang ada.'
        }
      ]
    },
    'pushup-tracker': {
      meta: '01 · Apple Developer Academy (Cohort 2026)',
      title: 'Push-Up Tracker — Real-Time Computer Vision & Pose Estimation',
      subtitle: 'iOS Developer · Solo Project · 2026',
      tech: ['Apple Vision Framework', 'CoreML', 'SwiftUI'],
      images: [
        { src: './assets/images/push-up-tracker-image-1.png', alt: 'Tampilan Push-Up Tracker — Fase UP' },
        { src: './assets/images/push-up-tracker-image-2.png', alt: 'Tampilan Push-Up Tracker — Fase DOWN' }
      ],
      sections: [
        {
          heading: 'Problem',
          text: 'Pegiat kebugaran yang belajar dari video online tanpa pelatih sering berolahraga dengan postur salah (punggung melengkung, tekukan siku kurang), yang memicu cedera sendi.'
        },
        {
          heading: 'Solusi',
          text: 'Aplikasi iOS yang memakai on-device computer vision body pose detection untuk menganalisis titik rangka (bahu, siku, pinggul) secara real-time lewat kamera iPhone.'
        },
        {
          heading: 'Keputusan Teknis',
          text: 'Menerapkan ambang batas sudut antara siku dan bidang bahu sehingga hanya repetisi yang valid yang dihitung.'
        }
      ]
    },
    redire: {
      meta: '01 · Apple Developer Academy (Cohort 2026)',
      title: 'Redire — Manajemen Distraksi untuk Profesional WFH',
      subtitle: 'Game Component Developer · Team Project · 2026',
      tech: ['AppIntents', 'UserNotifications', 'SwiftUI', 'Gamification'],
      images: [
        { src: './assets/images/redire-image-1.png', alt: 'Tampilan aplikasi Redire 1' },
        { src: './assets/images/redire-image-2.png', alt: 'Tampilan aplikasi Redire 2' },
        { src: './assets/images/redire-image-3.png', alt: 'Tampilan aplikasi Redire 3' }
      ],
      sections: [
        {
          heading: 'Peran Spesifik',
          text: 'Game Component Developer — membuat komponen game untuk fitur gamifikasi.'
        },
        {
          heading: 'Problem',
          text: 'Scrolling ponsel tak terencana saat jeda kerja remote berkembang menjadi prokrastinasi berkepanjangan.'
        },
        {
          heading: 'Solusi',
          text: 'Memanfaatkan AppIntents dan UserNotifications untuk transisi bertahap dan nudge yang lembut, dipadukan dengan "Badge Collection" bergaya gamifikasi yang menghargai interval kerja tanpa gangguan.'
        }
      ]
    },
    spitch: {
      meta: '01 · Apple Developer Academy (Cohort 2026)',
      title: 'Spitch — Speech & Paralinguistic AI Analyzer',
      subtitle: 'UI/UX Designer · Team Project · 2026',
      tech: ['Speech Framework', 'AVFoundation', 'SwiftUI'],
      images: [
        { src: './assets/images/pitching-image-1.png', alt: 'Tampilan aplikasi Spitch 1' },
        { src: './assets/images/pitching-image-2.png', alt: 'Tampilan aplikasi Spitch 2' },
        { src: './assets/images/pitching-image-3.png', alt: 'Tampilan aplikasi Spitch 3' }
      ],
      sections: [
        {
          heading: 'Problem',
          text: 'Atribut paralinguistik (tempo, kejelasan vokal, intonasi nada) berperan besar pada efektivitas public speaking, tetapi presenter tidak punya cara objektif untuk mengevaluasi diri sebelum tampil.'
        },
        {
          heading: 'Solusi',
          text: 'Aplikasi yang merekam pidato dan menganalisis kecepatan bicara (WPM), kejelasan artikulasi, dan variasi nada, lalu menyajikan ringkasan pasca-presentasi.'
        },
        {
          heading: 'Keputusan Teknis',
          text: 'Mengintegrasikan Speech framework Apple dengan analisis sinyal audio kustom via AVFoundation; mendefinisikan dashboard KPI visual untuk skor artikulasi dan rekomendasi tempo.'
        }
      ]
    },
    move2unlock: {
      meta: '01 · Apple Developer Academy (Cohort 2026)',
      title: 'Move2Unlock — Memutus Kebiasaan Screen Time Kompulsif',
      subtitle: 'iOS Developer · Solo Project · 2026',
      tech: ['CoreMotion', 'Screen Time API', 'ManagedSettings', 'SwiftUI'],
      images: [
        { src: './assets/images/m2u-image-1.png', alt: 'Tampilan aplikasi Move2Unlock 1' },
        { src: './assets/images/m2u-image-2.png', alt: 'Tampilan aplikasi Move2Unlock 2' }
      ],
      sections: [
        {
          heading: 'Problem',
          text: 'Kebiasaan mengecek ponsel secara kompulsif dan "brain rot" akibat algoritma: rentang perhatian memendek dan kelelahan kognitif.'
        },
        {
          heading: 'Solusi',
          text: 'Hambatan yang disengaja: pengguna memilih aplikasi sosial yang membuat kecanduan, lalu harus menyelesaikan tantangan gerak fisik singkat (dideteksi lewat CoreMotion dan Screen Time API / ManagedSettings) sebelum aplikasi terbuka.'
        },
        {
          heading: 'Dampak',
          text: 'Mengganti scrolling pasif tanpa sadar dengan aktivasi fisik yang disadari.'
        }
      ]
    },
    kenbo: {
      meta: '01 · Apple Developer Academy (Cohort 2026)',
      title: 'Kenbo — Microbreak Gamifikasi untuk Pelajar',
      subtitle: 'iOS Developer · Team Project · 2026',
      tech: ['ARKit', 'CoreMotion', 'SwiftUI'],
      images: [
        { src: './assets/images/kenbo-image-1.png', alt: 'Tampilan aplikasi Kenbo 1' },
        { src: './assets/images/kenbo-image-2.png', alt: 'Tampilan aplikasi Kenbo 2' }
      ],
      sections: [
        {
          heading: 'Problem',
          text: 'Pelajar kehilangan jejak waktu saat belajar intensif sehingga mengalami ketegangan fisik.'
        },
        {
          heading: 'Solusi',
          text: 'Deteksi peregangan berbasis sensor melalui ARKit dan CoreMotion, terhubung dengan virtual pet bergaya RPG yang mendapat XP dan naik level saat pengguna rutin beristirahat secara ergonomis.'
        }
      ]
    },
    'qa-erecruitment': {
      meta: '02 · Datasea (Klien: Perusahaan Multinasional)',
      title: 'Quality Assurance Engineer — Enterprise E-Recruitment Platform',
      subtitle: 'Quality Assurance Engineer · Mar 2024 – Jun 2025 · Skala 3.000+ pengguna aktif',
      tech: ['Azure DevOps', 'Postman', 'SQL Server'],
      images: [
        { src: './assets/images/buma-image-1.png', alt: 'Tampilan Enterprise E-Recruitment Platform 1' },
        { src: './assets/images/buma-image-2.png', alt: 'Tampilan Enterprise E-Recruitment Platform 2' }
      ],
      liveSystems: ['career-dev.bukitmakmur.com', 'bspace2-fe-dev.bukitmakmur.com'],
      sections: [
        {
          heading: 'Tantangan',
          text: 'Klien multinasional menjalankan rekrutmen operasional bervolume tinggi di banyak lokasi. Proses lama mengalami banyak pelamar yang berhenti di tengah proses, status wawancara kandidat yang tidak terlacak, dan masalah konkurensi saat periode rekrutmen puncak.'
        },
        {
          heading: 'Kontribusi & Dampak',
          list: [
            'Merancang dan menjalankan 150+ test case fungsional, API (Postman), dan antarmuka (UI).',
            'Mencatat, melacak, dan memverifikasi perbaikan bug bersama developer melalui Azure DevOps.',
            'Memantau alur data end-to-end untuk menangkap defect regresi pada edge case sebelum rilis ke pengguna.',
            'Mendukung deployment yang stabil untuk 3.000+ pengguna terdaftar (pelamar & tim HR korporat).',
            'Menurunkan defect kritis yang lolos ke produksi sebesar 65% di seluruh siklus rilis.'
          ]
        }
      ]
    },
    'sa-bi-portal': {
      meta: '03 · Datasea',
      title: 'System Analyst — Business Intelligence (BI) Portal',
      subtitle: 'System Analyst · Jan – Jun 2024 · Domain BI, ETL & Pelaporan Keuangan',
      tech: ['BRD / FSD', 'System Blueprint', 'Wireframe', 'Data Validation Rules'],
      images: [
        { src: './assets/images/bi-image-1.png', alt: 'Tampilan BI Portal — Analisis dan Blueprint Sistem 1' },
        { src: './assets/images/bi-image-2.png', alt: 'Tampilan BI Portal — Analisis dan Blueprint Sistem 2' }
      ],
      sections: [
        {
          heading: 'Tantangan',
          text: 'Tim operasional dan manajemen mengandalkan spreadsheet Excel manual dan tidak terstandar untuk pelaporan harian. Konsolidasi kinerja bulanan memakan ratusan jam kerja copy-paste dan menimbulkan kesalahan integritas data (sekitar 8,4% selisih), sehingga menunda keputusan eksekutif.'
        },
        {
          heading: 'Kontribusi',
          list: [
            'Menggali kebutuhan bisnis dari pengguna operasional dan manajemen, lalu menerjemahkannya menjadi dokumen BRD/FSD.',
            'Merancang blueprint sistem dan wireframe BI Portal sebagai acuan tim pengembang.',
            'Mendefinisikan aturan bisnis validasi data (verifikasi skema, deteksi anomali, konversi mata uang) yang kemudian diimplementasikan pada fase pengembangan.',
            'Menjaga kesesuaian antara kebutuhan bisnis dan eksekusi engineering.'
          ]
        }
      ]
    },
    'web-bi-portal': {
      meta: '04 · Datasea',
      title: 'Web Developer — Business Intelligence (BI) Portal',
      subtitle: 'Web Developer · Mar – Des 2023 · Domain BI, ETL & Pelaporan Operasional',
      tech: ['PHP', 'JavaScript', 'SQL', 'Automated ETL'],
      images: [
        { src: './assets/images/bi-image-1.png', alt: 'Tampilan BI Portal — Automated ETL dan Dashboard 1' },
        { src: './assets/images/bi-image-2.png', alt: 'Tampilan BI Portal — Automated ETL dan Dashboard 2' }
      ],
      sections: [
        {
          heading: 'Solusi & Arsitektur',
          list: [
            'Automated Ingestion: endpoint yang memvalidasi, mem-parsing, dan membersihkan berbagai format Excel/CSV.',
            'Business Rule Engine: logika validasi otomatis (verifikasi skema, deteksi anomali, konversi mata uang) sebelum data dimuat ke tabel relasional SQL yang ternormalisasi.',
            'Executive Dashboards: antarmuka pelaporan terpadu agar stakeholder dapat melihat metrik operasional secara real-time.'
          ]
        },
        {
          heading: 'Dampak Terukur',
          list: [
            'Mengotomatiskan 90% pekerjaan manipulasi data manual, menghemat 30+ jam/minggu beban administratif.',
            'Menghilangkan kesalahan rekonsiliasi data dan mencapai akurasi pelaporan 99,8%.'
          ]
        }
      ]
    },
    'nobu-bank': {
      meta: '05 · Ocean Innovation Technology',
      title: 'Mobile Banking Nobu Bank — Software Engineer Intern',
      subtitle: 'Software Engineer Intern · Agu – Nov 2022 · Agile / Scrum',
      tech: ['Mobile Banking', 'Nobu Neopay', 'Nobu Superapps', 'Agile / Scrum'],
      sections: [
        {
          heading: 'Kontribusi & Pengalaman',
          list: [
            'Berkontribusi pada pengembangan fitur baru dan pemeliharaan inti aplikasi mobile banking Nobu Bank (Nobu Neopay & Nobu Superapps).',
            'Berkolaborasi dengan tim engineering dan QA dalam siklus delivery Agile/Scrum.',
            'Pertama kali terpapar pada standar kualitas, keamanan, dan alur rilis sistem fintech skala produksi.'
          ]
        }
      ]
    },
    'plant-factory': {
      meta: '06 · Universitas Andalas, Sumatera Barat',
      title: 'Automated Plant Factory Control System for Three Vegetable Varieties',
      subtitle: 'Skripsi / Penelitian Akademik (Teknik Komputer) · 2020 – 2021',
      tech: ['Mikrokontroler', 'Bahasa C', 'Sensor', 'Android'],
      images: [
        { src: './assets/images/skripsi-2.png', alt: 'Tampilan prototipe Automated Plant Factory Control System' },
        { src: './assets/images/skripsi-android.png', alt: 'Tampilan aplikasi Android Automated Plant Factory Control System 1' },
        { src: './assets/images/skripsi-android-2.png', alt: 'Tampilan aplikasi Android Automated Plant Factory Control System 2' }
      ],
      sections: [
        {
          heading: 'Ringkasan Penelitian',
          list: [
            'Merancang sistem kontrol otomatis untuk plant factory yang mengatur kondisi tumbuh tiga varietas sayuran menggunakan mikrokontroler dan sensor.',
            'Mengintegrasikan perangkat keras dan perangkat lunak: pemrograman mikrokontroler dengan C, pembacaan sensor, serta aplikasi Android untuk pemantauan dan kendali.',
            'Hasil penelitian dipublikasikan secara akademik.'
          ]
        }
      ]
    }
  };

  // Native <dialog> modal handling
  const modal = document.getElementById('project-modal');
  const modalMeta = document.getElementById('project-modal-meta');
  const modalTitle = document.getElementById('project-modal-title');
  const modalSubtitle = document.getElementById('project-modal-subtitle');
  const modalBody = document.getElementById('project-modal-body');

  const renderProjectModal = (projectId) => {
    const project = PROJECTS[projectId];
    if (!project || !modal || !modalBody) return;

    modalMeta.textContent = project.meta;
    modalTitle.textContent = project.title;
    modalSubtitle.textContent = project.subtitle;
    modalBody.replaceChildren();

    if (project.images?.length) {
      const galleryBlock = document.createElement('section');
      const h2 = document.createElement('h2');
      h2.className = 'text-sm font-bold uppercase tracking-wider text-[#fd6f00]';
      h2.textContent = 'Pratinjau Aplikasi';
      galleryBlock.append(h2);

      const grid = document.createElement('div');
      grid.className = 'mt-3 flex flex-wrap items-center justify-center gap-4 rounded-[14px] border border-white/10 bg-black/30 p-4';
      project.images.forEach((imgData) => {
        const img = document.createElement('img');
        img.src = encodeURI(imgData.src);
        img.alt = imgData.alt;
        img.loading = 'lazy';
        img.className = 'max-h-[340px] w-auto object-contain drop-shadow-xl';
        grid.append(img);
      });
      galleryBlock.append(grid);
      modalBody.append(galleryBlock);
    }

    project.sections.forEach((sec) => {
      const block = document.createElement('section');
      const h2 = document.createElement('h2');
      h2.className = 'text-sm font-bold uppercase tracking-wider text-[#fd6f00]';
      h2.textContent = sec.heading;
      block.append(h2);

      if (sec.text) {
        const p = document.createElement('p');
        p.className = 'mt-1.5 text-[15px] leading-relaxed text-[#d4d4d4]';
        p.textContent = sec.text;
        block.append(p);
      }

      if (sec.list) {
        const ul = document.createElement('ul');
        ul.className = 'mt-2 flex list-disc flex-col gap-1.5 pl-5 text-[15px] text-[#d4d4d4]';
        sec.list.forEach((item) => {
          const li = document.createElement('li');
          li.textContent = item;
          ul.append(li);
        });
        block.append(ul);
      }

      modalBody.append(block);
    });

    if (project.liveSystems?.length) {
      const liveBlock = document.createElement('section');
      const h2 = document.createElement('h2');
      h2.className = 'text-sm font-bold uppercase tracking-wider text-[#fd6f00]';
      h2.textContent = 'Live Systems';
      liveBlock.append(h2);

      const list = document.createElement('div');
      list.className = 'pill-group mt-2 gap-2';
      project.liveSystems.forEach((host) => {
        const badge = document.createElement('code');
        badge.className = 'rounded-md border border-white/10 bg-white/[0.05] px-2.5 py-1 text-xs font-semibold text-white';
        badge.textContent = host;
        list.append(badge);
      });
      liveBlock.append(list);
      modalBody.append(liveBlock);
    }

    if (project.tech?.length) {
      const techBlock = document.createElement('section');
      const h2 = document.createElement('h2');
      h2.className = 'text-sm font-bold uppercase tracking-wider text-[#fd6f00]';
      h2.textContent = 'Teknologi & Perangkat';
      techBlock.append(h2);

      const pillList = document.createElement('div');
      pillList.className = 'pill-group mt-2 gap-2';
      project.tech.forEach((item) => {
        const span = document.createElement('span');
        span.className = 'rounded-md bg-white/[0.07] px-2.5 py-1 text-xs font-semibold text-[#e5e5e5]';
        span.textContent = item;
        pillList.append(span);
      });
      techBlock.append(pillList);
      modalBody.append(techBlock);
    }

    modal.showModal();
    modalBody.scrollTop = 0;
  };

  document.querySelectorAll('[data-open-project]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      renderProjectModal(trigger.dataset.openProject);
    });
  });

  if (modal) {
    modal.addEventListener('close', () => {
      modal.returnValue = '';
    });

    // Fallback light-dismiss for browsers without <dialog closedby> support (e.g. Safari)
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const isOutsideDialog = (e, dialog) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      modal.addEventListener('pointerdown', (e) => {
        pressedOutside = isOutsideDialog(e, modal);
      });
      modal.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutsideDialog(e, modal)) {
          modal.close();
        }
        pressedOutside = false;
      });
    }
  }
})();
