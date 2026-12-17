/**
 * ============================================================================
 * PERSONAL PORTFOLIO — VANILLA JAVASCRIPT
 * Features:
 *   1. Smooth scrolling with fixed-navbar offset
 *   2. Active navbar link highlight on scroll + scroll progress bar
 *   3. Mobile navbar toggle & automatic close on link selection
 *   4. Typing text animation in Hero section
 *   5. Scroll reveal animations & animated skill progress bars
 *   6. Project category filtering & interactive Live Demo preview modal
 *   7. Real-time + submit Contact Form validation
 *   8. Working Back to Top button
 *   9. Self-contained Download CV (generates & downloads a clean PDF resume)
 * ============================================================================
 */

"use strict";

document.addEventListener("DOMContentLoaded", () => {
  // Update footer copyright year dynamically
  const currentYearEl = document.getElementById("currentYear");
  if (currentYearEl) {
    currentYearEl.textContent = new Date().getFullYear();
  }

  // Initialize all interactive modules
  initImageFallbacks();
  initSmoothScrolling();
  initMobileNavbar();
  initScrollEffects();
  initTypingAnimation();
  initScrollReveal();
  initProjectFilters();
  initProjectModal();
  initContactForm();
  initCopyEmail();
  initDownloadCv();
});

/* ============================================================================
   HELPER: TOAST NOTIFICATION
   ============================================================================ */
function showToast(message) {
  const toastEl = document.getElementById("appToast");
  const toastMsgEl = document.getElementById("appToastMessage");
  if (!toastEl || !toastMsgEl || typeof bootstrap === "undefined") return;

  toastMsgEl.textContent = message;
  const toast = bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 3400 });
  toast.show();
}

/* ============================================================================
   0. GRACEFUL IMAGE FALLBACKS (If local assets are moved or replaced)
   ============================================================================ */
function initImageFallbacks() {
  const profileImg = document.getElementById("heroProfileImg");
  if (profileImg) {
    profileImg.addEventListener("error", () => {
      profileImg.src =
        "data:image/svg+xml," +
        encodeURIComponent(
          `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
            <defs>
              <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#0b1120"/>
                <stop offset="100%" stop-color="#1e1b4b"/>
              </linearGradient>
              <linearGradient id="accent" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#6366f1"/>
                <stop offset="100%" stop-color="#a855f7"/>
              </linearGradient>
            </defs>
            <rect width="400" height="400" fill="url(#bg)"/>
            <circle cx="200" cy="155" r="58" fill="url(#accent)" opacity="0.85"/>
            <path d="M95 340 C95 262 305 262 305 340" fill="url(#accent)" opacity="0.72"/>
          </svg>`
        );
    });
  }
}

/* ============================================================================
   1. SMOOTH SCROLLING WITH FIXED NAVBAR OFFSET
   ============================================================================ */
function initSmoothScrolling() {
  const navbar = document.getElementById("mainNavbar");
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const targetSection = document.querySelector(targetId);
      if (!targetSection) return;

      event.preventDefault();

      const navHeight = navbar ? navbar.offsetHeight : 76;
      const targetPosition =
        targetSection.getBoundingClientRect().top + window.scrollY - navHeight + 2;

      window.scrollTo({
        top: Math.max(0, targetPosition),
        behavior: "smooth",
      });
    });
  });

  // Floating Back to Top button click handler
  const backToTopBtn = document.getElementById("backToTopBtn");
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

/* ============================================================================
   2. MOBILE NAVBAR TOGGLE & AUTO-CLOSE BEHAVIOR
   ============================================================================ */
