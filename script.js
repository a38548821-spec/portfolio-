/**
 * ============================================================================
 * PERSONAL PORTFOLIO — VANILLA JAVASCRIPT
 * Features:
 *   1. Dark Mode / Light Mode switcher with localStorage persistence
 *   2. English / Khmer (EN / ខ្មែរ) live language switcher with grapheme-safe typing
 *   3. Smooth scrolling with fixed-navbar offset
 *   4. Active navbar link highlight on scroll + scroll progress bar
 *   5. Mobile navbar toggle & automatic close on link selection
 *   6. Typing text animation in Hero section (bilingual)
 *   7. Scroll reveal animations & animated skill progress bars
 *   8. Project category filtering & interactive Live Demo preview modal (bilingual)
 *   9. Real-time + submit Contact Form validation (bilingual)
 *  10. Working Back to Top button
 *  11. Self-contained Download CV (generates & downloads a clean PDF resume)
 * ============================================================================
 */

"use strict";

/* ============================================================================
   TRANSLATIONS DICTIONARY (ENGLISH & KHMER)
   ============================================================================ */
const TRANSLATIONS = {
  en: {
    doc_title: "Chhoun Menghorn | CS Student (RUPP) & Junior Front-End Developer",
    skip_link: "Skip to main content",

    // Navbar
    nav_home: "Home",
    nav_about: "About",
    nav_skills: "Skills",
    nav_projects: "Projects",
    nav_education: "Education",
    nav_contact: "Contact",
    nav_download_cv: "Download CV",
    theme_to_light: "Switch to Light Mode",
    theme_to_dark: "Switch to Dark Mode",
    toast_theme_light: "Switched to Light Mode.",
    toast_theme_dark: "Switched to Dark Mode.",
    toast_lang_en: "Language switched to English.",
    toast_lang_km: "បានប្តូរភាសាទៅជាភាសាខ្មែរ។",

    // Hero
    hero_status: "Open to Internships & Junior Front-End Roles",
    hero_greeting: "Hello, I'm",
    hero_name: "Chhoun Menghorn",
    hero_role_static: "CS Student",
    typing_phrases: [
      "Junior Front-End Developer",
      "Responsive Web Designer",
      "UI/UX Enthusiast",
      "Aspiring Full Stack Developer",
    ],
    hero_desc:
      "I study in the Department of Computer Science at the Royal University of Phnom Penh (RUPP). I'm passionate about web development and technology, currently building modern and responsive websites.",
    hero_btn_work: "View My Work",
    hero_btn_contact: "Contact Me",
    hero_connect: "Connect with me",
    hero_badge_fe_title: "Front-End",
    hero_badge_goal_title: "Next Goal",
    hero_badge_goal_sub: "Full Stack Dev",
    hero_scroll: "Scroll Down",

    // About
    about_eyebrow: "Get To Know Me",
    about_title: 'About <span class="gradient-text">Me</span>',
    about_stat_student: "Student",
    about_stat_projects: "Projects",
    about_stat_dedicated: "Dedicated",
    about_heading: "Crafting clean, modern, and responsive web experiences.",
    about_p1:
      'Hi! I\'m <strong class="text-emphasis">Chhoun Menghorn</strong>, a student in the <strong class="text-emphasis">Department of Computer Science at the Royal University of Phnom Penh (RUPP)</strong> and an aspiring Junior Front-End Developer who enjoys turning ideas into clean, intuitive, and responsive websites. I value thoughtful design, readable code, and smooth user interactions across every screen size.',
    about_p2:
      "My passion for programming started from curiosity about how everyday web applications work behind the scenes. Solving layout challenges, refining UI details, and bringing static designs to life with JavaScript keeps me motivated to improve my craft every single day.",
    about_p3:
      'My career goal is to become a <strong class="text-accent">Full Stack Developer</strong> capable of engineering complete, scalable web applications from front-end interfaces to back-end systems. Currently, I am strengthening my foundations in HTML5, CSS3, Bootstrap 5, JavaScript, and Git/GitHub while actively learning <strong class="text-emphasis">React.js</strong> through hands-on personal projects.',
    about_hl1_title: "Career Goal",
    about_hl1_desc: "Become a Full Stack Developer",
    about_hl2_title: "Learning Journey",
    about_hl2_desc: "JavaScript ES6+ & React.js",
    about_hl3_title: "UI Craftsmanship",
    about_hl3_desc: "Mobile-First Responsive Design",
    about_hl4_title: "Availability",
    about_hl4_desc: "Internships & Junior Roles",

    // Skills
    skills_eyebrow: "Technical Stack",
    skills_title: 'My <span class="gradient-text">Skills</span>',
    skills_subtitle:
      "Core front-end technologies, tools, and responsive design skills I apply to build reliable web interfaces.",
    skills_panel1_title: "Core Front-End",
    skills_panel1_sub: "Structure, styling & interactivity",
    skill_html_note:
      "Semantic elements, accessible forms & clean document structure",
    skill_css_note:
      "Flexbox, CSS Grid, custom properties & smooth transitions",
    skill_bs_note: "Responsive 12-column grid, components & utility classes",
    skill_js_note:
      "ES6+, DOM manipulation, events, validation & interactivity",
    skills_panel2_title: "Frameworks, Tools & Design",
    skills_panel2_sub: "Modern workflow & continuous growth",
    skill_learning_badge: "Learning",
    skill_react_note:
      "Reusable components, props, state & React hooks fundamentals",
    skill_git_note:
      "Version control, branching workflows, commits & repositories",
    skill_rwd_label: "Responsive Web Design",
    skill_rwd_note:
      "Mobile-first layouts, media queries & cross-device compatibility",
    skills_roadmap_title: "Next on My Full Stack Roadmap",

    // Projects
    projects_eyebrow: "Featured Work",
    projects_title: 'My <span class="gradient-text">Projects</span>',
    projects_subtitle:
      "A selection of hands-on front-end projects showcasing clean UI design, responsive layouts, and interactive JavaScript functionality.",
    filter_all: "All Projects",
    filter_webapp: "Web Apps",
    filter_ui: "UI & Landing Pages",
    proj1_badge: "Front-End & UI",
    proj1_title: "ZANDO Fashion Storefront UI",
    proj1_desc:
      "A responsive front-end UI recreation of the ZANDO fashion storefront, crafted exclusively with semantic HTML5, custom CSS3 (Flexbox & Grid), and Vanilla JavaScript interactions.",
    proj2_badge: "Web App",
    proj2_title: "Scientific Calculator",
    proj2_desc:
      "A modern, responsive scientific calculator web app featuring precision expression evaluation, trigonometric functions, calculation history tracking, keyboard shortcuts, and a sleek Dark Mode interface.",
    proj3_badge: "UI & Landing",
    proj3_title: "ELEGANCE Fashion Landing Page",
    proj3_desc:
      "A modern, mobile-first fashion landing page UI for ELEGANCE, crafted with semantic HTML5, custom CSS3 styling, and Bootstrap 5 responsive grid and carousel components to showcase seasonal collections.",
    proj4_badge: "Web App",
    proj4_title: "Student Management System",
    proj4_desc:
      "An interactive front-end CRUD dashboard for managing student profiles, courses, and attendance records with instant search, status filters, and browser storage.",
    btn_live_demo: "Live Demo",
    btn_github_code: "GitHub Source Code",
    modal_features_heading: "Key Features Implemented",
    modal_view_github: "View GitHub Repository",
    modal_close: "Close Preview",

    // Education
    edu_eyebrow: "Academic & Growth Path",
    edu_title: 'My <span class="gradient-text">Education</span>',
    edu_subtitle:
      "My academic foundation in the Department of Computer Science at RUPP, current front-end specialization, and vision for Full Stack engineering.",
    edu1_badge: "Present",
    edu1_sub: "Royal University of Phnom Penh (RUPP)",
    edu1_title: "Department of Computer Science",
    edu1_desc:
      "Currently studying in the Department of Computer Science at the Royal University of Phnom Penh (RUPP), building a strong foundation in computer science principles, algorithms, problem-solving, and modern software development.",
    edu2_badge: "In Progress",
    edu2_sub: "Core Coursework",
    edu2_title: "Currently Studying Computer Science",
    edu2_desc:
      "Actively studying core Computer Science subjects at RUPP including Web Development, Database Systems, Object-Oriented Programming, Networking Fundamentals, and UI/UX Design through hands-on labs and coursework.",
    edu3_badge: "Active Focus",
    edu3_sub: "Self-Directed Practice",
    edu3_title: "Learning Front-End Development",
    edu3_desc:
      "Dedicated to mastering modern client-side web development using HTML5, CSS3, Bootstrap 5, Vanilla JavaScript, Git & GitHub, and actively building interactive components with React.js.",
    edu4_badge: "Future Goal",
    edu4_sub: "Career Vision",
    edu4_title: "Full Stack Developer",
    edu4_desc:
      "Expanding beyond the front end into back-end engineering, RESTful APIs, databases, authentication, and cloud deployment to architect and ship complete end-to-end web applications.",

    // Contact
    contact_eyebrow: "Get In Touch",
    contact_title: 'Contact <span class="gradient-text">Me</span>',
    contact_subtitle:
      "Looking for an enthusiastic Computer Science intern or Junior Front-End Developer? Send me a message and I'll respond as soon as possible.",
    contact_card_title: "Let's work together",
    contact_card_desc:
      "I'm currently open to internship opportunities, junior front-end roles, and collaborative web projects. Feel free to reach out through the form or any channel below.",
    contact_email_label: "Email Address",
    contact_location_label: "Location",
    contact_location_val: "Phnom Penh (Remote Friendly)",
    contact_avail_label: "Availability",
    contact_avail_val: "Open for Internship & Junior Roles",
    contact_socials_label: "Follow & message me",
    form_name_label: "Full Name",
    form_name_placeholder: "Full Name",
    form_name_error: "Please enter your full name (at least 2 characters).",
    form_email_label: "Email Address",
    form_email_placeholder: "your@email.com",
    form_email_error: "Please enter a valid email address.",
    form_subject_label: "Subject",
    form_subject_placeholder: "Internship Opportunity / Project Inquiry",
    form_subject_error: "Please enter a subject (at least 3 characters).",
    form_message_label: "Message",
    form_message_placeholder:
      "Tell me about the role, project, or how I can help...",
    form_message_error: "Please write a message of at least 10 characters.",
    form_submit_btn: "Send Message",
    form_sending: "Sending Message...",
    form_error_summary:
      "Please correct the highlighted fields before sending your message.",
    form_success_prefix: "Thank you, ",
    form_success_suffix:
      "! Your message has been validated and sent successfully.",
    toast_msg_sent: "Message sent successfully!",
    toast_email_copied: "Copied {email} to clipboard.",
    toast_cv_downloaded: "CV downloaded (Chhoun_Menghorn_CV.pdf).",

    // Footer
    footer_tagline:
      "CS Student (RUPP) & Junior Front-End Developer building modern web experiences.",
    footer_rights: "All rights reserved.",
    footer_back_top: "Back to Top",

    // Project Modal Data
    projects_modal: {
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
          "Clean responsive split-card layout with Dark Mode toggle built using Bootstrap 5 and JavaScript",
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
        image: "assets/image4.png",
        desc: "An interactive front-end Student Management dashboard enabling users to create, view, edit, search, and delete student records with instant KPI summary updates.",
        features: [
          "Complete Create, Read, Update, and Delete (CRUD) workflow in Vanilla JS",
          "Real-time search by student name/ID and filtering by course or status",
          "Dynamic KPI summary cards for total students, active courses, and attendance",
          "Client-side data persistence using browser localStorage",
        ],
        tech: ["HTML5", "CSS3", "Bootstrap 5", "JavaScript", "localStorage"],
        github:
          "https://github.com/a38548821-spec/Student-Management-System.git",
      },
    },
  },

  km: {
    doc_title:
      "Chhoun Menghorn | និស្សិតវិទ្យាសាស្ត្រកុំព្យូទ័រ (RUPP) និងអ្នកអភិវឌ្ឍន៍ Front-End",
    skip_link: "រំលងទៅខ្លឹមសារសំខាន់",

    // Navbar
    nav_home: "ទំព័រដើម",
    nav_about: "អំពីខ្ញុំ",
    nav_skills: "ជំនាញ",
    nav_projects: "គម្រោង",
    nav_education: "ការអប់រំ",
    nav_contact: "ទំនាក់ទំនង",
    nav_download_cv: "ទាញយក CV",
    theme_to_light: "ប្តូរទៅរបៀបភ្លឺ",
    theme_to_dark: "ប្តូរទៅរបៀបងងឹត",
    toast_theme_light: "បានប្តូរទៅរបៀបភ្លឺ (Light Mode)។",
    toast_theme_dark: "បានប្តូរទៅរបៀបងងឹត (Dark Mode)។",
    toast_lang_en: "Language switched to English.",
    toast_lang_km: "បានប្តូរភាសាទៅជាភាសាខ្មែរ។",

    // Hero
    hero_status: "បើកទទួលឱកាសកម្មសិក្សា និងការងារ Junior Front-End",
    hero_greeting: "សួស្តី! ខ្ញុំឈ្មោះ",
    // You may replace this with your Khmer script name anytime
    hero_name: "Chhoun Menghorn",
    hero_role_static: "និស្សិតវិទ្យាសាស្ត្រកុំព្យូទ័រ (CS)",
    typing_phrases: [
      "អ្នកអភិវឌ្ឍន៍ Front-End កម្រិតដំបូង",
      "អ្នករចនាគេហទំព័រ Responsive",
      "អ្នកចូលចិត្តរចនា UI/UX",
      "គោលដៅក្លាយជា Full Stack Developer",
    ],
    hero_desc:
      "ខ្ញុំកំពុងសិក្សានៅដេប៉ាតឺម៉ង់វិទ្យាសាស្ត្រកុំព្យូទ័រ នៃសាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ (RUPP)។ ខ្ញុំមានចំណង់ចំណូលចិត្តខ្លាំងលើការអភិវឌ្ឍន៍គេហទំព័រ និងបច្ចេកវិទ្យា ហើយកំពុងអនុវត្តបង្កើតគេហទំព័រទំនើប និង Responsive។",
    hero_btn_work: "មើលស្នាដៃរបស់ខ្ញុំ",
    hero_btn_contact: "ទាក់ទងមកខ្ញុំ",
    hero_connect: "ភ្ជាប់ទំនាក់ទំនង",
    hero_badge_fe_title: "Front-End",
    hero_badge_goal_title: "គោលដៅបន្ទាប់",
    hero_badge_goal_sub: "Full Stack Dev",
    hero_scroll: "អូសចុះក្រោម",

    // About
    about_eyebrow: "ស្គាល់អំពីខ្ញុំបន្ថែម",
    about_title: 'អំពី<span class="gradient-text">ខ្ញុំ</span>',
    about_stat_student: "និស្សិត",
    about_stat_projects: "គម្រោង",
    about_stat_dedicated: "ការតាំងចិត្ត",
    about_heading: "បង្កើតគេហទំព័រដែលស្អាត ទំនើប និងងាយស្រួលប្រើប្រាស់។",
    about_p1:
      'សួស្តី! ខ្ញុំឈ្មោះ <strong class="text-emphasis">Chhoun Menghorn</strong> ជានិស្សិតកំពុងសិក្សានៅ <strong class="text-emphasis">ដេប៉ាតឺម៉ង់វិទ្យាសាស្ត្រកុំព្យូទ័រ នៃសាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ (RUPP)</strong> និងជាអ្នកអភិវឌ្ឍន៍ Front-End កម្រិតដំបូង ដែលចូលចិត្តប្រែក្លាយគំនិតទៅជាគេហទំព័រដ៏ស្អាត ទំនើប និង Responsive។ ខ្ញុំយកចិត្តទុកដាក់លើការរចនាល្អ កូដមានរបៀបរៀបរយ និងបទពិសោធន៍អ្នកប្រើប្រាស់រលូនលើគ្រប់ទំហំអេក្រង់។',
    about_p2:
      "ចំណង់ចំណូលចិត្តលើការសរសេរកូដរបស់ខ្ញុំចាប់ផ្តើមពីការចង់ដឹងអំពីរបៀបដំណើរការនៃគេហទំព័រប្រចាំថ្ងៃ។ ការដោះស្រាយបញ្ហា Layout ការកែលម្អលម្អិតលើ UI និងការបន្ថែមអន្តរកម្មដោយប្រើ JavaScript គឺជាកម្លាំងចិត្តជំរុញឱ្យខ្ញុំអភិវឌ្ឍសមត្ថភាពជារៀងរាល់ថ្ងៃ។",
    about_p3:
      'គោលដៅអាជីពរបស់ខ្ញុំគឺចង់ក្លាយជា <strong class="text-accent">Full Stack Developer</strong> ដែលអាចអភិវឌ្ឍកម្មវិធីគេហទំព័រពេញលេញ ទាំងផ្នែក Front-End និង Back-End។ បច្ចុប្បន្ន ខ្ញុំកំពុងពង្រឹងមូលដ្ឋានគ្រឹះលើ HTML5, CSS3, Bootstrap 5, JavaScript និង Git/GitHub ព្រមទាំងកំពុងសិក្សា <strong class="text-emphasis">React.js</strong> តាមរយៈគម្រោងអនុវត្តជាក់ស្តែង។',
    about_hl1_title: "គោលដៅអាជីព",
    about_hl1_desc: "ក្លាយជាអ្នកអភិវឌ្ឍន៍ Full Stack",
    about_hl2_title: "ដំណើរការសិក្សា",
    about_hl2_desc: "JavaScript ES6+ និង React.js",
    about_hl3_title: "ការរចនា UI",
    about_hl3_desc: "រចនាបែប Mobile-First Responsive",
    about_hl4_title: "ភាពទំនេរ",
    about_hl4_desc: "កម្មសិក្សា និងការងារ Junior",

    // Skills
    skills_eyebrow: "ជំនាញបច្ចេកទេស",
    skills_title: '<span class="gradient-text">ជំនាញ</span>របស់ខ្ញុំ',
    skills_subtitle:
      "បច្ចេកវិទ្យា Front-End ឧបករណ៍ និងជំនាញរចនា Responsive ដែលខ្ញុំប្រើប្រាស់ដើម្បីបង្កើតគេហទំព័រប្រកបដោយគុណភាព។",
    skills_panel1_title: "បច្ចេកវិទ្យា Front-End ស្នូល",
    skills_panel1_sub: "រចនាសម្ព័ន្ធ ការតុបតែង និងអន្តរកម្ម",
    skill_html_note:
      "ការប្រើ Semantic HTML ទម្រង់បំពេញ និងរចនាសម្ព័ន្ធឯកសារមានរបៀប",
    skill_css_note:
      "Flexbox, CSS Grid, Custom Properties និងចលនារលូន",
    skill_bs_note: "ប្រព័ន្ធ Grid 12 ជួរឈរ Components និង Utility Classes",
    skill_js_note:
      "ES6+, DOM Manipulation, Events, ការផ្ទៀងផ្ទាត់ទម្រង់ និងអន្តរកម្ម",
    skills_panel2_title: "Framework ឧបករណ៍ និងការរចនា",
    skills_panel2_sub: "របៀបធ្វើការទំនើប និងការរីកចម្រើនឥតឈប់ឈរ",
    skill_learning_badge: "កំពុងសិក្សា",
    skill_react_note:
      "មូលដ្ឋានគ្រឹះ Components, Props, State និង React Hooks",
    skill_git_note:
      "ការគ្រប់គ្រងកូដ Version Control, Branching និង GitHub Repositories",
    skill_rwd_label: "ការរចនាគេហទំព័រ Responsive",
    skill_rwd_note:
      "ការរចនាបែប Mobile-First, Media Queries និងត្រូវគ្នាលើគ្រប់ឧបករណ៍",
    skills_roadmap_title: "ជំហានបន្ទាប់ក្នុងផែនទី Full Stack",

    // Projects
    projects_eyebrow: "ស្នាដៃលេចធ្លោ",
    projects_title: '<span class="gradient-text">គម្រោង</span>របស់ខ្ញុំ',
    projects_subtitle:
      "បណ្តុំគម្រោង Front-End អនុវត្តផ្ទាល់ ដែលបង្ហាញពីការរចនា UI ស្អាត ប្រព័ន្ធ Responsive និងមុខងារអន្តរកម្មដោយប្រើ JavaScript។",
    filter_all: "គម្រោងទាំងអស់",
    filter_webapp: "កម្មវិធីគេហទំព័រ",
    filter_ui: "UI និង Landing Page",
    proj1_badge: "Front-End & UI",
    proj1_title: "គេហទំព័រហាងសម្លៀកបំពាក់ ZANDO UI",
    proj1_desc:
      "ការរចនា Front-End UI ឡើងវិញសម្រាប់គេហទំព័រហាងសម្លៀកបំពាក់ ZANDO ដោយប្រើ Semantic HTML5, CSS3 (Flexbox & Grid) និងអន្តរកម្ម Vanilla JavaScript។",
    proj2_badge: "កម្មវិធីគេហទំព័រ",
    proj2_title: "ម៉ាស៊ីនគិតលេខវិទ្យាសាស្ត្រ (Scientific Calculator)",
    proj2_desc:
      "កម្មវិធីម៉ាស៊ីនគិតលេខវិទ្យាសាស្ត្រលើគេហទំព័រដែលមានភាពជាក់លាក់ គាំទ្រអនុគមន៍ត្រីកោណមាត្រ ប្រវត្តិគណនា ផ្លូវកាត់ក្តារចុច និងរបៀបងងឹត (Dark Mode)។",
    proj3_badge: "UI & Landing",
    proj3_title: "ទំព័រហាងសម្លៀកបំពាក់ ELEGANCE",
    proj3_desc:
      "ទំព័រ Landing Page ហាងសម្លៀកបំពាក់ ELEGANCE បែប Mobile-First ដែលបង្កើតដោយ HTML5, CSS3 និង Bootstrap 5 Grid និង Carousel ដើម្បីបង្ហាញម៉ូដសម្លៀកបំពាក់តាមរដូវកាល។",
    proj4_badge: "កម្មវិធីគេហទំព័រ",
    proj4_title: "ប្រព័ន្ធគ្រប់គ្រងនិស្សិត (Student Management)",
    proj4_desc:
      "ផ្ទាំងគ្រប់គ្រង CRUD សម្រាប់គ្រប់គ្រងព័ត៌មាននិស្សិត មុខវិជ្ជា និងវត្តមាន ដែលមានមុខងារស្វែងរកភ្លាមៗ តម្រៀបតាមស្ថានភាព និងរក្សាទុកទិន្នន័យលើ Browser។",
    btn_live_demo: "មើលគំរូផ្ទាល់",
    btn_github_code: "កូដលើ GitHub",
    modal_features_heading: "មុខងារសំខាន់ៗដែលបានបង្កើត",
    modal_view_github: "មើលកូដលើ GitHub",
    modal_close: "បិទផ្ទាំង",

    // Education
    edu_eyebrow: "ការសិក្សា និងដំណើររីកចម្រើន",
    edu_title: '<span class="gradient-text">ការអប់រំ</span>របស់ខ្ញុំ',
    edu_subtitle:
      "មូលដ្ឋានគ្រឹះសិក្សានៅដេប៉ាតឺម៉ង់វិទ្យាសាស្ត្រកុំព្យូទ័រ (RUPP) ការផ្តោតលើ Front-End បច្ចុប្បន្ន និងចក្ខុវិស័យឆ្ពោះទៅរកវិស្វកម្ម Full Stack។",
    edu1_badge: "បច្ចុប្បន្ន",
    edu1_sub: "សាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ (RUPP)",
    edu1_title: "ដេប៉ាតឺម៉ង់វិទ្យាសាស្ត្រកុំព្យូទ័រ",
    edu1_desc:
      "កំពុងសិក្សានៅដេប៉ាតឺម៉ង់វិទ្យាសាស្ត្រកុំព្យូទ័រ នៃសាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ (RUPP) ដោយបង្កើតមូលដ្ឋានគ្រឹះរឹងមាំលើវិទ្យាសាស្ត្រកុំព្យូទ័រ ក្បួនដោះស្រាយ (Algorithms) ការគិតវិភាគ និងការអភិវឌ្ឍន៍កម្មវិធីទំនើប។",
    edu2_badge: "កំពុងសិក្សា",
    edu2_sub: "មុខវិជ្ជាស្នូល",
    edu2_title: "កំពុងសិក្សាជំនាញវិទ្យាសាស្ត្រកុំព្យូទ័រ",
    edu2_desc:
      "កំពុងសិក្សាសកម្មលើមុខវិជ្ជាស្នូលវិទ្យាសាស្ត្រកុំព្យូទ័រ នៅ RUPP ដូចជា ការអភិវឌ្ឍន៍គេហទំព័រ ប្រព័ន្ធទិន្នន័យ (Database) ការសរសេរកម្មវិធី OOP មូលដ្ឋានបណ្តាញ និងការរចនា UI/UX តាមរយៈការអនុវត្តជាក់ស្តែង។",
    edu3_badge: "ផ្តោតសំខាន់",
    edu3_sub: "ការអនុវត្តដោយខ្លួនឯង",
    edu3_title: "កំពុងសិក្សាការអភិវឌ្ឍន៍ Front-End",
    edu3_desc:
      "ផ្តោតការយកចិត្តទុកដាក់លើការប្រើប្រាស់ HTML5, CSS3, Bootstrap 5, Vanilla JavaScript, Git & GitHub និងកំពុងអនុវត្តបង្កើត Components អន្តរកម្មជាមួយ React.js។",
    edu4_badge: "គោលដៅអនាគត",
    edu4_sub: "ចក្ខុវិស័យអាជីព",
    edu4_title: "អ្នកអភិវឌ្ឍន៍ Full Stack Developer",
    edu4_desc:
      "ពង្រីកសមត្ថភាពពី Front-End ទៅកាន់ផ្នែក Back-End, RESTful APIs, ប្រព័ន្ធមូលដ្ឋានទិន្នន័យ ការផ្ទៀងផ្ទាត់សុវត្ថិភាព និងការដាក់ឱ្យដំណើរការលើ Cloud ដើម្បីបង្កើតគេហទំព័រពេញលេញ។",

    // Contact
    contact_eyebrow: "ទំនាក់ទំនង",
    contact_title: 'ទាក់ទងមក<span class="gradient-text">ខ្ញុំ</span>',
    contact_subtitle:
      "កំពុងស្វែងរកនិស្សិតកម្មសិក្សាវិទ្យាសាស្ត្រកុំព្យូទ័រ ឬ Junior Front-End Developer ដែលមានឆន្ទៈខ្ពស់មែនទេ? សូមផ្ញើសារមកខ្ញុំ ខ្ញុំនឹងឆ្លើយតបវិញឱ្យបានឆាប់បំផុត។",
    contact_card_title: "សហការជាមួយខ្ញុំ",
    contact_card_desc:
      "បច្ចុប្បន្នខ្ញុំបើកទទួលឱកាសកម្មសិក្សា តួនាទី Junior Front-End និងការសហការគម្រោងគេហទំព័រ។ សូមទាក់ទងតាមទម្រង់ខាងស្តាំ ឬបណ្តាញខាងក្រោម។",
    contact_email_label: "អាសយដ្ឋានអ៊ីមែល",
    contact_location_label: "ទីតាំង",
    contact_location_val: "ភ្នំពេញ (អាចធ្វើការពីចម្ងាយបាន)",
    contact_avail_label: "ភាពទំនេរ",
    contact_avail_val: "បើកទទួលកម្មសិក្សា និងការងារ Junior",
    contact_socials_label: "តាមដាន និងផ្ញើសារ",
    form_name_label: "ឈ្មោះពេញ",
    form_name_placeholder: "បញ្ចូលឈ្មោះពេញរបស់អ្នក",
    form_name_error: "សូមបញ្ចូលឈ្មោះពេញរបស់អ្នក (យ៉ាងតិច ២ តួអក្សរ)។",
    form_email_label: "អាសយដ្ឋានអ៊ីមែល",
    form_email_placeholder: "your@email.com",
    form_email_error: "សូមបញ្ចូលអាសយដ្ឋានអ៊ីមែលឱ្យបានត្រឹមត្រូវ។",
    form_subject_label: "ប្រធានបទ",
    form_subject_placeholder: "ឱកាសកម្មសិក្សា / សាកសួរអំពីគម្រោង",
    form_subject_error: "សូមបញ្ចូលប្រធានបទ (យ៉ាងតិច ៣ តួអក្សរ)។",
    form_message_label: "សារ",
    form_message_placeholder:
      "សូមប្រាប់ខ្ញុំអំពីតួនាទី គម្រោង ឬអ្វីដែលខ្ញុំអាចជួយបាន...",
    form_message_error: "សូមសរសេរសារយ៉ាងតិច ១០ តួអក្សរ។",
    form_submit_btn: "ផ្ញើសារ",
    form_sending: "កំពុងផ្ញើសារ...",
    form_error_summary: "សូមកែតម្រូវប្រអប់ដែលមានសញ្ញាពណ៌ក្រហមមុនពេលផ្ញើសារ។",
    form_success_prefix: "សូមអរគុណ ",
    form_success_suffix: "! សាររបស់អ្នកត្រូវបានផ្ទៀងផ្ទាត់ និងផ្ញើដោយជោគជ័យ។",
    toast_msg_sent: "បានផ្ញើសារដោយជោគជ័យ!",
    toast_email_copied: "បានចម្លង {email} រួចរាល់។",
    toast_cv_downloaded: "បានទាញយកប្រវត្តិរូប (Chhoun_Menghorn_CV.pdf)។",

    // Footer
    footer_tagline:
      "និស្សិតវិទ្យាសាស្ត្រកុំព្យូទ័រ (RUPP) និង Junior Front-End Developer ដែលបង្កើតគេហទំព័រទំនើប និង Responsive។",
    footer_rights: "រក្សាសិទ្ធិគ្រប់យ៉ាង។",
    footer_back_top: "ឡើងទៅលើ",

    // Project Modal Data
    projects_modal: {
      portfolio: {
        category: "FRONT-END UI • គំរូគេហទំព័រ",
        title: "គេហទំព័រហាងសម្លៀកបំពាក់ ZANDO UI",
        image: "assets/image1.png",
        desc: "ការរចនា Front-End UI ឡើងវិញសម្រាប់គេហទំព័រហាងសម្លៀកបំពាក់ ZANDO ដោយប្រើ Semantic HTML5, CSS3 (Flexbox & Grid) និង Vanilla JavaScript ដើម្បីបង្ហាញពីរចនាសម្ព័ន្ធ Layout ស្អាត និងវិជ្ជាជីវៈ។",
        features: [
          "របារម៉ឺនុយពហុប្រភេទ (Women, Men, Beauty, Kids, Lifestyle) រួមជាមួយប្រអប់ស្វែងរក និងរូបតំណាងផ្សេងៗ",
          "ស្លាយបដា Hero អន្តរកម្មបង្កើតដោយ Vanilla JavaScript សម្រាប់ការផ្លាស់ប្តូររូបភាពយ៉ាងរលូន",
          "ផ្នែកបង្ហាញម៉ាកដៃគូរៀបចំដោយ CSS Flexbox & Grid (Ten Eleven, Gatoni, Tag Space, 361°, Routine, Pomelo)",
          "ការរចនា Responsive បែប Mobile-First សមស្របលើកុំព្យូទ័រ ថេប្លេត និងទូរស័ព្ទដៃ",
        ],
        tech: ["HTML5", "CSS3", "Vanilla JavaScript"],
        github: "https://github.com/a38548821-spec/zando3.git",
      },
      auth: {
        category: "កម្មវិធីគេហទំព័រ • ការគណនាវិទ្យាសាស្ត្រ",
        title: "ម៉ាស៊ីនគិតលេខវិទ្យាសាស្ត្រ (Scientific Calculator)",
        image: "assets/image3.png",
        desc: "កម្មវិធីម៉ាស៊ីនគិតលេខវិទ្យាសាស្ត្រ Responsive ដែលគាំទ្រការគណនាកន្សោមលម្អិត អនុគមន៍ត្រីកោណមាត្រ លោការីត ប្រវត្តិគណនា និងផ្លូវកាត់ក្តារចុចពេញលេញ។",
        features: [
          "ការគណនាលេខ និងវិទ្យាសាស្ត្រត្រឹមត្រូវ (sin, cos, tan, log, π, √, ស្វ័យគុណ) ជាមួយរបៀប DEG និង RAD",
          "ផ្ទាំងប្រវត្តិគណនាអន្តរកម្មសម្រាប់មើល លុប ឬទាញយកកន្សោមចាស់មកគណនាឡើងវិញដោយចុចតែម្តង",
          "គាំទ្រផ្លូវកាត់ក្តារចុច (Enter ដើម្បីគណនា, Esc ដើម្បីសម្អាត) និងមុខងារចម្លងលទ្ធផលភ្លាមៗ",
          "រចនាបែប Split-Card Responsive ជាមួយរបៀបងងឹត (Dark Mode) ដោយប្រើ Bootstrap 5 និង JavaScript",
        ],
        tech: ["HTML5", "CSS3", "Bootstrap 5", "JavaScript"],
        github: "https://github.com/a38548821-spec",
      },
      landing: {
        category: "UI & Landing Page • ការរចនា Mobile-First",
        title: "ទំព័រហាងសម្លៀកបំពាក់ ELEGANCE",
        image: "assets/image2.png",
        desc: "ទំព័រ Landing Page ហាងសម្លៀកបំពាក់ ELEGANCE ដែលបង្កើតដោយ Semantic HTML5, CSS3 និង Bootstrap 5 Grid និង Carousel ដើម្បីបង្ហាញម៉ូដសម្លៀកបំពាក់តាមរដូវកាល។",
        features: [
          "របារម៉ឺនុយ Responsive មានឡូហ្គោ តំណភ្ជាប់ម៉ឺនុយ និងប៊ូតុង Login / Shop Now",
          "ស្លាយរូបភាព Hero ពេញទទឹងប្រើ Bootstrap 5 Carousel សម្រាប់បង្ហាញប្រូម៉ូសិនពិសេស",
          "ផ្នែកជ្រើសរើសតាមប្រភេទទំនិញ (Shop By Category) រៀបចំដោយ Bootstrap 5 Grid",
          "ដំណើរការរលូនលើគ្រប់ទំហំអេក្រង់ទាំង Desktop, Tablet និង Smartphone",
        ],
        tech: ["HTML5", "CSS3", "Bootstrap 5", "Responsive UI"],
        github: "https://github.com/a38548821-spec/Clothes-shop.git",
      },
      "student-mgmt": {
        category: "កម្មវិធីគេហទំព័រ • ផ្ទាំងគ្រប់គ្រង CRUD",
        title: "ប្រព័ន្ធគ្រប់គ្រងនិស្សិត (Student Management)",
        image: "assets/image4.png",
        desc: "ផ្ទាំងគ្រប់គ្រងនិស្សិតអន្តរកម្មដែលអនុញ្ញាតឱ្យបន្ថែម មើល កែប្រែ ស្វែងរក និងលុបកំណត់ត្រានិស្សិត ជាមួយការធ្វើបច្ចុប្បន្នភាពស្ថិតិ KPI ភ្លាមៗ។",
        features: [
          "មុខងារ CRUD ពេញលេញ (បង្កើត មើល កែប្រែ និងលុប) ដោយប្រើ Vanilla JavaScript",
          "ការស្វែងរកតាមឈ្មោះ ឬលេខសម្គាល់និស្សិតភ្លាមៗ និងតម្រៀបតាមមុខវិជ្ជា ឬស្ថានភាព",
          "កាតសង្ខេបស្ថិតិ KPI បង្ហាញចំនួននិស្សិតសរុប មុខវិជ្ជាសកម្ម និងអត្រាវត្តមាន",
          "រក្សាទុកទិន្នន័យលើ Browser ដោយប្រើ localStorage",
        ],
        tech: ["HTML5", "CSS3", "Bootstrap 5", "JavaScript", "localStorage"],
        github:
          "https://github.com/a38548821-spec/Student-Management-System.git",
      },
    },
  },
};

