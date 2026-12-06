/* ==========================================================================
   Md. Mehedi Hasan — Dynamic Portfolio Logic & AI Chatbot Engine (v2)
   ========================================================================== */

const FALLBACK_DATA = {
  profile: {
    name: "Md. Mehedi Hasan",
    role: "Software Engineering Student & Youth Leader",
    formalBadge: "B.Sc. in Software Engineering • Daffodil International University",
    bio: "Hi, I am Md. Mehedi Hasan, a Software Engineering student at Daffodil International University. Beyond coding and building software projects, I enjoy leading volunteer teams, participating in campus clubs, traveling, and capturing nature and everyday moments through photography.",
    location: "Savar, Dhaka, Bangladesh",
    email: "251-35-322@diu.edu.bd",
    studentId: "251-35-322",
    avatar: "assets/profile.jpg",
    secondaryPhoto: "assets/travel-portrait.jpg",
    cvUrl: "assets/Md_Mehedi_Hasan_CV.pdf",
    socials: {
      linkedin:
        "https://www.linkedin.com/in/md-mehedi-hasan-052a5834a?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      facebook: "https://www.facebook.com/share/1bwu3UDHQ5/",
      email: "mailto:251-35-322@diu.edu.bd",
    },
  },
  projects: [
    {
      id: 1,
      title: "GramSheba: Union Parishad Digital Service Portal",
      tech: "Web & Digital Governance",
      status: "Working on it",
      icon: "🏛️",
      description:
        "A digital service portal designed for local Union Parishad offices so villagers can easily apply for certificates, pay fees online, and get SMS updates from home.",
      highlights: [
        "Online Certificate Applications",
        "Digital Fee Payment",
        "Automated SMS Alerts",
      ],
    },
    {
      id: 2,
      title: "Smart Library Management System",
      tech: "With Java (OOP)",
      status: "Completed",
      icon: "📚",
      description:
        "An object-oriented Java application that makes it easy to catalog books, register student members, and track book borrowing and returns automatically.",
      highlights: [
        "Book Cataloging & Search",
        "Member Registration",
        "Automated Borrow & Return",
      ],
    },
    {
      id: 3,
      title: "Smart Online Shopping System",
      tech: "With Java (OOP)",
      status: "Completed",
      icon: "🛒",
      description:
        "A user-friendly digital shopping system in Java where customers can browse products, manage their shopping cart, and complete smooth order checkouts.",
      highlights: [
        "Product Catalog Browsing",
        "Interactive Cart Management",
        "Instant Order Checkout",
      ],
    },
    {
      id: 4,
      title: "Medical Store Management",
      tech: "With C Program",
      status: "Completed",
      icon: "💊",
      description:
        "A simple and fast console application built with C to manage medicine stock, check expiry dates, and generate customer billing records for a pharmacy.",
      highlights: [
        "Medicine Inventory Tracking",
        "Expiry Date Alerts",
        "Fast Customer Billing",
      ],
    },
  ],
  education: [
    {
      degree: "Bachelor of Science in Software Engineering (B.Sc.)",
      institution: "Daffodil International University, Daffodil Smart City",
      group: "Software Engineering",
      result: "CGPA 3.95 (Previous Semester)",
      duration: "2025 – 2028",
      board: "Daffodil Smart City, Ashulia",
      website: "https://daffodilvarsity.edu.bd/",
      bgImage: "assets/diu-campus.jpg",
      badge: "University",
    },
    {
      degree: "Higher Secondary Certificate (H.S.C.)",
      institution: "Govt. Ananda Mohan College, Mymensingh",
      group: "Science",
      result: "GPA 5.00",
      duration: "2021 – 2023",
      board: "Mymensingh Board",
      website: "https://www.anandamohangovtcollege.edu.bd/",
      bgImage: "assets/amc-campus.jpg",
      badge: "College",
    },
    {
      degree: "Secondary School Certificate (S.S.C.)",
      institution: "Mymensingh Zilla School, Mymensingh",
      group: "Science",
      result: "GPA 5.00",
      duration: "2019 – 2021",
      board: "Mymensingh Board",
      website: "http://www.mzs.edu.bd/",
      bgImage: "assets/mzs-campus.jpg",
      badge: "School",
    },
  ],
  courses: [
    {
      semester: "Current Semester",
      code: "STA 135 / STA 101",
      name: "Probability & Statistics in Software Engineering / Statistics I",
      credit: 3,
      status: "Running",
    },
    {
      semester: "Current Semester",
      code: "SE 232",
      name: "Operating System & System Programming",
      credit: 3,
      status: "Running",
    },
    {
      semester: "Current Semester",
      code: "SE 233",
      name: "Operating System & System Programming Lab",
      credit: 1,
      status: "Running",
    },
    {
      semester: "Current Semester",
      code: "SE 231",
      name: "System Analysis & Design Capstone Project",
      credit: 3,
      status: "Running",
    },
    {
      semester: "Current Semester",
      code: "SE 235",
      name: "Desktop & Web Programming",
      credit: 3,
      status: "Running",
    },
    {
      semester: "Current Semester",
      code: "SE 236",
      name: "Desktop & Web Programming Lab",
      credit: 1,
      status: "Running",
    },
    {
      semester: "Semester 5",
      code: "GE 235",
      name: "Principles of Accounting, Business & Economics",
      credit: 3,
      status: "Completed",
    },
    {
      semester: "Semester 5",
      code: "SE 214",
      name: "Algorithms Design & Analysis",
      credit: 3,
      status: "Completed",
    },
    {
      semester: "Semester 5",
      code: "SE 215",
      name: "Algorithms Design & Analysis Lab",
      credit: 1,
      status: "Completed",
    },
    {
      semester: "Semester 5",
      code: "SE 216",
      name: "Object Oriented Programming",
      credit: 3,
      status: "Completed",
    },
    {
      semester: "Semester 5",
      code: "SE 217",
      name: "Object Oriented Programming Lab",
      credit: 1,
      status: "Completed",
    },
    {
      semester: "Semester 5",
      code: "SE 411",
      name: "Software Project Management & Documentation",
      credit: 3,
      status: "Completed",
    },
    {
      semester: "Semester 4",
      code: "SE 133",
      name: "Software Development Capstone Project",
      credit: 3,
      status: "Completed",
    },
    {
      semester: "Semester 4",
      code: "SE 223",
      name: "Database Systems",
      credit: 3,
      status: "Completed",
    },
    {
      semester: "Semester 4",
      code: "SE 224",
      name: "Database Systems Lab",
      credit: 1,
      status: "Completed",
    },
    {
      semester: "Semester 4",
      code: "SE 222",
      name: "Computer Architecture",
      credit: 3,
      status: "Completed",
    },
    {
      semester: "Semester 4",
      code: "GE 115 / AOL 101",
      name: "Art of Living",
      credit: 3,
      status: "Completed",
    },
    {
      semester: "Semester 3",
      code: "SE 213",
      name: "Digital Electronics & Logic Design",
      credit: 3,
      status: "Completed",
    },
    {
      semester: "Semester 3",
      code: "SE 123",
      name: "Discrete Mathematics",
      credit: 3,
      status: "Completed",
    },
    {
      semester: "Semester 3",
      code: "MAT 134 / MAT 102",
      name: "Math-II: Linear Algebra & Fourier Analysis / Mathematics II",
      credit: 3,
      status: "Completed",
    },
    {
      semester: "Semester 3",
      code: "SE 131",
      name: "Data Structure",
      credit: 3,
      status: "Completed",
    },
    {
      semester: "Semester 3",
      code: "SE 132",
      name: "Data Structure Lab",
      credit: 1,
      status: "Completed",
    },
    {
      semester: "Semester 2",
      code: "MAT 124 / MAT 101",
      name: "Math-I: Calculus & Geometry / Mathematics I",
      credit: 3,
      status: "Completed",
    },
    {
      semester: "Semester 2",
      code: "SE 121",
      name: "Structured Programming",
      credit: 3,
      status: "Completed",
    },
    {
      semester: "Semester 2",
      code: "SE 122",
      name: "Structured Programming Lab",
      credit: 1,
      status: "Completed",
    },
    {
      semester: "Semester 2",
      code: "PHY 125 / PHY 101",
      name: "Physics: Mechanics, Electromagnetism & Waves / Physics I",
      credit: 3,
      status: "Completed",
    },
    {
      semester: "Semester 2",
      code: "SE 212",
      name: "Software Requirement Specifications & Analysis",
      credit: 3,
      status: "Completed",
    },
    {
      semester: "Semester 1",
      code: "SE 111",
      name: "Computer Fundamentals",
      credit: 3,
      status: "Completed",
    },
    {
      semester: "Semester 1",
      code: "SE 112",
      name: "Computer Fundamentals Lab",
      credit: 1,
      status: "Completed",
    },
    {
      semester: "Semester 1",
      code: "SE 113",
      name: "Introduction to Software Engineering",
      credit: 3,
      status: "Completed",
    },
    {
      semester: "Semester 1",
      code: "ENG 114 / ENG 101",
      name: "English Reading, Writing Skills & Public Speaking / English I",
      credit: 3,
      status: "Completed",
    },
    {
      semester: "Semester 1",
      code: "GE 314 / BNS 101",
      name: "Bangladesh Studies",
      credit: 3,
      status: "Completed",
    },
  ],
  clubsAndLeadership: [
    {
      role: "General Member",
      organization: "DIU Voluntary Service Club",
      location: "Daffodil International University",
      duration: "Present",
      status: "Active Now",
      highlights: [
        "Actively participating in university volunteer drives, campus events, and social welfare initiatives.",
        "Collaborating with student members to support community outreach programs.",
      ],
    },
    {
      role: "General Member",
      organization: "Rotaract Club of Daffodil International University",
      location: "Daffodil International University",
      duration: "Present",
      status: "Active Now",
      highlights: [
        "Engaging in youth leadership development, professional networking, and service-above-self projects.",
        "Contributing to campus-level social awareness and community building campaigns.",
      ],
    },
    {
      role: "President",
      organization: "Bangladesh Red Crescent Society, Mymensingh Zilla Unit",
      location: "Mymensingh",
      duration: "2019 – 2021",
      status: "Past Leadership",
      highlights: [
        "Led and managed student volunteer teams in organizing local youth activities and social welfare programs.",
        "Coordinated health awareness campaigns, first aid services, and school-level emergency response preparations.",
        "Managed day-to-day operations, assigned tasks to volunteers, and maintained coordination with organization supervisors.",
      ],
    },
  ],
  skills: {
    softwareAndIT: [
      {
        name: "Software Engineering",
        icon: "💻",
        shape: "morph-blob",
      },
      {
        name: "C Programming",
        icon: "⚙️",
        shape: "morph-hex",
      },
      {
        name: "Object-Oriented Java",
        icon: "☕",
        shape: "morph-leaf",
      },
      {
        name: "Data Structures & Algorithms",
        icon: "🧩",
        shape: "morph-diamond",
      },
      {
        name: "Database Systems",
        icon: "🗄️",
        shape: "morph-wave",
      },
      {
        name: "HTML5, CSS3 & JavaScript",
        icon: "🌐",
        shape: "morph-blob",
      },
      {
        name: "Operating Systems",
        icon: "🖥️",
        shape: "morph-hex",
      },
      {
        name: "Microsoft Office Suite",
        icon: "📊",
        shape: "morph-leaf",
      },
      {
        name: "Canva Visual Design",
        icon: "🎨",
        shape: "morph-diamond",
      },
      {
        name: "Zoom Coordination",
        icon: "📹",
        shape: "morph-wave",
      },
      {
        name: "Data Entry & Analytics",
        icon: "⌨️",
        shape: "morph-blob",
      },
    ],
    capabilitiesAndHobbies: [
      {
        name: "Team Leadership",
        icon: "👑",
        shape: "morph-leaf",
      },
      {
        name: "Volunteer Training",
        icon: "🤝",
        shape: "morph-blob",
      },
      {
        name: "Effective Communication",
        icon: "🎙️",
        shape: "morph-hex",
      },
      {
        name: "Time Management",
        icon: "⏱️",
        shape: "morph-diamond",
      },
      {
        name: "Project Coordination",
        icon: "📌",
        shape: "morph-wave",
      },
      {
        name: "Photography",
        icon: "📸",
        shape: "morph-blob",
      },
      {
        name: "Traveling",
        icon: "✈️",
        shape: "morph-leaf",
      },
      {
        name: "Bicycling",
        icon: "🚴",
        shape: "morph-hex",
      },
      {
        name: "Sports",
        icon: "⚽",
        shape: "morph-diamond",
      },
      {
        name: "Teaching",
        icon: "👨‍🏫",
        shape: "morph-wave",
      },
    ],
  },
  photography: [
    {
      id: 1,
      title: "Serene Lake & Drifting Clouds",
      category: "Nature & Water",
      image: "assets/photography/photo-1.jpg",
      caption:
        "Clear blue skies and fluffy white clouds reflecting over calm lake waters.",
    },
    {
      id: 2,
      title: "Riverside Green Walkway",
      category: "Landscape",
      image: "assets/photography/photo-2.jpg",
      caption: "Lush green trees lining a peaceful riverside walkway under soft clouds.",
    },
    {
      id: 3,
      title: "Horizon Reflections",
      category: "Nature & Water",
      image: "assets/photography/photo-3.jpg",
      caption: "Distant green hills meeting crystal water ripples and cloud reflections.",
    },
    {
      id: 4,
      title: "Sixty Dome Mosque Heritage",
      category: "Architecture",
      image: "assets/photography/photo-4.jpg",
      caption: "Historic terracotta brickwork and arched domes framed by greenery.",
    },
    {
      id: 5,
      title: "Urban Sunset Glow",
      category: "Sunset & Sky",
      image: "assets/photography/photo-5.jpg",
      caption: "Fiery orange sunset breaking through evening clouds above a busy street.",
    },
    {
      id: 6,
      title: "Blooming Roses",
      category: "Floral",
      image: "assets/photography/photo-6.jpg",
      caption: "Vibrant pink, blush, and yellow roses captured in natural light.",
    },
    {
      id: 7,
      title: "Golden Hour Puddle Reflections",
      category: "Sunset & Sky",
      image: "assets/photography/photo-7.jpg",
      caption:
        "Dramatic amber twilight sky mirrored in rainwater puddles across an open field.",
    },
    {
      id: 8,
      title: "Indigo Twilight Palm",
      category: "Sunset & Sky",
      image: "assets/photography/photo-8.jpg",
      caption:
        "Tall palm tree silhouette standing against a deep purple-blue evening sky.",
    },
  ],
  certifications: [
      {
          "id": 1,
          "title": "Introduction to Linux (LFS101)",
          "issuer": "The Linux Foundation",
          "category": "Technical",
          "date": "November 13, 2026",
          "badgeType": "Completion",
          "credentialId": "LF-c2ztryrsed",
          "image": "assets/certificates/cert-linux-lfs101.png",
          "description": "Completed The Linux Foundation's LFS101 course covering Linux command-line fundamentals and open-source workflows."
      },
      {
          "id": 2,
          "title": "Cyber Security Career Roadmap Workshop",
          "issuer": "Cyber Security Centre (CSC), DIU",
          "category": "Technical",
          "date": "October 13, 2026",
          "badgeType": "Participation",
          "credentialId": "DIU-CSC-2026",
          "image": "assets/certificates/cert-csc-workshop.png",
          "description": "Actively participated in the Cyber Security Career Roadmap Workshop organized by CSC at Daffodil International University."
      },
      {
          "id": 3,
          "title": "Volunteer — Day Long Seminar on Career Planning Roadmap",
          "issuer": "Dept. of SWE, Daffodil International University",
          "category": "Leadership & Volunteering",
          "date": "April 16, 2026",
          "badgeType": "Appreciation",
          "credentialId": "DIU-SWE-VOL-2026",
          "image": "assets/certificates/cert-seminar-volunteer.png",
          "description": "Recognized with a Certificate of Appreciation for valuable support and dedication as an event volunteer at DIU."
      },
      {
          "id": 4,
          "title": "Day Long Seminar on Career Planning Roadmap",
          "issuer": "Dept. of SWE, Daffodil International University",
          "category": "Academic & Seminar",
          "date": "April 16, 2026",
          "badgeType": "Achievement",
          "credentialId": "DIU-SWE-ACH-2026",
          "image": "assets/certificates/cert-seminar-participant.png",
          "description": "Awarded a Certificate of Achievement for active participation in the Day Long Seminar on Career Planning Roadmap."
      },
      {
          "id": 5,
          "title": "Free SQL Certification Course",
          "issuer": "Intellipaat Academy",
          "category": "Technical",
          "date": "March 25, 2026",
          "badgeType": "Completion",
          "credentialId": "31679-619-336430",
          "image": "assets/certificates/cert-intellipaat-sql.jpg",
          "description": "Successfully completed the SQL Certification Course from Intellipaat Academy covering database querying and relational data fundamentals."
      },
      {
          "id": 6,
          "title": "Marathon 2025",
          "issuer": "DIU Voluntary Service Club",
          "category": "Sports & Volunteering",
          "date": "2025",
          "badgeType": "Participation",
          "credentialId": "DIU-MARATHON-2025",
          "image": "assets/certificates/cert-marathon-2025.jpeg",
          "description": "Completed the Marathon Run organized by DIU Voluntary Service Club as part of Tarunner Mohotsob 2025."
      }
  ],
};