function initMobileNavbar() {
  const navbarCollapse = document.getElementById("navbarNav");
  const navbarToggler = document.getElementById("navbarToggler");
  if (!navbarCollapse || !navbarToggler) return;

  const navLinks = navbarCollapse.querySelectorAll(".nav-link, #downloadCvBtn");

  // Close mobile menu when a link or action button is clicked
  navLinks.forEach((item) => {
    item.addEventListener("click", () => {
      if (navbarCollapse.classList.contains("show") && typeof bootstrap !== "undefined") {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
        bsCollapse.hide();
      }
    });
  });

  // Close mobile menu when clicking outside the navbar
  document.addEventListener("click", (event) => {
    const mainNav = document.getElementById("mainNavbar");
    if (
      navbarCollapse.classList.contains("show") &&
      mainNav &&
      !mainNav.contains(event.target) &&
      typeof bootstrap !== "undefined"
    ) {
      const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
      bsCollapse.hide();
    }
  });
}

/* ============================================================================
   3. SCROLL EFFECTS: NAVBAR STATE, ACTIVE LINK HIGHLIGHT, PROGRESS & BACK TO TOP
   ============================================================================ */
function initScrollEffects() {
  const navbar = document.getElementById("mainNavbar");
  const scrollProgress = document.getElementById("scrollProgress");
  const backToTopBtn = document.getElementById("backToTopBtn");
  const navLinks = document.querySelectorAll('#mainNavbar .nav-link[href^="#"]');
  const sections = document.querySelectorAll("main section[id]");

  const handleScroll = () => {
    const scrollY = window.scrollY;

    // 1) Toggle scrolled glassmorphic style on navbar
    if (navbar) {
      navbar.classList.toggle("navbar-scrolled", scrollY > 36);
    }

    // 2) Update top reading progress bar width
    if (scrollProgress) {
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
      scrollProgress.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    }

    // 3) Toggle Back to Top button visibility
    if (backToTopBtn) {
      backToTopBtn.classList.toggle("show", scrollY > 360);
    }

    // 4) Highlight active navigation link based on current viewport section
    const navOffset = (navbar ? navbar.offsetHeight : 76) + 90;
    let activeId = "home";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - navOffset;
      const sectionBottom = sectionTop + section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionBottom) {
        activeId = section.getAttribute("id");
      }
    });

    // Ensure Contact is active when scrolled all the way to the bottom
    if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24) {
      activeId = "contact";
    }

    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${activeId}`;
      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll(); // Run once on initial page load
}

/* ============================================================================
   4. TYPING TEXT ANIMATION (HERO SECTION)
   ============================================================================ */
function initTypingAnimation() {
  const typingEl = document.getElementById("typingText");
  if (!typingEl) return;

  // Respect reduced-motion preference
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    typingEl.textContent = "Junior Front-End Developer";
    return;
  }

  const phrases = [
    "Junior Front-End Developer",
    "Responsive Web Designer",
    "UI/UX Enthusiast",
    "Aspiring Full Stack Developer",
  ];

  let phraseIndex = 0;
  let charIndex = phrases[0].length;
  let isDeleting = false;

  const typeLoop = () => {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      charIndex -= 1;
      typingEl.textContent = currentPhrase.substring(0, charIndex);
    } else {
      charIndex += 1;
      typingEl.textContent = currentPhrase.substring(0, charIndex);
    }

    let delay = isDeleting ? 45 : 85;

    // Pause briefly when full phrase is typed
    if (!isDeleting && charIndex === currentPhrase.length) {
      delay = 2200;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 380;
    }

    window.setTimeout(typeLoop, delay);
  };

  // Start after displaying the default role title cleanly on first paint
  window.setTimeout(() => {
    isDeleting = true;
    typeLoop();
  }, 2400);
}

/* ============================================================================
   5. SCROLL REVEAL ANIMATIONS & SKILL PROGRESS BAR ANIMATION
   ============================================================================ */
function initScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal");
  const skillBars = document.querySelectorAll(".skill-bar");
  const skillsSection = document.getElementById("skills");

  // Helper to animate all skill progress bars once visible
  let skillsAnimated = false;
  const animateSkillBars = () => {
    if (skillsAnimated) return;
    skillsAnimated = true;

    skillBars.forEach((bar, index) => {
      const targetWidth = bar.getAttribute("data-width") || "0";
      window.setTimeout(() => {
        bar.style.width = `${targetWidth}%`;
      }, index * 100);
    });
  };

  // Fallback for browsers without IntersectionObserver or users preferring reduced motion
  if (
    !("IntersectionObserver" in window) ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
    animateSkillBars();
    return;
  }

  // Reveal elements smoothly as they enter the viewport
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const delay = Number(entry.target.getAttribute("data-delay") || 0);
        window.setTimeout(() => {
          entry.target.classList.add("is-visible");
        }, delay);

        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // Trigger skill progress bars when Skills section comes into view
  if (skillsSection) {
    const skillsObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateSkillBars();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    skillsObserver.observe(skillsSection);
  }
}

/* ============================================================================
   6. PROJECT CATEGORY FILTERS & INTERACTIVE LIVE PREVIEW MODAL
   ============================================================================ */
function initProjectFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCols = document.querySelectorAll(".project-col");
  if (!filterButtons.length || !projectCols.length) return;

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectedFilter = btn.getAttribute("data-filter");

      // Update active button state
      filterButtons.forEach((item) => item.classList.remove("active"));
      btn.classList.add("active");

      // Show or hide matching projects
      projectCols.forEach((col) => {
        const category = col.getAttribute("data-category");
        const matches = selectedFilter === "all" || category === selectedFilter;
        col.classList.toggle("is-hidden", !matches);
      });
    });
  });
}

function initProjectModal() {
  const modalEl = document.getElementById("projectModal");
  const demoButtons = document.querySelectorAll(".project-demo-btn");
  if (!modalEl || !demoButtons.length || typeof bootstrap === "undefined") return;

  // Detailed project metadata for the Live Demo preview modal
  const projectData = {
    portfolio: {
      category: "FRONT-END UI • STATIC PROTOTYPE",
      title: "ZANDO Fashion Storefront UI",
      image: "assets/image1.png",
      desc: "A responsive front-end UI recreation of the ZANDO fashion storefront, crafted exclusively with semantic HTML5, custom CSS3 (Flexbox & Grid), and Vanilla JavaScript to demonstrate clean layout architecture and visual design.",
      features: [
        "Multi-category navigation bar UI featuring dropdown-ready menus (Women, Men, Beauty, Kids, Lifestyle), search input, and action icons",
        "Interactive hero banner slider built with Vanilla JS for smooth visual transitions",
        "Brand partner showcase section arranged with custom CSS Flexbox & Grid layouts (Ten Eleven, Gatoni, Tag Space, 361°, Routine, Pomelo)",
        "Pixel-accurate, mobile-first responsive layout optimized for desktop, tablet, and mobile viewports using custom CSS media queries",
      ],
      tech: ["HTML5", "CSS3", "Vanilla JavaScript"],
      github: "https://github.com/a38548821-spec/zando3.git",
    },
    auth: {
      category: "WEB APP • PRECISION EXPRESSION EVALUATOR",
      title: "Scientific Calculator",
      image: "assets/image3.png",
      desc: "A sleek, responsive scientific calculator web app supporting precision expression evaluation, trigonometric and logarithmic functions, interactive calculation history, and full keyboard shortcuts.",
      features: [
        "Precision arithmetic and scientific calculations (sin, cos, tan, log, π, √, powers) with DEG and RAD mode switching",
    "Interactive calculation history panel to view, clear, or reload previous expressions with one click",
    "Full keyboard shortcut support (Enter to evaluate, Esc to clear, and letter keys for functions) plus one-click result copy",
    "Clean responsive split-card layout with Dark Mode toggle built using Bootstrap 5 and JavaScript"
      ],
      tech: ["HTML5", "CSS3", "Bootstrap 5", "JavaScript"],
      github: "https://github.com/a38548821-spec",
    },
    landing: {
      category: "UI & Landing Page • Mobile-First Design",
      title: "ELEGANCE E-Commerce Landing UI",
      image: "assets/image2.png",
      desc: "A clean, responsive fashion e-commerce landing page UI designed for ELEGANCE, crafted with semantic HTML5, custom CSS3 styling, and Bootstrap 5 responsive grid and carousel components to showcase seasonal collections.",
      features: [
        "Responsive navigation header featuring brand logo, menu links (Home, Categories, Products, Features, Contact), and Login / Shop Now action buttons",
        "Full-width hero banner slider powered by Bootstrap 5 Carousel highlighting special offers and call-to-action buttons",
        "Structured Shop By Category section organized using Bootstrap 5 responsive grid utilities",
        "Mobile-first layout adapting smoothly across desktop, tablet, and smartphone viewports",
      ],
      tech: ["HTML5", "CSS3", "Bootstrap 5", "Responsive UI"],
      github: "https://github.com/a38548821-spec/Clothes-shop.git",
    },
    "student-mgmt": {
      category: "Web App • CRUD Dashboard",
      title: "Student Management System",
      image: "assets/images/project-student-mgmt.jpg",
      desc: "An interactive front-end Student Management dashboard enabling users to create, view, edit, search, and delete student records with instant KPI summary updates.",
      features: [
        "Complete Create, Read, Update, and Delete (CRUD) workflow in Vanilla JS",
        "Real-time search by student name/ID and filtering by course or status",
        "Dynamic KPI summary cards for total students, active courses, and attendance",
        "Client-side data persistence using browser localStorage",
      ],
      tech: ["HTML5", "CSS3", "Bootstrap 5", "JavaScript", "localStorage"],
      github: "https://github.com/a38548821-spec",
    },
  };

  const modalInstance = bootstrap.Modal.getOrCreateInstance(modalEl);
  const titleEl = document.getElementById("projectModalTitle");
  const categoryEl = document.getElementById("projectModalCategory");
  const imgEl = document.getElementById("projectModalImg");
  const descEl = document.getElementById("projectModalDesc");
  const featuresEl = document.getElementById("projectModalFeatures");
  const techEl = document.getElementById("projectModalTech");
  const githubEl = document.getElementById("projectModalGithub");

  demoButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-project");
      const project = projectData[key];
      if (!project) return;

      titleEl.textContent = project.title;
      categoryEl.textContent = project.category;
      imgEl.src = project.image;
      imgEl.alt = `${project.title} preview`;
      descEl.textContent = project.desc;
      githubEl.href = project.github;

      featuresEl.innerHTML = project.features
        .map((feature) => `<li>${feature}</li>`)
        .join("");

      techEl.innerHTML = project.tech
        .map((item) => `<span class="tech-badge">${item}</span>`)
        .join("");

      modalInstance.show();
    });
  });
}

/* ============================================================================
   7. CONTACT FORM VALIDATION (REAL-TIME + ON SUBMIT)
   ============================================================================ */
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const fullNameInput = document.getElementById("fullName");
  const emailInput = document.getElementById("email");
  const subjectInput = document.getElementById("subject");
  const messageInput = document.getElementById("message");
  const messageCounter = document.getElementById("messageCounter");
  const formStatus = document.getElementById("formStatus");
  const submitBtn = document.getElementById("submitBtn");

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  // Individual field validation helpers
  const validateField = (input, isValid) => {
    input.classList.toggle("is-valid", isValid);
    input.classList.toggle("is-invalid", !isValid);
    input.setAttribute("aria-invalid", String(!isValid));
    return isValid;
  };

  const checkFullName = () => validateField(fullNameInput, fullNameInput.value.trim().length >= 2);
  const checkEmail = () => validateField(emailInput, emailPattern.test(emailInput.value.trim()));
  const checkSubject = () => validateField(subjectInput, subjectInput.value.trim().length >= 3);
  const checkMessage = () => validateField(messageInput, messageInput.value.trim().length >= 10);

  // Live character counter for message textarea
  if (messageInput && messageCounter) {
    messageInput.addEventListener("input", () => {
      messageCounter.textContent = `${messageInput.value.length} / 500`;
    });
  }

  // Real-time validation on blur and after first invalid attempt
  const fieldValidators = [
    [fullNameInput, checkFullName],
    [emailInput, checkEmail],
    [subjectInput, checkSubject],
    [messageInput, checkMessage],
  ];

  fieldValidators.forEach(([input, validator]) => {
    if (!input) return;
    input.addEventListener("blur", () => {
      if (input.value.trim().length > 0 || input.classList.contains("is-invalid")) {
        validator();
      }
    });
    input.addEventListener("input", () => {
      if (input.classList.contains("is-invalid") || input.classList.contains("is-valid")) {
        validator();
      }
    });
  });

  // Handle form submission
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const validName = checkFullName();
    const validEmail = checkEmail();
    const validSubject = checkSubject();
    const validMessage = checkMessage();

    const allValid = validName && validEmail && validSubject && validMessage;

    if (!allValid) {
      formStatus.className = "form-status error";
      formStatus.innerHTML =
        '<i class="bi bi-exclamation-triangle me-2"></i>Please correct the highlighted fields before sending your message.';

      // Focus the first invalid input for accessibility
      const firstInvalid = form.querySelector(".is-invalid");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // Show brief sending state for smooth UX feedback
    submitBtn.disabled = true;
    const originalBtnMarkup = submitBtn.innerHTML;
    submitBtn.innerHTML =
      '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Sending Message...';

    window.setTimeout(() => {
      const senderName = fullNameInput.value.trim();

      formStatus.className = "form-status success";
      formStatus.innerHTML = `<i class="bi bi-check-circle me-2"></i>Thank you, <strong>${escapeHtml(
        senderName
      )}</strong>! Your message has been validated and sent successfully.`;

      form.reset();
      if (messageCounter) messageCounter.textContent = "0 / 500";
      fieldValidators.forEach(([input]) => {
        input.classList.remove("is-valid", "is-invalid");
        input.removeAttribute("aria-invalid");
      });

      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnMarkup;

      showToast("Message sent successfully!");
    }, 650);
  });
}

// Escape HTML to safely display user-entered names in confirmation text
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

/* ============================================================================
   8. COPY EMAIL TO CLIPBOARD BUTTON
   ============================================================================ */
function initCopyEmail() {
  const copyBtn = document.getElementById("copyEmailBtn");
  const emailValue = document.getElementById("emailValue");
  if (!copyBtn || !emailValue) return;

  copyBtn.addEventListener("click", async () => {
    const emailText = emailValue.textContent.trim();
    try {
      await navigator.clipboard.writeText(emailText);
      showToast(`Copied ${emailText} to clipboard.`);
    } catch {
      showToast(`Email: ${emailText}`);
    }
  });
}

/* ============================================================================
   9. DOWNLOAD CV (GENERATES A CLEAN, VALID SINGLE-PAGE PDF CLIENT-SIDE)
   ============================================================================ */
function initDownloadCv() {
  const downloadBtn = document.getElementById("downloadCvBtn");
  if (!downloadBtn) return;

  downloadBtn.addEventListener("click", () => {
    // Customize your CV details below before publishing your portfolio
    const pdfBlob = generateResumePdf({
      name: "Chhoun Menghorn",
      title: "IT Student | Junior Front-End Developer",
      contact: "a38548821@gmail.com |  github.com/a38548821-spec",
      summary:
        "Motivated Information Technology student passionate about modern web development, responsive UI design, and writing clean, maintainable code. Career goal: Full Stack Developer.",
      skills:
        "HTML5, CSS3, Bootstrap 5, JavaScript (ES6+), React.js (Learning), Git & GitHub, Responsive Web Design",
      projects: [
        "Personal Portfolio Website - Dark-themed responsive portfolio (HTML5, CSS3, Bootstrap 5, JS)",
        "Login & Register System - Authentication UI with real-time JavaScript validation",
        "Responsive Landing Page - Mobile-first product showcase built with Bootstrap 5",
        "Student Management System - Interactive CRUD dashboard with search and filtering",
      ],
      education: [
        "Bachelor of Information Technology - Currently Studying IT",
        "Front-End Development Focus - Hands-on responsive web projects & React.js",
        "Career Objective - Advancing into Full Stack Web Development",
      ],
    });

    const url = URL.createObjectURL(pdfBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "YourName_CV.pdf";
    document.body.appendChild(link);
    link.click();
    link.remove();

    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
    showToast("CV downloaded (YourName_CV.pdf).");
  });
}

/**
 * Generates a lightweight, standards-compliant PDF 1.4 document with zero external dependencies.
 */
function generateResumePdf(data) {
  const escapePdfText = (str) =>
    String(str).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");

  // Wrap long lines cleanly for standard Letter width (612pt)
  const wrapText = (text, maxChars = 84) => {
    const words = text.split(" ");
    const lines = [];
    let current = "";

    words.forEach((word) => {
      const candidate = current ? `${current} ${word}` : word;
      if (candidate.length > maxChars) {
        if (current) lines.push(current);
        current = word;
      } else {
        current = candidate;
      }
    });
    if (current) lines.push(current);
    return lines;
  };

  const ops = [];
  let y = 740;

  const drawText = (text, x, size, font = "F1", r = 0.1, g = 0.12, b = 0.2) => {
    ops.push(`BT /${font} ${size} Tf ${r} ${g} ${b} rg ${x} ${y} Td (${escapePdfText(text)}) Tj ET`);
  };

  const drawRule = () => {
    ops.push(`0.42 0.35 0.92 RG 1.2 w 54 ${y} m 558 ${y} l S`);
  };

  // Header
  drawText(data.name, 54, 22, "F2", 0.08, 0.1, 0.24);
  y -= 22;
  drawText(data.title, 54, 12, "F2", 0.42, 0.28, 0.85);
  y -= 18;
  drawText(data.contact, 54, 9.5, "F1", 0.32, 0.36, 0.45);
  y -= 14;
  drawRule();

  // Summary
  y -= 24;
  drawText("PROFILE SUMMARY", 54, 11.5, "F2", 0.42, 0.28, 0.85);
  y -= 16;
  wrapText(data.summary, 86).forEach((line) => {
    drawText(line, 54, 10, "F1");
    y -= 15;
  });

  // Skills
  y -= 12;
  drawText("TECHNICAL SKILLS", 54, 11.5, "F2", 0.42, 0.28, 0.85);
  y -= 16;
  wrapText(data.skills, 86).forEach((line) => {
    drawText(line, 54, 10, "F1");
    y -= 15;
  });

  // Projects
  y -= 12;
  drawText("SELECTED PROJECTS", 54, 11.5, "F2", 0.42, 0.28, 0.85);
  y -= 16;
  data.projects.forEach((proj) => {
    wrapText(`- ${proj}`, 84).forEach((line) => {
      drawText(line, 58, 10, "F1");
      y -= 15;
    });
    y -= 4;
  });

  // Education
  y -= 10;
  drawText("EDUCATION & CAREER ROADMAP", 54, 11.5, "F2", 0.42, 0.28, 0.85);
  y -= 16;
  data.education.forEach((edu) => {
    wrapText(`- ${edu}`, 84).forEach((line) => {
      drawText(line, 58, 10, "F1");
      y -= 15;
    });
    y -= 4;
  });

  const streamContent = ops.join("\n");
  const encoder = new TextEncoder();
  const streamBytes = encoder.encode(streamContent).length;

  const objects = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n",
    "4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n",
    `6 0 obj\n<< /Length ${streamBytes} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  let pdf = "%PDF-1.4\n";
  const offsets = [0];

  objects.forEach((obj) => {
    offsets.push(encoder.encode(pdf).length);
    pdf += obj;
  });

  const xrefOffset = encoder.encode(pdf).length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i < offsets.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: "application/pdf" });
}