/* Global State for Active Language, Theme, and Typing Loop */
let currentLang = "en";
let currentTheme = "dark";
let typingTimerId = null;

function t(key) {
  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  return dict[key] !== undefined ? dict[key] : TRANSLATIONS.en[key] || "";
}

document.addEventListener("DOMContentLoaded", () => {
  // Update footer copyright year dynamically
  const currentYearEl = document.getElementById("currentYear");
  if (currentYearEl) {
    currentYearEl.textContent = new Date().getFullYear();
  }

  // Initialize theme & language first so UI renders with saved preferences
  initThemeSwitcher();
  initLanguageSwitcher();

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
  const toast = bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 3200 });
  toast.show();
}

/* ============================================================================
   1. DARK MODE / LIGHT MODE SWITCHER
   ============================================================================ */
function initThemeSwitcher() {
  const toggleBtn = document.getElementById("themeToggleBtn");
  const savedTheme = (() => {
    try {
      return localStorage.getItem("portfolio_theme");
    } catch {
      return null;
    }
  })();

  currentTheme = savedTheme === "light" ? "light" : "dark";
  applyTheme(currentTheme, false);

  if (!toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(nextTheme, true);
  });
}

function applyTheme(theme, notify = false) {
  currentTheme = theme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", currentTheme);

  try {
    localStorage.setItem("portfolio_theme", currentTheme);
  } catch {
    // Ignore storage errors in restricted environments
  }

  updateThemeButtonLabel();

  if (notify) {
    showToast(
      currentTheme === "light" ? t("toast_theme_light") : t("toast_theme_dark"),
    );
  }
}