let portfolioData = FALLBACK_DATA;
let activeCourseFilter = "all";
let courseSearchQuery = "";

document.addEventListener("DOMContentLoaded", async () => {
  // Restore saved theme from localStorage if available
  const savedTheme = localStorage.getItem("mehedi_portfolio_theme") || "midnight";
  applyTheme(savedTheme);

  // Attempt to load data.json dynamically (works on GitHub Pages & Live Server)
  try {
    const response = await fetch("data.json");
    if (response.ok) {
      portfolioData = await response.json();
    }
  } catch (err) {
    console.info("Loaded portfolio data from embedded JSON store.");
  }

  renderPortfolio(portfolioData);
  setupInteractions();
  setupAIChatbot();
});

function applyTheme(themeName) {
  document.documentElement.setAttribute("data-theme", themeName);
  localStorage.setItem("mehedi_portfolio_theme", themeName);
  document.querySelectorAll(".theme-dot").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-theme-val") === themeName);
  });
}

function renderPortfolio(data) {
  // 1. Profile & Bio
  document.getElementById("heroName").textContent = data.profile.name;
  document.getElementById("heroRole").textContent = data.profile.role;
  document.getElementById("heroBio").textContent = data.profile.bio;
  document.getElementById("aboutBioText").textContent = data.profile.bio;

  // 2. Iconic Shape-Morphing Skills & Hobbies
  const itGroup = document.getElementById("itSkillsGroup");
  itGroup.innerHTML = data.skills.softwareAndIT
    .map(
      (item) => `
      <div class="iconic-badge ${item.shape}">
        <span class="badge-icon-box">${item.icon}</span>
        <span>${item.name}</span>
      </div>
    `,
    )
    .join("");

  const capGroup = document.getElementById("capabilitiesGroup");
  capGroup.innerHTML = data.skills.capabilitiesAndHobbies
    .map(
      (item) => `
      <div class="iconic-badge ${item.shape}">
        <span class="badge-icon-box">${item.icon}</span>
        <span>${item.name}</span>
      </div>
    `,
    )
    .join("");

  // 3. Software Projects Showcase
  const projectsGrid = document.getElementById("projectsGrid");
  projectsGrid.innerHTML = data.projects
    .map((proj) => {
      const isWorking = proj.status.toLowerCase().includes("working");
      return `
        <article class="project-card">
          <div>
            <div class="project-top">
              <div class="project-icon">${proj.icon}</div>
              <span class="project-status ${isWorking ? "status-working" : "status-done"}">
                ${isWorking ? "⏳ Working on it" : "✅ Completed"}
              </span>
            </div>
            <span class="project-tech">${proj.tech}</span>
            <h3 class="project-title">${proj.title}</h3>
            <p class="project-desc">${proj.description}</p>
          </div>
          <div class="project-tags">
            ${proj.highlights.map((tag) => `<span class="project-tag">${tag}</span>`).join("")}
          </div>
        </article>
      `;
    })
    .join("");

  // 4. Education Cards with Campus Background Picture & Official Website Links
  const eduGrid = document.getElementById("educationGrid");
  eduGrid.innerHTML = data.education
    .map(
      (edu) => `
      <article class="edu-card" style="background-image: url('${edu.bgImage}');">
        <div class="edu-content">
          <span class="edu-badge">${edu.badge}</span>
          <h3 class="edu-degree">${edu.degree}</h3>
          <p class="edu-inst">${edu.institution}</p>
          <div class="edu-meta">
            <div><strong>Group/Major:</strong><br/>${edu.group}</div>
            <div><strong>Result:</strong><br/>${edu.result}</div>
            <div><strong>Timeline:</strong><br/>${edu.duration}</div>
            <div><strong>Campus/Board:</strong><br/>${edu.board}</div>
          </div>
          <a href="${edu.website}" target="_blank" rel="noopener noreferrer" class="edu-link-btn">
            <span>Visit Official Website</span>
            <span>↗</span>
          </a>
        </div>
      </article>
    `,
    )
    .join("");

  // 5. Running Courses Spotlight Ribbon (6 Running Courses) & Non-Boxy Course Stream
  renderRunningRibbon(data.courses);
  renderCoursesStream(data.courses);

  // 6. Clubs & Leadership
  const clubsGrid = document.getElementById("clubsGrid");
  clubsGrid.innerHTML = data.clubsAndLeadership
    .map((club) => {
      const isCurrent = club.duration.toLowerCase().includes("present");
      return `
        <article class="club-card">
          <div class="club-header">
            <div>
              <h3 class="club-role">${club.role}</h3>
              <p class="club-org">${club.organization}</p>
            </div>
            <span class="club-badge ${isCurrent ? "badge-active" : "badge-past"}">
              ${isCurrent ? "🟢 Present" : club.duration}
            </span>
          </div>
          <p class="club-duration">📍 ${club.location} • 🗓️ ${club.duration}</p>
          <ul class="club-list">
            ${club.highlights.map((h) => `<li>${h}</li>`).join("")}
          </ul>
        </article>
      `;
    })
    .join("");

  // 7. Certificates & Workshops
  renderCertificates(data.certifications || [], "all");

  // 8. Photography Gallery
  renderPhotography(data.photography, "all");
}

