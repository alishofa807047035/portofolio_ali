(function () {
  "use strict";

  const translations = {
    en: {
      nav_profile: "Profile",
      nav_educations: "Education",
      nav_experiences: "Experience",
      nav_projects: "Skills & Projects",
      nav_awards: "Awards",
      nav_contact: "Contact",
      hero_role: "Data Analyst | Backed by 15+ Years of Commercial & Sales Leadership",
      hero_tagline: "Transforming 15+ years of B2B sales experience across F&B, Pharmaceutical, Healthcare, and Laboratory sectors into data-driven commercial insights, BI dashboards, and strategic decision-making.",
      cta_projects: "View Projects",
      cta_contact: "Contact Me",
      cta_cv: "Download CV",
      sec_profile: "Profile",
      profile_summary: "Data Analyst with over 15 years of experience in the Food & Beverage (F&B), Pharmaceutical, Healthcare, and both Government and Private Laboratory sectors. Holds a Master of Agriculture with a GPA of 3.89/4.00 and a proven track record in team leadership, market expansion, dealer channel management, and direct sales strategies within East Java.",
      metric_1: "Years Experience (F&B, Pharma, Healthcare & Lab)",
      metric_2: "Consecutive Best Sales Supervisor (2021–2022)",
      metric_3: "Master's GPA (Universitas Jember)",
      sec_educations: "Education",
      edu_1_degree: "Master of Agriculture (S2)",
      edu_2_degree: "Bachelor of Chemistry (S1)",
      sec_experiences: "Experience",
      exp_1_period: "2024 – Present",
      exp_1_b1: "Responsible for strengthening the strategic position and expanding the business network of DKSH MESI in East Java through Dealer Channels and Direct Sales.",
      exp_1_b2: "Manage strategic accounts across Pharmaceutical Industry, F&B Industry, Universities, Government Labs, and External Labs.",
      exp_1_b3: "Identify new market opportunities and provide comprehensive laboratory solutions tailored to specific technical needs.",
      exp_1_b4: "Build and maintain long-term partnerships with clients to ensure business sustainability and market share growth.",
      exp_2_b1: "Awarded Best Marketing & Sales Supervisor for the Bioscience division in 2021 and 2022.",
      exp_2_b2: "Led and mentored a sales team to achieve annual revenue targets in hospital, private laboratory, and government institution segments.",
      exp_2_b3: "Developed integrated marketing strategies for Bioscience products to ensure effective market penetration and sustainable account growth.",
      exp_3_b1: "Acted as a technical product expert for laboratory and research instruments for government and private clients.",
      exp_3_b2: "Formulated product management strategies to expand market reach in the laboratory and pharmaceutical segments.",
      exp_3_b3: "Provided technical education and product demonstrations to healthcare and science professionals.",
      sec_skills_projects: "Skills & Projects",
      sub_skills: "Core Competencies",
      skill_sales: "Sales Strategy & Market Expansion",
      skill_kam: "Key Account Management",
      sub_projects: "Featured Analytics Projects",
      filter_all: "All (7)",
      view_case: "View Project →",
      sec_awards: "Awards & Certifications",
      tag_award: "Award",
      tag_cert: "Certification",
      contact_heading: "Let's Connect",
      contact_desc: "Open for strategic partnerships, commercial consultation, and professional opportunities.",
      btn_email: "Send Email",
      back_top: "Back to top ↑"
    },
    id: {
      nav_profile: "Profil",
      nav_educations: "Pendidikan",
      nav_experiences: "Pengalaman",
      nav_projects: "Keahlian & Proyek",
      nav_awards: "Penghargaan",
      nav_contact: "Kontak",
      hero_role: "Data Analyst | Berbekal 15+ Tahun Pengalaman Komersial & Penjualan",
      hero_tagline: "Mentransformasi pengalaman penjualan B2B selama 15+ tahun di sektor F&B, Farmasi, Kesehatan, dan Laboratorium menjadi insight komersial berbasis data, dashboard BI, dan pengambilan keputusan strategis.",
      cta_projects: "Lihat Proyek",
      cta_contact: "Hubungi Saya",
      cta_cv: "Unduh CV",
      sec_profile: "Profil",
      profile_summary: "Data Analyst dengan pengalaman lebih dari 15 tahun di sektor Makanan & Minuman (F&B), Farmasi, Kesehatan, serta Laboratorium Pemerintah dan Swasta. Lulusan Magister Pertanian (IPK 3,89/4,00) dengan rekam jejak terbukti dalam kepemimpinan tim, ekspansi pasar, manajemen saluran dealer, dan strategi penjualan langsung di wilayah Jawa Timur.",
      metric_1: "Tahun Pengalaman (F&B, Farmasi, Kesehatan & Lab)",
      metric_2: "Berturut-turut Best Sales Supervisor (2021–2022)",
      metric_3: "IPK Magister Pertanian (Universitas Jember)",
      sec_educations: "Pendidikan",
      edu_1_degree: "Magister Pertanian (S2)",
      edu_2_degree: "Sarjana Kimia (S1)",
      sec_experiences: "Pengalaman Kerja",
      exp_1_period: "2024 – Sekarang",
      exp_1_b1: "Bertanggung jawab memperkuat posisi strategis dan memperluas jaringan bisnis DKSH MESI di Jawa Timur melalui saluran dealer dan penjualan langsung.",
      exp_1_b2: "Mengelola akun strategis di sektor Industri Farmasi, Industri F&B, Universitas, Laboratorium Pemerintah, dan Laboratorium Eksternal.",
      exp_1_b3: "Mengidentifikasi peluang pasar baru dan menyediakan solusi laboratorium komprehensif sesuai kebutuhan teknis klien.",
      exp_1_b4: "Membangun dan menjaga kemitraan jangka panjang dengan klien untuk keberlanjutan bisnis dan pertumbuhan pangsa pasar.",
      exp_2_b1: "Meraih penghargaan Best Marketing & Sales Supervisor divisi Bioscience pada tahun 2021 dan 2022.",
      exp_2_b2: "Memimpin dan membina tim penjualan untuk mencapai target pendapatan tahunan pada segmen rumah sakit, laboratorium swasta, dan instansi pemerintah.",
      exp_2_b3: "Menyusun strategi pemasaran terpadu untuk produk Bioscience guna memastikan penetrasi pasar efektif dan pertumbuhan akun berkelanjutan.",
      exp_3_b1: "Berperan sebagai pakar teknis produk untuk instrumen laboratorium dan riset bagi klien pemerintah maupun swasta.",
      exp_3_b2: "Merumuskan strategi manajemen produk untuk memperluas jangkauan pasar di segmen laboratorium dan farmasi.",
      exp_3_b3: "Memberikan edukasi teknis dan demonstrasi produk kepada tenaga kesehatan dan profesional sains.",
      sec_skills_projects: "Keahlian & Proyek",
      sub_skills: "Kompetensi Utama",
      skill_sales: "Strategi Penjualan & Ekspansi Pasar",
      skill_kam: "Manajemen Akun Strategis",
      sub_projects: "Proyek Analitik Pilihan",
      filter_all: "Semua (7)",
      view_case: "Lihat Proyek →",
      sec_awards: "Penghargaan & Sertifikasi",
      tag_award: "Penghargaan",
      tag_cert: "Sertifikasi",
      contact_heading: "Mari Berdiskusi",
      contact_desc: "Terbuka untuk kemitraan strategis, konsultasi komersial, dan peluang profesional.",
      btn_email: "Kirim Email",
      back_top: "Kembali ke atas ↑"
    }
  };

  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const langToggle = document.getElementById("langToggle");
  const langLabel = document.getElementById("langLabel");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const yearEl = document.getElementById("year");

  // 1. Dynamic Year
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2. Theme Toggle (Light / Dark saved in localStorage)
  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeIcon) themeIcon.textContent = theme === "dark" ? "☀" : "☾";
    localStorage.setItem("portfolio_theme", theme);
  }

  const savedTheme = localStorage.getItem("portfolio_theme") || "light";
  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  }

  // 3. Bilingual Toggle (EN / ID saved in localStorage)
  function applyLanguage(lang) {
    const dict = translations[lang] || translations.en;
    root.setAttribute("lang", lang);
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    if (langLabel) langLabel.textContent = lang === "en" ? "ID" : "EN";
    localStorage.setItem("portfolio_lang", lang);
  }

  const savedLang = localStorage.getItem("portfolio_lang") || "en";
  applyLanguage(savedLang);

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      const next = root.getAttribute("lang") === "en" ? "id" : "en";
      applyLanguage(next);
    });
  }

  // 4. Mobile Menu
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 5. Project Tech Stack Filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter");

      projectCards.forEach((card) => {
        const tags = (card.getAttribute("data-tags") || "").split(" ");
        const show = filter === "all" || tags.includes(filter);
        card.classList.toggle("hidden", !show);
      });
    });
  });
})();