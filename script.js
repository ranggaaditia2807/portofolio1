  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");
  const themeBtn = document.getElementById("themeBtn");
  const form = document.getElementById("bookingForm");
  const formNote = document.getElementById("formNote");
  const downloadResume = document.getElementById("downloadResume");

  // ===============================
  // GANTI BAHASA (ID / EN)
  // ===============================
  const translations = {
    id: {
      "hero.eyebrow": "WEB DEVELOPER • PPLG STUDENT",
      "hero.role": "Web Developer",
      "hero.available": "Available for work",
      "hero.desc": "Saya membangun website yang modern, responsif, dan mudah digunakan. Fokus pada HTML, CSS, JavaScript, PHP, Python, dan MySQL.",
      "stats.projects": "Projects",
      "stats.tech": "Technologies",
      "stats.years": "Years Learning",
      "scroll": "SCROLL TO EXPLORE",
      "services.eyebrow": "WHAT I DO",
      "services.title": "Skills & Services",
      "services.sub": "Solusi digital sederhana dengan tampilan profesional.",
      "services.s1.title": "Web Development",
      "services.s1.desc": "Membuat website responsif menggunakan HTML, CSS, JavaScript, PHP, dan database MySQL.",
      "services.s2.title": "UI / Landing Page",
      "services.s2.desc": "Desain halaman yang bersih, modern, mobile-friendly, dan fokus pada pengalaman pengguna.",
      "services.s3.title": "CRUD & Database",
      "services.s3.desc": "Membangun sistem CRUD untuk data produk, transaksi, inventaris, menu, dan kebutuhan lainnya.",
      "projects.eyebrow": "SELECTED WORKS",
      "projects.title": "My Best Projects",
      "projects.cta": "Start a project ↗",
      "projects.p1.desc": "Sistem manajemen gudang dengan dashboard, transaksi, laporan, dan pengelolaan data.",
      "projects.p2.desc": "Aplikasi pengelolaan Data Absensi dan Laporan.",
      "projects.p3.desc": "Sistem pencatatan kendaraan, tarif, dan transaksi parkir dengan fitur admin, user, laporan transaksi, aktivitas login, dan jenis kendaraan.",
      "projects.p4.desc": "Sistem pencatatan perjalanan, admin, user, dan kelola data.",
      "projects.p5.desc": "Sistem pencatatan perjalanan, admin, user, dan kelola data.",
      "achv.eyebrow": "MILESTONES",
      "achv.title": "Achievements",
      "achv.a1.title": "Web Development Projects",
      "achv.a1.desc": "Mengembangkan beberapa aplikasi web dan sistem CRUD sebagai project pembelajaran.",
      "achv.a2.desc": "Pengembangan Perangkat Lunak dan Gim — fokus pada pemrograman dan pengembangan aplikasi.",
      "achv.a3.title": "Continuous Learning",
      "achv.a3.desc": "Terus mengembangkan kemampuan frontend, backend, database, dan deployment.",
      "art.eyebrow": "FROM MY NOTES",
      "art.title": "Articles",
      "art.a1.title": "Belajar HTML dari dasar sampai membuat website",
      "art.a1.desc": "Catatan singkat tentang struktur halaman web dan praktik terbaik.",
      "art.a2.title": "Mengenal JavaScript untuk website interaktif",
      "art.a2.desc": "Bagaimana JavaScript membuat website lebih hidup dan interaktif.",
      "art.a3.title": "Dasar CRUD dengan PHP dan MySQL",
      "art.a3.desc": "Konsep Create, Read, Update, Delete untuk aplikasi web.",
      "readmore": "Read more ↗",
      "booking.eyebrow": "LET'S WORK TOGETHER",
      "booking.title": "Punya project?",
      "booking.sub": "Isi form di samping dan ceritakan kebutuhan website atau project kamu.",
      "booking.contact": "Available for freelance & collaboration",
      "form.name": "Nama",
      "form.project": "Jenis Project",
      "form.choose": "Pilih project",
      "form.opt1": "Website / Landing Page",
      "form.opt2": "Web Application",
      "form.opt3": "CRUD / Database",
      "form.opt4": "Portfolio Website",
      "form.opt5": "Lainnya",
      "form.message": "Pesan",
      "form.submit": "Send Message",
      "resume.eyebrow": "RESUME",
      "resume.title": "Ready to build something",
      "resume.sub": "Download resume atau hubungi saya untuk membahas project.",
      "resume.btn": "Download Resume",
      "resume.contact": "Contact Me ↗"
    },
    en: {
      "hero.eyebrow": "WEB DEVELOPER • PPLG STUDENT",
      "hero.role": "Web Developer",
      "hero.available": "Available for work",
      "hero.desc": "I build modern, responsive, and easy-to-use websites. Focused on HTML, CSS, JavaScript, PHP, Python, and MySQL.",
      "stats.projects": "Projects",
      "stats.tech": "Technologies",
      "stats.years": "Years Learning",
      "scroll": "SCROLL TO EXPLORE",
      "services.eyebrow": "WHAT I DO",
      "services.title": "Skills & Services",
      "services.sub": "Simple digital solutions with a professional look.",
      "services.s1.title": "Web Development",
      "services.s1.desc": "Building responsive websites using HTML, CSS, JavaScript, PHP, and MySQL database.",
      "services.s2.title": "UI / Landing Page",
      "services.s2.desc": "Clean, modern, mobile-friendly page design focused on user experience.",
      "services.s3.title": "CRUD & Database",
      "services.s3.desc": "Building CRUD systems for products, transactions, inventory, menus, and other needs.",
      "projects.eyebrow": "SELECTED WORKS",
      "projects.title": "My Best Projects",
      "projects.cta": "Start a project ↗",
      "projects.p1.desc": "Warehouse management system with dashboard, transactions, reports, and data management.",
      "projects.p2.desc": "Attendance data and report management application.",
      "projects.p3.desc": "Vehicle recording, parking rates, and transactions system with admin, user, transaction reports, login activity, and vehicle types.",
      "projects.p4.desc": "Travel recording system with admin, user, and data management.",
      "projects.p5.desc": "Travel recording system with admin, user, and data management.",
      "achv.eyebrow": "MILESTONES",
      "achv.title": "Achievements",
      "achv.a1.title": "Web Development Projects",
      "achv.a1.desc": "Developed several web applications and CRUD systems as learning projects.",
      "achv.a2.desc": "Software and Game Development — focused on programming and application development.",
      "achv.a3.title": "Continuous Learning",
      "achv.a3.desc": "Continuously improving frontend, backend, database, and deployment skills.",
      "art.eyebrow": "FROM MY NOTES",
      "art.title": "Articles",
      "art.a1.title": "Learning HTML from basics to building a website",
      "art.a1.desc": "Short notes on web page structure and best practices.",
      "art.a2.title": "Getting to know JavaScript for interactive websites",
      "art.a2.desc": "How JavaScript makes websites more alive and interactive.",
      "art.a3.title": "CRUD basics with PHP and MySQL",
      "art.a3.desc": "Create, Read, Update, Delete concepts for web applications.",
      "readmore": "Read more ↗",
      "booking.eyebrow": "LET'S WORK TOGETHER",
      "booking.title": "Have a project?",
      "booking.sub": "Fill in the form and tell me about your website or project needs.",
      "booking.contact": "Available for freelance & collaboration",
      "form.name": "Name",
      "form.project": "Project Type",
      "form.choose": "Choose a project",
      "form.opt1": "Website / Landing Page",
      "form.opt2": "Web Application",
      "form.opt3": "CRUD / Database",
      "form.opt4": "Portfolio Website",
      "form.opt5": "Others",
      "form.message": "Message",
      "form.submit": "Send Message",
      "resume.eyebrow": "RESUME",
      "resume.title": "Ready to build something",
      "resume.sub": "Download my resume or contact me to discuss a project.",
      "resume.btn": "Download Resume",
      "resume.contact": "Contact Me ↗"
    }
  };

  const langBtn = document.getElementById("langBtn");
  let currentLang = localStorage.getItem("lang") || "id";

  function applyLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      const text = translations[lang][key];
      if (text !== undefined) el.textContent = text;
    });
    if (langBtn) langBtn.textContent = lang === "id" ? "EN" : "ID";
    localStorage.setItem("lang", lang);
  }

  if (langBtn) {
    langBtn.addEventListener("click", () => {
      applyLang(currentLang === "id" ? "en" : "id");
    });
  }

  applyLang(currentLang);

  // ===============================
  // MOBILE MENU
  // ===============================
  const sidebar = document.getElementById("sidebar");
  const sidebarClose = document.getElementById("sidebarClose");
  const sidebarOverlay = document.getElementById("sidebarOverlay");

  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("show");
    });
  }

  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("show");
    });
  });

  // ===============================
  // SIDEBAR (HAMBURGER)
  // ===============================
  function openSidebar() {
    if (sidebar) sidebar.classList.add("active");
    if (sidebarOverlay) sidebarOverlay.classList.add("active");
  }

  function closeSidebar() {
    if (sidebar) sidebar.classList.remove("active");
    if (sidebarOverlay) sidebarOverlay.classList.remove("active");
  }

  if (menuBtn) {
    menuBtn.addEventListener("click", openSidebar);
  }

  if (sidebarClose) {
    sidebarClose.addEventListener("click", closeSidebar);
  }

  if (sidebarOverlay) {
    sidebarOverlay.addEventListener("click", closeSidebar);
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeSidebar();
  });

  if (sidebar) {
    sidebar.querySelectorAll("nav a").forEach(link => {
      link.addEventListener("click", closeSidebar);
    });
  }

  // ===============================
  // DARK / LIGHT THEME
  // ===============================
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      document.body.classList.toggle("light");

      themeBtn.textContent =
        document.body.classList.contains("light") ? "☾" : "☼";
    });
  }

  // ===============================
  // FORM KIRIM PESAN
  // ===============================
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const gmail = document.getElementById("gmail").value.trim();
      const type = document.getElementById("projectType").value;
      const message = document.getElementById("message").value.trim();

      if (!name || !gmail || !type || !message) {
        formNote.textContent = currentLang === "en"
          ? "Please fill in all fields."
          : "Mohon lengkapi semua data.";
        return;
      }

      // Validasi format email
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(gmail)) {
        formNote.textContent = currentLang === "en"
          ? "Invalid email format. Example: name@gmail.com"
          : "Format email tidak valid. Contoh: nama@gmail.com";
        return;
      }

      // Kirim email via FormSubmit (AJAX, tanpa pindah halaman)
      const endpoint = "https://formsubmit.co/ajax/ranggaaditiya282007@gmail.com";

      const data = {
        name: name,
        email: gmail,
        project: type,
        message: message,
        _subject: `Project Inquiry - ${type}`,
        _template: "table",
        _captcha: "false"
      };

      formNote.textContent = currentLang === "en" ? "Sending message..." : "Mengirim pesan...";

      fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(data)
      })
        .then(response => response.json())
        .then(result => {
          if (result.success === "true" || result.success === true) {
            formNote.textContent = currentLang === "en"
              ? "✅ Message sent successfully! I will reply to your Gmail soon."
              : "✅ Pesan berhasil dikirim! Saya akan segera membalas ke Gmail kamu.";
            formNote.style.color = "#4ade80";
            form.reset();
          } else {
            kirimViaMailto(name, gmail, type, message);
          }
        })
        .catch(() => {
          // Fallback: buka Gmail bila pengiriman otomatis gagal
          kirimViaMailto(name, gmail, type, message);
        });

      function kirimViaMailto(nama, email, jenis, pesan) {
        const tujuan = "ranggaaditiya282007@gmail.com";
        const subject = encodeURIComponent(`Project Inquiry - ${jenis}`);
        const body = encodeURIComponent(
          `Nama: ${nama}\nEmail: ${email}\nJenis Project: ${jenis}\n\nPesan:\n${pesan}`
        );
        window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${tujuan}&su=${subject}&body=${body}`, "_blank");
        formNote.textContent = currentLang === "en"
          ? "⚠️ Automatic delivery failed. Gmail opened — please press send there."
          : "⚠️ Pengiriman otomatis gagal. Gmail dibuka — silakan tekan kirim di sana.";
        formNote.style.color = "#facc15";
      }
    });
  }

  // ===============================
// DOWNLOAD RESUME
// ===============================
if (downloadResume) {
  downloadResume.addEventListener("click", () => {
    const resumeUrl = "assets/CV Rangga Aditia Up.pdf";

    const link = document.createElement("a");

    link.href = resumeUrl;
    link.download = "CV Rangga Aditia Up.pdf";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });
}
  // ===============================
  // ACTIVE NAVIGATION
  // ===============================
  const sections = document.querySelectorAll("section[id]");
  const links = document.querySelectorAll(".nav-links a");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(link => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === `#${entry.target.id}`
            );
          });
        }
      });
    },
    {
      threshold: 0.35
    }
  );

  sections.forEach(section => {
    observer.observe(section);
  });