function renderRunningRibbon(courses) {
  const runningList = courses.filter((c) => c.status === "Running");
  const ribbon = document.getElementById("runningCoursesRibbon");
  ribbon.innerHTML = runningList
    .map(
      (c) => `
      <div class="running-pill-card">
        <span class="running-code-orb">${c.code}</span>
        <div class="running-info">
          <h4>${c.name}</h4>
          <span class="running-meta">🟢 Running Now • ${c.credit} Credit${c.credit > 1 ? "s" : ""}</span>
        </div>
      </div>
    `,
    )
    .join("");
}

function renderCoursesStream(courses) {
  const stream = document.getElementById("coursesStream");
  const filtered = courses.filter((c) => {
    const matchesStatus = activeCourseFilter === "all" || c.status === activeCourseFilter;
    const q = courseSearchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.code.toLowerCase().includes(q) ||
      c.semester.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  if (filtered.length === 0) {
    stream.innerHTML = `<p style="text-align:center; padding: 1.5rem; color: var(--text-secondary);">No matching courses found.</p>`;
    return;
  }

  stream.innerHTML = filtered
    .map((course) => {
      const isRunning = course.status === "Running";
      return `
        <div class="course-row-item ${isRunning ? "is-running" : ""}">
          <div class="course-row-left">
            <span class="course-code-tag">${course.code}</span>
            <span class="course-title-text">${course.name}</span>
          </div>
          <div class="course-row-right">
            <span class="course-sem-label">${course.semester}</span>
            <span class="course-credit-pill">${course.credit} Cr</span>
            <span class="course-status-pill ${isRunning ? "pill-running" : "pill-completed"}">
              ${isRunning ? "🟢 Running" : "✅ Completed"}
            </span>
          </div>
        </div>
      `;
    })
    .join("");
}

function renderPhotography(photos, category) {
  const photoGrid = document.getElementById("photoGrid");
  const list =
    category === "all" ? photos : photos.filter((p) => p.category === category);

  photoGrid.innerHTML = list
    .map(
      (photo) => `
      <div class="photo-card" data-id="${photo.id}">
        <img src="${photo.image}" alt="${photo.title}" loading="lazy" />
        <div class="photo-overlay">
          <span class="photo-cat">${photo.category}</span>
          <h4 class="photo-title">${photo.title}</h4>
          <p class="photo-desc">${photo.caption}</p>
        </div>
      </div>
    `,
    )
    .join("");

  document.querySelectorAll(".photo-card").forEach((card) => {
    card.addEventListener("click", () => {
      const id = Number(card.getAttribute("data-id"));
      const item = portfolioData.photography.find((p) => p.id === id);
      if (item) openLightbox(item);
    });
  });
}

function openLightbox(item) {
  const lb = document.getElementById("lightbox");
  document.getElementById("lightboxImg").src = item.image;
  document.getElementById("lightboxImg").alt = item.title;
  document.getElementById("lightboxCat").textContent = item.category;
  document.getElementById("lightboxTitle").textContent = item.title;
  document.getElementById("lightboxDesc").textContent = item.caption;
  lb.classList.add("open");
  lb.setAttribute("aria-hidden", "false");
}

function setupInteractions() {
  // 5-Theme Switcher Buttons
  document.querySelectorAll(".theme-dot").forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.getAttribute("data-theme-val");
      applyTheme(selected);
    });
  });

  // Mobile Menu
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  mobileBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });

  // Course Filters & Search
  document.querySelectorAll("#courseFilterTabs .filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll("#courseFilterTabs .filter-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCourseFilter = btn.getAttribute("data-filter");
      renderCoursesStream(portfolioData.courses);
    });
  });

  const searchInput = document.getElementById("courseSearchInput");
  searchInput.addEventListener("input", (e) => {
    courseSearchQuery = e.target.value;
    renderCoursesStream(portfolioData.courses);
  });

  // Certificate Category Filters
  document.querySelectorAll("#certFilterTabs .filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll("#certFilterTabs .filter-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const cat = btn.getAttribute("data-cert-cat");
      renderCertificates(portfolioData.certifications || [], cat);
    });
  });

  // Photography Category Filters
  document.querySelectorAll("#photoFilterTabs .filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll("#photoFilterTabs .filter-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const cat = btn.getAttribute("data-category");
      renderPhotography(portfolioData.photography, cat);
    });
  });

  // Lightbox Close
  const lb = document.getElementById("lightbox");
  document.getElementById("lightboxClose").addEventListener("click", () => {
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
  });
  lb.addEventListener("click", (e) => {
    if (e.target === lb) {
      lb.classList.remove("open");
      lb.setAttribute("aria-hidden", "true");
    }
  });
}

