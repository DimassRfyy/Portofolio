export const portfolioData = {
  personal: {
    name: "Muhammad Dimas Rafi",
    shortName: "Dimas",
    title: "Software, Fullstack & Mobile Developer",
    subtitle: "Fullstack & Mobile Developer dedicated to building scalable web applications, robust backend systems, and modern digital experiences—enhanced with Flutter and AI capabilities.",
    location: "Kota Bekasi, Indonesia",
    status: "Available for projects & full-time roles",
    bio: "Hello there! I'm Muhammad Dimas Rafi, a Software & Fullstack Developer focused on creating reliable, scalable, and user-centric applications. From designing resilient backend architectures with Laravel and MySQL to crafting responsive web interfaces with React and Tailwind CSS, as well as cross-platform mobile apps with Flutter, I take pride in delivering maintainable, high-impact software. I also leverage modern AI-assisted tools to streamline development, accelerate problem-solving, and ensure clean code standards.",
    whatsapp: "6282130869378",
    email: "m.dimas.rafi12@gmail.com",
    cvUrl: "https://drive.google.com/file/d/1Pqdz88VvUUJGonHNj5mX_OtMswa4mQ-Z/view?usp=sharing",
    socials: [
      { name: "GitHub", url: "https://github.com/DimassRfyy", icon: "Github" },
      { name: "LinkedIn", url: "https://www.linkedin.com/in/muhammad-dimas-rafi", icon: "Linkedin" },
      { name: "Instagram", url: "https://www.instagram.com/dimass_rfyy/", icon: "Instagram" },
      { name: "WhatsApp", url: "https://wa.me/6282130869378", icon: "MessageSquare" }
    ],
    stats: [
      { label: "Repositories on GitHub", value: "30+" },
      { label: "Production & Internships", value: "5+" },
      { label: "Core Tech Expertise", value: "Fullstack & Mobile" },
      { label: "Evaluation Grade", value: "100/100 (A)" }
    ]
  },

  skills: [
    {
      category: "Frontend",
      items: [
        { name: "Next.js", level: "Advanced", icon: "/images/icon/nextjs.svg", highlight: "App Router, SSR, Fullstack React" },
        { name: "React.js", level: "Advanced", icon: "/images/icon/react.svg", highlight: "Hooks, SPA, Component Architecture" },
        { name: "JavaScript (ES6+)", level: "Advanced", icon: "/images/icon/javascript.svg", highlight: "Async/Await, DOM, Modern Standards" },
        { name: "TypeScript", level: "Intermediate", icon: "/images/icon/typescript.svg", highlight: "Type Safety, Interfaces, Generics" },
        { name: "Tailwind CSS", level: "Advanced", icon: "/images/icon/tailwindcss.svg", highlight: "Responsive Design, Theming, Utility-First" },
        { name: "HTML5 & Semantic", level: "Expert", icon: "/images/icon/html.svg", highlight: "SEO, Accessibility, Web Standards" },
        { name: "CSS3 & SASS", level: "Advanced", icon: "/images/icon/css.svg", highlight: "Animations, Flexbox & Grid Layouts" },
      ]
    },
    {
      category: "Backend & Databases",
      items: [
        { name: "Laravel", level: "Advanced", icon: "/images/icon/laravel-svgrepo-com.svg", highlight: "MVC, Eloquent ORM, Blade & APIs" },
        { name: "Python", level: "Intermediate", icon: "/images/icon/python.svg", highlight: "Scripting, Automation, OOP" },
        { name: "PHP", level: "Advanced", icon: "/images/icon/php.svg", highlight: "OOP, Clean Code, Design Patterns" },
        { name: "MySQL / MariaDB", level: "Advanced", icon: "/images/icon/mysql.svg", highlight: "Relational Modeling, Query Optimization" },
        { name: "RESTful APIs", level: "Advanced", icon: "/images/icon/api.svg", highlight: "API Integration, JSON, Validation & Auth" },
        { name: "RBAC & Authorization", level: "Advanced", icon: "/images/icon/security.svg", highlight: "Role-Based Access Control, Permission Management" },
      ]
    },
    {
      category: "Mobile Development",
      items: [
        { name: "Flutter", level: "Intermediate", icon: "/images/icon/flutter.svg", highlight: "Cross-Platform iOS & Android, UI Widgets" },
        { name: "Dart", level: "Intermediate", icon: "/images/icon/dart.svg", highlight: "OOP, Async/Await, Reactive Streams" },
        { name: "Dependency Injection", level: "Intermediate", icon: "/images/icon/di.svg", highlight: "get_it, injectable, Clean Architecture" },
        { name: "Mobile Unit Testing", level: "Intermediate", icon: "/images/icon/testing.svg", highlight: "Unit Testing, Mocks, Stability Assurance" },
      ]
    },
    {
      category: "DevOps & Tools",
      items: [
        { name: "Git & GitHub", level: "Advanced", icon: "/images/icon/git.svg", highlight: "Version Control, Branching, CI/CD Workflows" },
        { name: "CI/CD & Best Practices", level: "Intermediate", icon: "/images/icon/cicd.svg", highlight: "CI/CD Practices, Performance Tuning, Clean Code" },
        { name: "Docker", level: "Intermediate", icon: "/images/icon/docker.svg", highlight: "Containers, Development Environments" },
        { name: "Postman", level: "Advanced", icon: "/images/icon/postman.svg", highlight: "API Testing, Mocking, Endpoint Validation" },
        { name: "AI Tools & Workflows", level: "Advanced", icon: "/images/icon/ai.svg", highlight: "Productivity, Prompting & Workflow Automation" },
        { name: "Figma to Code", level: "Advanced", icon: "/images/icon/figma.svg", highlight: "Pixel-Perfect Implementation, Design Tokens" },
      ]
    }
  ],

  projects: [
    {
      id: "majadigi-app",
      title: "Majadigi — Mobile Public Service App",
      category: "Mobile",
      description: "Aplikasi mobile layanan publik Pemerintah Provinsi Jawa Timur untuk mempermudah akses layanan digital masyarakat, dikembangkan menggunakan Flutter & Dart dengan arsitektur Dependency Injection dan telah diunduh lebih dari 1.000 kali di Google Play Store.",
      image: "/images/majadigi.webp",
      tags: ["Flutter", "Dart", "REST API", "Mobile App"],
      liveUrl: "https://play.google.com/store/apps/details?id=id.go.jatimprov.majadigi",
      featured: true,
      color: "block-lime",
      highlights: [
        "Berkontribusi dalam pengembangan aplikasi mobile layanan publik Pemprov Jatim menggunakan Flutter & Dart",
        "Penerapan Dependency Injection menggunakan get_it dan injectable untuk struktur kode yang terorganisasi dan mudah dipelihara",
        "Implementasi unit testing dan pengujian perangkat lunak untuk menjaga kestabilan dan keandalan fungsionalitas",
        "Aplikasi resmi telah diunduh lebih dari 1.000+ kali oleh masyarakat Jawa Timur di Google Play Store"
      ]
    },
    {
      id: "salonkita-lms",
      title: "Salonkita LMS Platform",
      category: "Fullstack",
      description: "Platform Learning Management System (LMS) interaktif berbasis web untuk program pelatihan profesional Beauty Artist di PT SalonKita Indonesia, mencakup modul materi, penugasan, sistem gamifikasi poin/badges, dan otomatisasi sertifikat digital bagi 100+ pengguna.",
      image: "/images/salonkita_lms.png",
      tags: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "Gamification", "LMS Platform"],
      liveUrl: "https://salonkita.net",
      featured: true,
      color: "block-pink",
      highlights: [
        "Pengembangan modul pembelajaran terpadu: kelas, materi pembelajaran, tugas, pengumpulan tugas, dan evaluasi hasil belajar",
        "Sistem gamifikasi interaktif: akumulasi poin, achievement atau badges, dan indikator progres partisipasi peserta",
        "Otomatisasi penerbitan & verifikasi sertifikat digital untuk kelulusan peserta pelatihan profesional",
        "Antarmuka responsif dengan Tailwind CSS yang telah digunakan aktif oleh lebih dari 100 pengguna di salonkita.net"
      ]
    },
    {
      id: "salonkita-pos",
      title: "Winni POS (Point of Sales)",
      category: "Fullstack",
      description: "Sistem Point of Sale (POS) berbasis web komprehensif untuk mendukung operasional salon dan bisnis ritel, mencakup manajemen transaksi, katalog produk & layanan, kasir kas real-time, pencetakan struk termal, dan analitik pendapatan.",
      image: "/images/winnipos.png",
      tags: ["Laravel", "MySQL", "Tailwind CSS", "JavaScript", "POS System"],
      liveUrl: "https://pos.salonkita.co.id",
      githubUrl: "https://github.com/DimassRfyy",
      featured: true,
      color: "block-mint",
      highlights: [
        "Mendukung operasional salon di pos.salonkita.co.id dan manajemen ritel Point of Sale",
        "Sistem kasir real-time dengan kalkulasi pesanan otomatis dan pencetakan struk termal",
        "Pengaturan hak akses peran (Role-Based Access Control) antara kasir dan manajemen",
        "Dashboard analitik omzet penjualan harian, inventaris, dan rekapitulasi data operasional"
      ]
    },
    {
      id: "winnicode-news",
      title: "Winnicode News Portal & CMS",
      category: "Fullstack",
      description: "Aplikasi portal berita berbasis web dengan sistem manajemen konten (CMS) redaksi, dashboard administrasi, pembagian hak akses pengguna (Role-Based Access Control), dan integrasi API untuk publikasi artikel secara terstruktur.",
      image: "/images/winnicode_news.jpg",
      tags: ["Laravel", "PHP", "MySQL", "RBAC", "News Portal CMS", "REST API"],
      liveUrl: "https://winnicode.com",
      githubUrl: "https://github.com/DimassRfyy",
      featured: true,
      color: "block-coral",
      highlights: [
        "Perancangan arsitektur antarmuka, implementasi frontend & backend Laravel, serta manajemen database MySQL",
        "Fitur pengelolaan konten berita, dashboard administrasi, dan sistem publikasi artikel",
        "Pengaturan hak akses pengguna berdasarkan peran (Role-Based Access Control / RBAC)",
        "Integrasi API, validasi data, automated testing, serta penerapan Git CI/CD workflow standar industri"
      ]
    },
    {
      id: "wmm-foundation",
      title: "WMM Foundation Website",
      category: "Fullstack",
      description: "Website resmi yayasan WMM Foundation yang menyediakan informasi program beasiswa Beauty Artist, pendaftaran mentor dan coach, donasi online, serta kemitraan CSR.",
      image: "/images/wmm_foundation.jpg",
      tags: ["Laravel", "PHP", "Tailwind CSS", "MySQL", "Foundation Portal"],
      liveUrl: "https://wmm.or.id",
      featured: false,
      color: "block-lilac",
      highlights: [
        "Portal pendaftaran beasiswa Beauty Artist dan manajemen calon penerima manfaat",
        "Fitur registrasi mentor dan coach profesional kecantikan secara terintegrasi",
        "Informasi donasi publik, kemitraan strategis yayasan, dan program CSR berkelanjutan",
        "Pengembangan antarmuka responsif dan ramah pengguna lintas peramban dan perangkat"
      ]
    },
    {
      id: "salonkita-company",
      title: "SalonKita Corporate Profile",
      category: "Frontend",
      description: "Website profil perusahaan PT SalonKita Indonesia untuk menyajikan informasi korporat resmi, katalog ekosistem produk digital kecantikan, visi misi perusahaan, dan kolaborasi bisnis.",
      image: "/images/salonkita_company.jpg",
      tags: ["Tailwind CSS", "JavaScript", "Responsive UI", "Company Profile"],
      liveUrl: "https://salonkita.co.id",
      featured: false,
      color: "block-mint",
      highlights: [
        "Penyajian profil korporat resmi dan portofolio solusi kecantikan digital",
        "Navigasi interaktif ke seluruh ekosistem SalonKita (LMS, POS, Yayasan WMM)",
        "Optimasi SEO, kecepatan pemuatan halaman, dan responsivitas mobile"
      ]
    },
    {
      id: "koskita",
      title: "KosKita Marketplace",
      category: "Fullstack",
      description: "Modern boarding house (kost) rental platform seamlessly integrated with Midtrans payment gateway, room filtering by location, automated billing, and tenant dashboard.",
      image: "/images/koskita.jpeg",
      tags: ["Laravel", "Midtrans Payment", "MySQL", "Tailwind CSS"],
      githubUrl: "https://github.com/DimassRfyy/KosKita",
      featured: false,
      color: "block-coral",
      highlights: [
        "Integrated Midtrans Payment Gateway (Virtual Account, QRIS, e-Wallet)",
        "Advanced filter by room facilities, location, and price tier",
        "Automated monthly invoice generation and verification",
        "Responsive tenant-to-owner messaging interface"
      ]
    },
    {
      id: "e-staycation",
      title: "E-Staycation",
      category: "Fullstack",
      description: "Full-featured vacation and hotel room reservation web platform with interactive room availability, reservation management, amenities showcase, and customer booking portal.",
      image: "/images/e-staycation.jpeg",
      tags: ["Laravel", "Bootstrap", "MySQL", "JavaScript", "Blade"],
      githubUrl: "https://github.com/DimassRfyy/E-Staycation",
      featured: false,
      color: "block-lilac",
      highlights: [
        "Multi-room booking and date range availability engine",
        "Dynamic hotel amenities and destination showcase",
        "Admin panel for room pricing, photos, and guest logs",
        "Mobile-optimized customer booking journey"
      ]
    },
    {
      id: "growhabit",
      title: "GrowHabit Tracking App",
      category: "Frontend",
      description: "Productivity and habit tracker application helping users build sustainable daily routines with streak tracking, visual milestone completion, and goal analytics.",
      image: "/images/growhabit.png",
      tags: ["React.js", "Tailwind CSS", "Local Storage", "Framer Motion"],
      githubUrl: "https://github.com/DimassRfyy",
      featured: false,
      color: "block-mint",
      highlights: [
        "Daily streak calculations and gamification rewards",
        "Customizable habit frequencies and reminders",
        "Smooth interactive micro-animations on task completion"
      ]
    }
  ],

  certificates: [
    {
      id: "bnsp-web-programmer",
      title: "Junior Web Programmer (BNSP)",
      issuer: "BNSP",
      date: "Certified 2025",
      image: "/images/Sertifikat Kompetensi Web Programmer.png",
      description: "Sertifikasi Kompetensi Nasional resmi Badan Nasional Sertifikasi Profesi (BNSP) melalui LSP Universitas Siliwangi pada kualifikasi Junior Web Programmer.",
      badge: "BNSP Certified"
    },
    {
      id: "magang-kominfo",
      title: "Diskominfo Jawa Timur",
      issuer: "Diskominfo Jawa Timur",
      date: "Certified 2026",
      image: "/images/sertif-kominfo.jpg",
      description: "Sertifikat resmi penyelesaian Program Magang Bidang Aplikasi Informatika di Dinas Komunikasi dan Informatika Jawa Timur pada proyek Majadigi dengan predikat BAIK.",
      badge: "Diskominfo Jatim"
    },
    {
      id: "rakamin",
      title: "Fullstack Web Development",
      issuer: "Rakamin Academy",
      date: "Certified 2023",
      image: "/images/rakamin-certificate.png",
      description: "Intensive training program covering modern web development, database modeling, RESTful API design, and team collaboration workflows.",
      badge: "Bootcamp Verified"
    },
    {
      id: "sertif3",
      title: "Software Development Competency",
      issuer: "Udemy",
      date: "Certified 2024",
      image: "/images/sertif3.jpg",
      description: "Demonstrated skills in practical algorithmic problem solving, web application lifecycle, and professional engineering practice.",
      badge: "Academic Honor"
    }
  ],

  experiences: [
    {
      role: "Web Software Engineer Freelance",
      organization: "PT SalonKita Indonesia",
      period: "Nov 2025 — Okt 2026",
      location: "Sleman, D.I. Yogyakarta, ID · Freelance",
      website: "https://salonkita.co.id",
      linkedin: "https://www.linkedin.com/company/salonkita",
      description: "Bertanggung jawab dalam pengembangan, pemeliharaan, dan peningkatan beberapa aplikasi web di lingkungan PT SalonKita Indonesia dan WMM Foundation, meliputi platform LMS, POS, website profil perusahaan, dan website yayasan.",
      responsibilities: [
        "Learning Management System (LMS) SalonKita (salonkita.net): Mengembangkan dan memelihara platform pembelajaran digital untuk mendukung program pelatihan Beauty Artist.",
        "SalonKita POS (pos.salonkita.co.id): Mendukung pengembangan dan pemeliharaan sistem Point of Sale (POS) untuk kebutuhan operasional salon.",
        "SalonKita Company Profile (salonkita.co.id): Mengembangkan dan memperbarui website profil perusahaan untuk menyajikan informasi perusahaan dan layanan digital.",
        "WMM Foundation (wmm.or.id): Mengembangkan dan memelihara website yayasan yang menyediakan informasi program beasiswa Beauty Artist, pendaftaran mentor dan coach, donasi, serta kemitraan.",
        "Terlibat dalam pengembangan fitur baru, perbaikan bug, penyesuaian antarmuka, pengelolaan database MySQL, serta pemeliharaan aplikasi sesuai kebutuhan proyek."
      ],
      tags: ["Laravel", "MySQL", "Tailwind CSS", "PHP"]
    },
    {
      role: "Mobile Developer Intern",
      organization: "Dinas Komunikasi dan Informatika Provinsi Jawa Timur",
      period: "Agt 2025 — Jan 2026",
      location: "Surabaya, Jawa Timur, ID · Magang (Bidang Aplikasi Informatika)",
      website: "https://kominfo.jatimprov.go.id",
      linkedin: "https://www.linkedin.com/in/muhammad-dimas-rafi",
      description: "Berperan sebagai Mobile Developer Intern pada proyek Majadigi, aplikasi layanan publik Pemerintah Provinsi Jawa Timur, dengan penempatan di Bidang Aplikasi Informatika.",
      responsibilities: [
        "Berkontribusi dalam pengembangan aplikasi mobile Majadigi menggunakan Flutter dan Dart untuk mendukung penyediaan layanan publik digital bagi masyarakat.",
        "Mempelajari dan mengimplementasikan fitur aplikasi berdasarkan kebutuhan pengembangan, termasuk penyusunan dokumentasi teknis untuk mendukung proses pengembangan dan pemeliharaan aplikasi.",
        "Melakukan pengujian perangkat lunak, termasuk implementasi unit testing, untuk membantu memastikan fungsionalitas aplikasi berjalan sesuai kebutuhan.",
        "Menyusun dokumentasi teknis terkait pengembangan Flutter serta memberikan usulan penerapan Dependency Injection menggunakan get_it dan injectable untuk mendukung struktur kode yang lebih terorganisasi dan mudah dipelihara.",
        "Berkontribusi pada pengembangan aplikasi Majadigi yang telah memperoleh lebih dari 1.000 unduhan di Google Play Store.",
        "Menyelesaikan program magang selama 6 bulan dengan total nilai 980, rata-rata 81,67, dan predikat Baik berdasarkan evaluasi resmi Dinas Komunikasi dan Informatika Provinsi Jawa Timur."
      ],
      tags: ["Flutter", "Dart", "REST API", "Unit Testing"]
    },
    {
      role: "Fullstack Web Specialist Intern",
      organization: "PT SalonKita Indonesia",
      period: "Apr 2025 — Okt 2025",
      location: "Sleman, D.I. Yogyakarta, ID · Magang",
      website: "https://salonkita.net",
      linkedin: "https://www.linkedin.com/company/salonkita",
      description: "Berperan sebagai Fullstack Web Specialist Intern di PT SalonKita Indonesia dengan tanggung jawab mengembangkan Learning Management System (LMS) berbasis web untuk mendukung pelaksanaan program pelatihan profesional Beauty Artist.",
      responsibilities: [
        "Mengembangkan aplikasi LMS menggunakan Laravel dan PHP, mencakup implementasi frontend, backend, serta pengelolaan database menggunakan MySQL.",
        "Mengembangkan modul pembelajaran yang mencakup pengelolaan kelas, materi pembelajaran, tugas, pengumpulan tugas, dan evaluasi peserta.",
        "Mengimplementasikan fitur gamifikasi berupa sistem poin, achievement atau badges, serta indikator progres pembelajaran untuk mendukung keterlibatan peserta dalam proses pelatihan.",
        "Mengembangkan fitur otomatisasi penerbitan sertifikat digital untuk mendukung proses administrasi dan penyelesaian pelatihan.",
        "Menyempurnakan antarmuka pengguna menggunakan Tailwind CSS agar aplikasi responsif dan dapat digunakan melalui berbagai perangkat.",
        "Berkontribusi dalam pengembangan dan pemeliharaan LMS yang telah digunakan oleh lebih dari 100 pengguna untuk mendukung aktivitas pelatihan profesional Beauty Artist."
      ],
      tags: ["Laravel", "MySQL", "Tailwind CSS", "PHP"]
    },
    {
      role: "Fullstack Software Developer",
      organization: "PT. Winnicode Garuda Teknologi",
      period: "Jan 2025 — Jun 2025",
      location: "Bandung, Jawa Barat, ID · Magang Mandiri Kampus Merdeka",
      website: "https://winnicode.com",
      linkedin: "https://www.linkedin.com/company/winnicodegarudateknologi",
      description: "Mengikuti program Magang Mandiri – Kampus Merdeka di PT Winnicode Garuda Teknologi sebagai Fullstack Software Developer dengan fokus pada pengembangan aplikasi portal berita berbasis web.",
      responsibilities: [
        "Mengembangkan aplikasi portal berita berbasis web menggunakan Laravel, PHP, dan MySQL, mencakup perancangan antarmuka, implementasi frontend dan backend, serta pengelolaan database.",
        "Mengembangkan fitur pengelolaan konten berita dan dashboard administrasi untuk mendukung proses pengelolaan serta publikasi artikel.",
        "Mengimplementasikan pengaturan hak akses pengguna berdasarkan peran (Role-Based Access Control) untuk mendukung pengelolaan akses pada aplikasi.",
        "Melakukan integrasi API, validasi data, serta pengujian aplikasi untuk memastikan fitur berjalan sesuai kebutuhan sistem.",
        "Menerapkan version control menggunakan Git serta mempelajari dan menerapkan praktik CI/CD, optimasi performa, clean code, dan dokumentasi teknis.",
        "Menyelesaikan program magang dengan nilai akhir 100,00 (A) berdasarkan evaluasi perusahaan, memperoleh nilai 100 pada seluruh 15 kategori kompetensi yang dinilai."
      ],
      tags: ["Laravel", "PHP", "MySQL", "REST API"]
    },
    {
      role: "Fullstack Program Participant",
      organization: "Rakamin Academy",
      period: "2023 — 2024",
      location: "Jakarta (Remote), ID · Intensive Bootcamp",
      website: "https://rakamin.com",
      linkedin: "https://www.linkedin.com/company/rakamin-academy/",
      description: "Completed intensive fullstack web development bootcamp covering modern web technologies, agile teamwork, and real-case enterprise problem solving.",
      responsibilities: [
        "Mastered fullstack web engineering principles, database modeling, and RESTful API standards.",
        "Implemented real-world problem sets under guidance of industry tech mentors.",
        "Practiced collaborative Git workflows and Agile sprint planning."
      ],
      tags: ["Fullstack", "REST API", "Git"]
    }
  ]
};