function updateThemeButtonLabel() {
  const toggleBtn = document.getElementById("themeToggleBtn");
  if (!toggleBtn) return;

  const label =
    currentTheme === "dark" ? t("theme_to_light") : t("theme_to_dark");
  toggleBtn.setAttribute("aria-label", label);
  toggleBtn.setAttribute("title", label);
}

/* ============================================================================
   2. ENGLISH / KHMER LANGUAGE SWITCHER (i18n)
   ============================================================================ */
function initLanguageSwitcher() {
  const langButtons = document.querySelectorAll(".lang-btn[data-lang]");
  const savedLang = (() => {
    try {
      return localStorage.getItem("portfolio_lang");
    } catch {
      return null;
    }
  })();

  currentLang = savedLang === "km" ? "km" : "en";
  applyLanguage(currentLang, false);

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.getAttribute("data-lang");
      if (!selected || selected === currentLang) return;
      applyLanguage(selected, true);
    });
  });
}

function applyLanguage(lang, notify = false) {
  currentLang = lang === "km" ? "km" : "en";
  document.documentElement.setAttribute("lang", currentLang);
  document.title = t("doc_title");

  try {
    localStorage.setItem("portfolio_lang", currentLang);
  } catch {
    // Ignore storage errors
  }

  // Update active button state on language switcher
  document.querySelectorAll(".lang-btn[data-lang]").forEach((btn) => {
    const isActive = btn.getAttribute("data-lang") === currentLang;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  // Apply plain text translations
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const value = t(key);
    if (value) el.textContent = value;
  });

  // Apply rich HTML translations (headings with gradient spans, inline strong text)
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    const value = t(key);
    if (value) el.innerHTML = value;
  });

  // Apply input placeholders
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    const value = t(key);
    if (value) el.setAttribute("placeholder", value);
  });

  // Sync theme toggle tooltip & restart Hero typing animation in active language
  updateThemeButtonLabel();
  if (notify) {
    initTypingAnimation(true);
    showToast(currentLang === "km" ? t("toast_lang_km") : t("toast_lang_en"));
  }
}