/* ==========================================================================
   AI Chatbot Assistant — Answers Any Question About Md. Mehedi Hasan
   ========================================================================== */
function setupAIChatbot() {
  const aiToggleBtn = document.getElementById("aiToggleBtn");
  const openAiChatHero = document.getElementById("openAiChatHero");
  const aiCloseBtn = document.getElementById("aiCloseBtn");
  const aiChatWindow = document.getElementById("aiChatWindow");
  const aiChatForm = document.getElementById("aiChatForm");
  const aiInput = document.getElementById("aiInput");
  const aiMessages = document.getElementById("aiMessages");

  const openChat = () => {
    aiChatWindow.classList.add("open");
    aiChatWindow.setAttribute("aria-hidden", "false");
    aiInput.focus();
  };

  const closeChat = () => {
    aiChatWindow.classList.remove("open");
    aiChatWindow.setAttribute("aria-hidden", "true");
  };

  aiToggleBtn.addEventListener("click", () => {
    aiChatWindow.classList.contains("open") ? closeChat() : openChat();
  });
  openAiChatHero.addEventListener("click", openChat);
  aiCloseBtn.addEventListener("click", closeChat);

  document.querySelectorAll(".prompt-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const question = chip.getAttribute("data-q");
      handleUserQuestion(question);
    });
  });

  aiChatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = aiInput.value.trim();
    if (!text) return;
    aiInput.value = "";
    handleUserQuestion(text);
  });

  function appendMessage(htmlContent, sender = "bot") {
    const div = document.createElement("div");
    div.className = `chat-msg ${sender === "bot" ? "bot-msg" : "user-msg"}`;
    div.innerHTML = htmlContent;
    aiMessages.appendChild(div);
    aiMessages.scrollTop = aiMessages.scrollHeight;
  }

  function handleUserQuestion(question) {
    appendMessage(question, "user");
    setTimeout(() => {
      const reply = generateAIResponse(question, portfolioData);
      appendMessage(reply, "bot");
    }, 260);
  }
}

function generateAIResponse(query, data) {
  const q = query.toLowerCase();

  // Projects check
  if (
    q.includes("project") ||
    q.includes("gramsheba") ||
    q.includes("library") ||
    q.includes("shopping") ||
    q.includes("medical")
  ) {
    return `Mehedi has worked on <strong>4 software projects</strong>:<br/>
    1. <strong>Medical Store Management (With C Program)</strong> — <em>Completed</em>: Fast pharmacy stock, expiry, and billing system.<br/>
    2. <strong>Smart Library Management System (With Java)</strong> — <em>Completed</em>: OOP book cataloging and borrowing tracker.<br/>
    3. <strong>Smart Online Shopping System (With Java)</strong> — <em>Completed</em>: Digital product browsing, cart, and checkout system.<br/>
    4. <strong>GramSheba: Union Parishad Digital Service Portal</strong> — <em>Working on it</em>: Online local government certificate & service portal.`;
  }

  // Running / Current Courses (All 6)
  if (
    q.includes("running") ||
    q.includes("current course") ||
    q.includes("statistics") ||
    q.includes("operating system") ||
    q.includes("se 232") ||
    q.includes("se 231") ||
    q.includes("se 235") ||
    q.includes("desktop")
  ) {
    return `Mehedi is currently taking <strong>6 running courses</strong> (14 Credits total):<br/>
    • <strong>STA 135 / STA 101:</strong> Probability & Statistics in Software Engineering / Statistics I (3 Cr)<br/>
    • <strong>SE 232:</strong> Operating System & System Programming (3 Cr)<br/>
    • <strong>SE 233:</strong> Operating System & System Programming Lab (1 Cr)<br/>
    • <strong>SE 231:</strong> System Analysis & Design Capstone Project (3 Cr)<br/>
    • <strong>SE 235:</strong> Desktop & Web Programming (3 Cr)<br/>
    • <strong>SE 236:</strong> Desktop & Web Programming Lab (1 Cr)`;
  }

  // Accounting course check
  if (q.includes("accounting") || q.includes("ge 235") || q.includes("ge235")) {
    return `Yes! <strong>GE 235: Principles of Accounting, Business & Economics</strong> (3 Credits) is <strong>Completed</strong>.`;
  }

  // Completed courses / total courses
  if (
    q.includes("course") ||
    q.includes("subject") ||
    q.includes("semester") ||
    q.includes("syllabus")
  ) {
    return `Mehedi has <strong>32 total courses</strong> in his tracker: <strong>6 Running Courses</strong> this semester (Statistics I, Operating Systems + Lab, System Analysis & Design Capstone Project, Desktop & Web Programming + Lab) and <strong>26 Completed Courses</strong> (including Data Structures, OOP, Algorithms, Database Systems, Software Project Management, and Accounting).`;
  }

  // Clubs & Leadership
  if (
    q.includes("club") ||
    q.includes("voluntary") ||
    q.includes("rotaract") ||
    q.includes("red crescent") ||
    q.includes("president") ||
    q.includes("leader")
  ) {
    return `At <strong>present</strong>, Mehedi is an active <strong>General Member</strong> of two DIU clubs:<br/>1. <strong>DIU Voluntary Service Club</strong><br/>2. <strong>Rotaract Club of Daffodil International University</strong><br/><br/>Previously (2019–2021), he served as <strong>President</strong> of the <strong>Bangladesh Red Crescent Society, Mymensingh Zilla Unit</strong>.`;
  }

  // Education / School / College / University
  if (
    q.includes("education") ||
    q.includes("school") ||
    q.includes("college") ||
    q.includes("university") ||
    q.includes("diu") ||
    q.includes("ananda") ||
    q.includes("zilla") ||
    q.includes("cgpa") ||
    q.includes("gpa") ||
    q.includes("study")
  ) {
    return `Here is Mehedi's educational background:<br/>• <strong>University:</strong> B.Sc. in Software Engineering at <a href="https://daffodilvarsity.edu.bd/" target="_blank" style="color:var(--accent-primary)">Daffodil International University</a> (CGPA 3.95 in previous semester)<br/>• <strong>College (H.S.C.):</strong> Science at <a href="https://www.anandamohangovtcollege.edu.bd/" target="_blank" style="color:var(--accent-primary)">Govt. Ananda Mohan College</a> (GPA 5.00, 2021–2023)<br/>• <strong>School (S.S.C.):</strong> Science at <a href="http://www.mzs.edu.bd/" target="_blank" style="color:var(--accent-primary)">Mymensingh Zilla School</a> (GPA 5.00, 2019–2021)`;
  }

  document.addEventListener("contextmenu", function (e) {
    e.preventDefault();
  });

  document.addEventListener("keydown", function (e) {
    if (
      e.ctrlKey &&
      (e.keyCode === 67 || e.keyCode === 85 || e.keyCode === 73 || e.keyCode === 83)
    ) {
      e.preventDefault();
      alert("This action is restricted!");
    }
    if (e.keyCode === 123) {
      e.preventDefault();
      return false;
    }
  });

  // Hobby & Photography
  if (
    q.includes("photo") ||
    q.includes("hobby") ||
    q.includes("hobbies") ||
    q.includes("interest") ||
    q.includes("capture") ||
    q.includes("travel")
  ) {
    return `Mehedi's hobbies include <strong>photography, traveling, bicycling, sports, and teaching</strong>. You can explore 8 of his captured photographs in the <strong>Photography</strong> section!`;
  }

  // Skills & Capabilities
  if (
    q.includes("skill") ||
    q.includes("tech") ||
    q.includes("programming") ||
    q.includes("capability") ||
    q.includes("language")
  ) {
    return `Mehedi is skilled in <strong>C Programming, Java (OOP), Data Structures & Algorithms, Database Systems, Operating Systems, HTML/CSS/JS, Microsoft Office, and Canva</strong>. His leadership strengths include <strong>Team Leadership, Volunteer Training, Communication, and Time Management</strong>.`;
  }

  // Contact / Social / LinkedIn / Facebook / Email / CV
  if (
    q.includes("contact") ||
    q.includes("email") ||
    q.includes("linkedin") ||
    q.includes("facebook") ||
    q.includes("cv") ||
    q.includes("resume") ||
    q.includes("hire") ||
    q.includes("reach")
  ) {
    return `You can connect with Mehedi anytime:<br/>• <strong>Email:</strong> 251-35-322@diu.edu.bd<br/>• <strong>LinkedIn:</strong> <a href="${data.profile.socials.linkedin}" target="_blank" style="color:var(--accent-primary)">View LinkedIn Profile</a><br/>• <strong>Facebook:</strong> <a href="${data.profile.socials.facebook}" target="_blank" style="color:var(--accent-primary)">View Facebook Profile</a><br/>• <strong>CV:</strong> Click any <a href="${data.profile.cvUrl}" download style="color:var(--accent-secondary)">Download CV</a> button on the page!`;
  }

  // Default / Who is Mehedi
  return `${data.profile.bio} <br/><br/>Ask me about his <strong>4 projects</strong>, <strong>6 running courses</strong>, <strong>education links</strong>, <strong>present DIU clubs</strong>, or <strong>photography</strong>!`;
}
function renderCertificates(certs, category) {
  const certGrid = document.getElementById("certGrid");
  if (!certGrid) return;
  const list =
    category === "all" ? certs : certs.filter((c) => c.category === category);

  if (list.length === 0) {
    certGrid.innerHTML = `<p style="text-align:center; padding: 1.5rem; color: var(--text-secondary);">No certificates found in this category.</p>`;
    return;
  }

  certGrid.innerHTML = list
    .map(
      (cert) => `
    <article class="cert-card" data-cert-id="${cert.id}">
      <div class="cert-thumb">
        <span class="cert-badge">${cert.badgeType}</span>
        <img src="${cert.image}" alt="${cert.title}" loading="lazy" />
      </div>
      <div class="cert-body">
        <span class="cert-meta">${cert.issuer} • ${cert.date}</span>
        <h3 class="cert-title">${cert.title}</h3>
        <p class="cert-desc">${cert.description}</p>
        <span class="cert-id">ID: ${cert.credentialId}</span>
      </div>
    </article>
  `,
    )
    .join("");

  certGrid.querySelectorAll(".cert-card").forEach((card) => {
    card.addEventListener("click", () => {
      const id = Number(card.getAttribute("data-cert-id"));
      const item = (portfolioData.certifications || []).find((c) => c.id === id);
      if (item && typeof openLightbox === "function") {
        openLightbox({
          image: item.image,
          title: item.title,
          category: `${item.issuer} • ${item.date}`,
          caption: `${item.description} (Credential ID: ${item.credentialId})`,
        });
      }
    });
  });
}