/* ============================================================================
   3. GRACEFUL IMAGE FALLBACKS (If local assets are moved or replaced)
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
          </svg>`,
        );
    });
  }
}

/* ============================================================================
   4. SMOOTH SCROLLING WITH FIXED NAVBAR OFFSET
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
        targetSection.getBoundingClientRect().top +
        window.scrollY -
        navHeight +
        2;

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
   5. MOBILE NAVBAR TOGGLE & AUTO-CLOSE BEHAVIOR
   ============================================================================ */
function initMobileNavbar() {
  const navbarCollapse = document.getElementById("navbarNav");
  const navbarToggler = document.getElementById("navbarToggler");
  if (!navbarCollapse || !navbarToggler) return;

  const navLinks = navbarCollapse.querySelectorAll(".nav-link, #downloadCvBtn");

  // Close mobile menu when a link or action button is clicked
  navLinks.forEach((item) => {
    item.addEventListener("click", () => {
      if (
        navbarCollapse.classList.contains("show") &&
        typeof bootstrap !== "undefined"
      ) {
        const bsCollapse =
          bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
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
   6. SCROLL EFFECTS: NAVBAR STATE, ACTIVE LINK HIGHLIGHT, PROGRESS & BACK TO TOP
   ============================================================================ */
function initScrollEffects() {
  const navbar = document.getElementById("mainNavbar");
  const scrollProgress = document.getElementById("scrollProgress");
  const backToTopBtn = document.getElementById("backToTopBtn");
  const navLinks = document.querySelectorAll(
    '#mainNavbar .nav-link[href^="#"]',
  );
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
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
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
    if (
      window.innerHeight + scrollY >=
      document.documentElement.scrollHeight - 24
    ) {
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
   7. TYPING TEXT ANIMATION (GRAPHEME-SAFE FOR BOTH ENGLISH & KHMER)
   ============================================================================ */
function splitGraphemes(text) {
  if (typeof Intl !== "undefined" && typeof Intl.Segmenter === "function") {
    const segmenter = new Intl.Segmenter(currentLang, {
      granularity: "grapheme",
    });
    return Array.from(segmenter.segment(text), (seg) => seg.segment);
  }
  return Array.from(text);
}

function initTypingAnimation(restartImmediately = false) {
  const typingEl = document.getElementById("typingText");
  if (!typingEl) return;

  // Cancel any existing loop before restarting (e.g., on language switch)
  if (typingTimerId !== null) {
    window.clearTimeout(typingTimerId);
    typingTimerId = null;
  }

  const rawPhrases = t("typing_phrases");
  const phrases = Array.isArray(rawPhrases)
    ? rawPhrases.map((p) => splitGraphemes(p))
    : [splitGraphemes("Junior Front-End Developer")];

  // Immediately render the first phrase cleanly in the active language
  typingEl.textContent = phrases[0].join("");

  // Respect reduced-motion preference
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  let phraseIndex = 0;
  let charIndex = phrases[0].length;
  let isDeleting = false;

  const typeLoop = () => {
    const currentClusters = phrases[phraseIndex];

    if (isDeleting) {
      charIndex -= 1;
      typingEl.textContent = currentClusters.slice(0, charIndex).join("");
    } else {
      charIndex += 1;
      typingEl.textContent = currentClusters.slice(0, charIndex).join("");
    }

    let delay = isDeleting ? 45 : 85;

    if (!isDeleting && charIndex === currentClusters.length) {
      delay = 2200;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 380;
    }

    typingTimerId = window.setTimeout(typeLoop, delay);
  };

  // Start after displaying the default role title cleanly
  typingTimerId = window.setTimeout(
    () => {
      isDeleting = true;
      typeLoop();
    },
    restartImmediately ? 1800 : 2400,
  );
}

/* ============================================================================
   8. SCROLL REVEAL ANIMATIONS & SKILL PROGRESS BAR ANIMATION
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
    { threshold: 0.14, rootMargin: "0px 0px -40px 0px" },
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
      { threshold: 0.2 },
    );
    skillsObserver.observe(skillsSection);
  }
}

/* ============================================================================
   9. PROJECT CATEGORY FILTERS & INTERACTIVE LIVE PREVIEW MODAL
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
  if (!modalEl || !demoButtons.length || typeof bootstrap === "undefined") {
    return;
  }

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
      const localizedProjects = t("projects_modal");
      const project = localizedProjects && localizedProjects[key];
      if (!project) return;

      titleEl.textContent = project.title;
      categoryEl.textContent = project.category;
      imgEl.src = project.image;
      imgEl.alt = `${project.title} preview`;
      descEl.textContent = project.desc;
      githubEl.href = project.github;

      featuresEl.innerHTML = project.features
        .map((feature) => `<li>${escapeHtml(feature)}</li>`)
        .join("");

      techEl.innerHTML = project.tech
        .map((item) => `<span class="tech-badge">${escapeHtml(item)}</span>`)
        .join("");

      modalInstance.show();
    });
  });
}

/* ============================================================================
   10. CONTACT FORM VALIDATION (REAL-TIME + ON SUBMIT, BILINGUAL)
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

  const checkFullName = () =>
    validateField(fullNameInput, fullNameInput.value.trim().length >= 2);
  const checkEmail = () =>
    validateField(emailInput, emailPattern.test(emailInput.value.trim()));
  const checkSubject = () =>
    validateField(subjectInput, subjectInput.value.trim().length >= 3);
  const checkMessage = () =>
    validateField(messageInput, messageInput.value.trim().length >= 10);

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
      if (
        input.value.trim().length > 0 ||
        input.classList.contains("is-invalid")
      ) {
        validator();
      }
    });
    input.addEventListener("input", () => {
      if (
        input.classList.contains("is-invalid") ||
        input.classList.contains("is-valid")
      ) {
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
      formStatus.innerHTML = `<i class="bi bi-exclamation-triangle me-2"></i>${escapeHtml(
        t("form_error_summary"),
      )}`;

      // Focus the first invalid input for accessibility
      const firstInvalid = form.querySelector(".is-invalid");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // Show brief sending state for smooth UX feedback
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>${escapeHtml(
      t("form_sending"),
    )}`;

    window.setTimeout(() => {
      const senderName = fullNameInput.value.trim();

      formStatus.className = "form-status success";
      formStatus.innerHTML = `<i class="bi bi-check-circle me-2"></i>${escapeHtml(
        t("form_success_prefix"),
      )}<strong>${escapeHtml(senderName)}</strong>${escapeHtml(
        t("form_success_suffix"),
      )}`;

      form.reset();
      if (messageCounter) messageCounter.textContent = "0 / 500";
      fieldValidators.forEach(([input]) => {
        input.classList.remove("is-valid", "is-invalid");
        input.removeAttribute("aria-invalid");
      });

      submitBtn.disabled = false;
      submitBtn.innerHTML = `<span class="btn-text"><i class="bi bi-send me-2" aria-hidden="true"></i><span data-i18n="form_submit_btn">${escapeHtml(
        t("form_submit_btn"),
      )}</span></span>`;

      showToast(t("toast_msg_sent"));
    }, 650);
  });
}

// Escape HTML to safely display dynamic/user-entered strings
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

/* ============================================================================
   11. COPY EMAIL TO CLIPBOARD BUTTON
   ============================================================================ */
function initCopyEmail() {
  const copyBtn = document.getElementById("copyEmailBtn");
  const emailValue = document.getElementById("emailValue");
  if (!copyBtn || !emailValue) return;

  copyBtn.addEventListener("click", async () => {
    const emailText = emailValue.textContent.trim();
    try {
      await navigator.clipboard.writeText(emailText);
      showToast(t("toast_email_copied").replace("{email}", emailText));
    } catch {
      showToast(`Email: ${emailText}`);
    }
  });
}

/* ============================================================================
   12. DOWNLOAD CV (GENERATES A CLEAN, VALID SINGLE-PAGE PDF CLIENT-SIDE)
   ============================================================================ */
function initDownloadCv() {
  const downloadBtn = document.getElementById("downloadCvBtn");
  if (!downloadBtn) return;

  downloadBtn.addEventListener("click", () => {
    // Customize your CV details below before publishing your portfolio
    const pdfBlob = generateResumePdf({
      name: "Chhoun Menghorn",
      title: "Computer Science Student (RUPP) | Junior Front-End Developer",
      contact: "a38548821@gmail.com  |  github.com/a38548821-spec  |  Phnom Penh",
      summary:
        "Motivated Computer Science student at the Royal University of Phnom Penh (RUPP) passionate about modern web development, responsive UI design, and writing clean, maintainable code. Career goal: Full Stack Developer.",
      skills:
        "HTML5, CSS3, Bootstrap 5, JavaScript (ES6+), React.js (Learning), Git & GitHub, Responsive Web Design",
      projects: [
        "ZANDO Fashion Storefront UI - Responsive e-commerce UI (HTML5, CSS3, Vanilla JavaScript)",
        "Scientific Calculator - Precision expression evaluator with history & Dark Mode (Bootstrap 5, JS)",
        "ELEGANCE Fashion Landing Page - Mobile-first fashion landing UI with Bootstrap 5 Carousel",
        "Student Management System - Interactive CRUD dashboard with search, filters & localStorage",
      ],
      education: [
        "Department of Computer Science - Royal University of Phnom Penh (RUPP)",
        "Front-End Development Focus - Hands-on responsive web projects & React.js",
        "Career Objective - Advancing into Full Stack Web Development",
      ],
    });

    const url = URL.createObjectURL(pdfBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Chhoun_Menghorn_CV.pdf";
    document.body.appendChild(link);
    link.click();
    link.remove();

    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
    showToast(t("toast_cv_downloaded"));
  });
}

/**
 * Generates a lightweight, standards-compliant PDF 1.4 document with zero external dependencies.
 */
function generateResumePdf(data) {
  const escapePdfText = (str) =>
    String(str)
      .replace(/\\/g, "\\\\")
      .replace(/\(/g, "\\(")
      .replace(/\)/g, "\\)");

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
    ops.push(
      `BT /${font} ${size} Tf ${r} ${g} ${b} rg ${x} ${y} Td (${escapePdfText(text)}) Tj ET`,
    );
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
