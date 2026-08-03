const profile = {
  name: "Zhanpeng Zhang",
  role: "M.S. Student",
  school: "Beihang University",
  location: "Beijing, China",
  advisor: "Prof. Chuang Shi",
  email: "zhanpeng_zhang@buaa.edu.cn",
  cv: "assets/Zhanpeng_Zhang-CV.pdf",
  image: "assets/Fig.png"
};

const newsItems = [
  { text: "05/2026. Served as Session Co-Chair at the 20th IEEE International Conference on Control and Automation (ICCA 2026)." },
  { text: "04/2026. Received the Outstanding Youth Medal at Beihang University." },
  { text: "04/2026. Our paper was accepted by IEEE Transactions on Instrumentation and Measurement." },
  { text: "04/2026. Our paper was accepted by IEEE Sensors Journal." },
  { text: "12/2025. Received the Shen Yuan Medal at Beihang University." },
  { text: "10/2025. Received the National Scholarship." },
  { text: "06/2025. Our paper was accepted by IEEE Transactions on Instrumentation and Measurement." }
];

const experienceItems = [
  {
    date: "Jul. 2026 - Present",
    role: "Robotics Multimodal Perception and VLA Engineer Intern",
    organization: "Beijing Institute for General Artificial Intelligence (BIGAI)",
    detail: "Working on LiDAR-camera-IMU real-time localization for GPU-cabinet inspection robot dogs, and stereo-vision hand-object capture/reconstruction pipelines for dexterous-hand and humanoid-robot training data."
  },
  {
    date: "Dec. 2025 - Jun. 2026",
    role: "Research Intern",
    organization: "Samsung Research, Advanced Technology Lab"
  },
  {
    date: "Sep. 2024 - Jun. 2027",
    role: "Master's Student",
    organization: "Beihang University"
  },
  {
    date: "Dec. 2023 - Mar. 2024",
    role: "Research Intern",
    organization: "Baidu Maps"
  },
  {
    date: "Sep. 2020 - Jun. 2024",
    role: "Undergraduate Student",
    organization: "Beihang University"
  }
];

const organizations = [
  {
    name: "BIGAI",
    note: "General Physical AI R&D Department",
    image: "assets/BIGAI.png",
    alt: "BIGAI logo"
  },
  {
    name: "Samsung Research",
    note: "Advanced Technology Lab",
    image: "assets/Samsung.png",
    alt: "Samsung Research logo"
  },
  {
    name: "Beihang University",
    note: "Master's and Undergraduate Studies",
    image: "assets/Beihang.jpg",
    alt: "Beihang University logo"
  },
  {
    name: "Baidu Maps",
    note: "Research Internship",
    image: "assets/Baidu.jpg",
    alt: "Baidu Maps logo"
  }
];

const publications = [
  {
    status: "published",
    title: "Self-Attention-Enhanced PSW-LSTM for 3-D Indoor Pedestrian Positioning With Integrated Wi-Fi, Magnetometer, and Barometer Sensors",
    authorsHtml: "<strong>Zhanpeng Zhang</strong>, Jiale Wang, Ming Xia, Chuang Shi, Weisong Wen, and Deyou Zhang",
    venue: "IEEE Transactions on Instrumentation and Measurement, 2025",
    image: "assets/Pub-TIM.png",
    manuscriptUrl: "https://ieeexplore.ieee.org/search/searchresult.jsp?newsearch=true&queryText=10.1109%2FTIM.2025.3568977"
  },
  {
    status: "published",
    title: "Efficient Positioning for Unmanned Systems: A Mamba-based CSI Fingerprinting Framework",
    authorsHtml: "<strong>Zhanpeng Zhang</strong>, Yirui Guo, Lanzhi Duan, Xin Xie, Jiaojiao Yao, Changhai Wang, Daofei Li, and Ming Xia",
    venue: "20th IEEE International Conference on Control and Automation (ICCA), 2026",
    image: "assets/Pub-ICCA.png",
    manuscriptUrl: null
  },
  {
    status: "published",
    title: "LSTM-Attention with Multi-Sensor Fusion for High-Accuracy 3D Indoor Localization on Smartphones",
    authorsHtml: "<strong>Zhanpeng Zhang</strong>, Jiale Wang, Ming Xia, Deyou Zhang, Shengmao Que, and Chuang Shi",
    venue: "IEEE 23rd International Conference on Industrial Informatics (INDIN), 2025",
    image: "assets/Pub-INDIN.png",
    manuscriptUrl: "https://ieeexplore.ieee.org/document/11279464/"
  },
  {
    status: "published",
    title: "3D Indoor Localization via Universal Signal Fingerprinting Powered by LSTM",
    authorsHtml: "<strong>Zhanpeng Zhang</strong>, Ming Xia, Jiale Wang, Weisong Wen, Chuang Shi, Yunfeng Shan, and Xinqi Tian",
    venue: "14th International Conference on Indoor Positioning and Indoor Navigation (IPIN), 2024",
    image: "assets/Pub-IPIN.png",
    manuscriptUrl: "https://ieeexplore.ieee.org/document/10786173/"
  },
  {
    status: "published",
    title: "A Quality-Driven Geomagnetic Measurement Framework for Indoor Positioning: Fingerprint Distinguishability Analysis and Robust Trajectory Matching",
    authorsHtml: "Jiale Wang, Zhanyan Ren, <strong>Zhanpeng Zhang</strong>, Ming Xia, and Chuang Shi",
    venue: "IEEE Transactions on Instrumentation and Measurement, 2026",
    image: "assets/Pub-TIM2.png",
    manuscriptUrl: "https://ieeexplore.ieee.org/search/searchresult.jsp?newsearch=true&queryText=10.1109%2FTIM.2026.3687298"
  },
  {
    status: "published",
    title: "High-Precision CSI-Based Continuous Indoor Localization With ConvNeXt Deep Representation and Main-Auxiliary Dual-Stream Fusion",
    authorsHtml: "Jiale Wang, Lanzhi Duan, <strong>Zhanpeng Zhang</strong>, Ming Xia, and Chuang Shi",
    venue: "IEEE Sensors Journal, 2026",
    image: "assets/Pub-SensorsJ.png",
    manuscriptUrl: "https://ieeexplore.ieee.org/search/searchresult.jsp?newsearch=true&queryText=10.1109%2FJSEN.2026.3681701"
  },
  {
    status: "published",
    title: "Cross-Subject Recognition of Passenger Perceived Stress in Autonomous Driving Using LSTM-Multi-Head Self-Attention Networks",
    authorsHtml: "Yirui Guo, <strong>Zhanpeng Zhang</strong>, Yuanyuan Liu, and Zhanyan Ren",
    venue: "20th IEEE International Conference on Control and Automation (ICCA), 2026",
    image: "assets/Pub-ICCA2.png",
    manuscriptUrl: null
  },
  {
    status: "under-review",
    title: "WiLiLoc: WiFi-Guided LiDAR Localization with Degeneracy-Resilient Retrieval and Compact Candidate Selection",
    authorsHtml: "<strong>Zhanpeng Zhang</strong>, et al. <span class=\"publication-note\">(full author list omitted in the anonymized review manuscript)</span>",
    venue: "AAAI Conference on Artificial Intelligence (AAAI), under review",
    image: "assets/AAAI-WiLiLoc.png",
    manuscriptUrl: null
  },
  {
    status: "under-review",
    title: "CoLorWear: A Benchmark for Collaborative Long-Range Pedestrian Localization Using Consumer-Grade Wearable Devices",
    authorsHtml: "<strong>Zhanpeng Zhang</strong>, et al. <span class=\"publication-note\">(full author list omitted in the anonymized review manuscript)</span>",
    venue: "AAAI Conference on Artificial Intelligence (AAAI), under review",
    image: "assets/AAAI-Color.png",
    manuscriptUrl: null
  },
  {
    status: "under-review",
    title: "HubEdgeLoc: Edge-Based Temporally Robust Real-Time Localization for Mobile Assets in Transport Hubs",
    authorsHtml: "<strong>Zhanpeng Zhang</strong>, et al. <span class=\"publication-note\">(full author list omitted in the anonymized review manuscript)</span>",
    venue: "ACM IMWUT / UbiComp, under review",
    image: "assets/Rev-Ubi.png",
    manuscriptUrl: null
  },
  {
    status: "under-review",
    title: "Scene-Calibrated Reference-Differential EEG Measurement of Odor-Induced Affective Changes in Driving-Stress Scenarios",
    authorsHtml: "<strong>Zhanpeng Zhang</strong>, et al. <span class=\"publication-note\">(full author list omitted in the anonymized review manuscript)</span>",
    venue: "IEEE Transactions on Industrial Informatics, under review",
    image: "assets/Rev-TII.png",
    manuscriptUrl: null
  }
];

const awards = [
  {
    year: "2026",
    title: "Outstanding Youth Medal, Beihang University",
    detail: "Highest university award for leadership and service. Only 10 graduate students are selected annually.",
    badge: "Highest University Award",
    icon: "medal",
    featured: true
  },
  {
    year: "2025",
    title: "Shen Yuan Medal, Beihang University",
    detail: "Highest university honor for comprehensive excellence. Only 10 graduate students are selected annually.",
    badge: "Highest University Honor",
    icon: "medal",
    featured: true
  },
  {
    year: "2025",
    title: "National Scholarship (China)",
    icon: "ribbon"
  },
  {
    year: "2025",
    title: "First-Class Academic Scholarship",
    icon: "star"
  },
  {
    year: "2025",
    title: "China Innovation and Entrepreneurship Competition, BDS Application Specialized Track Bronze Award",
    icon: "trophy"
  },
  {
    year: "2024",
    title: "\"Challenge Cup\" National Science and Technology Competition, National 1st Place (Top Prize)",
    icon: "trophy"
  },
  {
    year: "2024",
    title: "Outstanding Graduate of Beihang University",
    icon: "cap"
  },
  {
    year: "2023",
    title: "CETC (China Electronics Technology Group Corporation) Ceyear Scholarship",
    icon: "star"
  },
  {
    year: "2023",
    title: "China International \"Internet+\" Innovation and Entrepreneurship Competition, Provincial Silver Award",
    icon: "spark"
  },
  {
    year: "2022",
    title: "Beijing Collegiate Integrated Circuit Design Competition, First Prize",
    icon: "ribbon"
  }
];

function awardIconMarkup(type) {
  switch (type) {
    case "medal":
      return `
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M8 3h3l1 3l-3 4H6L8 3Z" fill="currentColor"></path>
          <path d="M13 3h3l2 7h-3l-3-4l1-3Z" fill="currentColor" opacity="0.78"></path>
          <circle cx="12" cy="15" r="5" fill="currentColor"></circle>
          <path d="m12 12.6 .8 1.65 1.82.27-1.31 1.28.31 1.8L12 16.76l-1.62.84.31-1.8-1.31-1.28 1.82-.27L12 12.6Z" fill="#fff"></path>
        </svg>
      `;
    case "trophy":
      return `
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M8 4h8v3a4 4 0 0 1-8 0V4Z" fill="currentColor"></path>
          <path d="M6 5H4a2 2 0 0 0 2 3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></path>
          <path d="M18 5h2a2 2 0 0 1-2 3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></path>
          <path d="M12 11v3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></path>
          <path d="M9 18h6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></path>
          <path d="M10 14h4v4h-4z" fill="currentColor" opacity="0.78"></path>
        </svg>
      `;
    case "cap":
      return `
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M2.5 9.5 12 5l9.5 4.5L12 14 2.5 9.5Z" fill="currentColor"></path>
          <path d="M6 11.4V15c0 .9 2.7 2.5 6 2.5s6-1.6 6-2.5v-3.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></path>
          <path d="M21.5 9.5v4.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></path>
        </svg>
      `;
    case "ribbon":
      return `
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="8" r="4" fill="currentColor"></circle>
          <path d="M9.3 12.2 8 21l4-2 4 2-1.3-8.8" fill="currentColor" opacity="0.78"></path>
        </svg>
      `;
    case "spark":
      return `
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" fill="currentColor"></path>
          <path d="m18.5 4 .65 1.85L21 6.5l-1.85.65L18.5 9l-.65-1.85L16 6.5l1.85-.65L18.5 4Z" fill="currentColor" opacity="0.7"></path>
        </svg>
      `;
    case "star":
    default:
      return `
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="m12 3 2.6 5.27 5.82.85-4.21 4.1.99 5.78L12 16.22 6.8 19l.99-5.78-4.21-4.1 5.82-.85L12 3Z" fill="currentColor"></path>
        </svg>
      `;
  }
}

function profileCardMarkup() {
  return `
    <img class="profile-image" src="${profile.image}" alt="Portrait of ${profile.name}">
    <div class="profile-inner">
      <h3 class="profile-name">${profile.name}</h3>
      <p class="profile-role">${profile.role}</p>
      <div class="info-list">
        <div class="info-item">
          <svg viewBox="0 0 24 24" fill="none"><path d="M22 9L12 5L2 9l10 4l10-4v6"></path><path d="M6 10.6V16a6 3 0 0 0 12 0v-5.4"></path></svg>
          <span>${profile.school}</span>
        </div>
        <div class="info-item">
          <svg viewBox="0 0 24 24" fill="none"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 0 1-2.827 0l-4.244-4.243a8 8 0 1 1 11.314 0Z"></path><path d="M15 11a3 3 0 1 1-6 0a3 3 0 0 1 6 0Z"></path></svg>
          <span>${profile.location}</span>
        </div>
        <div class="info-item">
          <svg viewBox="0 0 24 24" fill="none"><path d="M3 8l7.89 5.26a2 2 0 0 0 2.22 0L21 8"></path><path d="M5 19h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2Z"></path></svg>
          <a href="mailto:${profile.email}">${profile.email}</a>
        </div>
        <div class="info-item">
          <svg viewBox="0 0 24 24" fill="none"><path d="M12 3v18"></path><path d="M3 12h18"></path></svg>
          <span>Advisor: ${profile.advisor}</span>
        </div>
      </div>
      <div class="profile-actions">
        <a href="${profile.cv}" target="_blank" rel="noreferrer">CV</a>
        <a href="mailto:${profile.email}">Email</a>
      </div>
    </div>
    <div class="profile-strip"></div>
  `;
}

document.getElementById("desktop-profile").innerHTML = profileCardMarkup();
document.getElementById("mobile-profile").innerHTML = `<div class="profile-card">${profileCardMarkup()}</div>`;

const newsList = document.getElementById("news-list");
newsItems.forEach((item) => {
  const line = document.createElement("div");
  line.className = `news-item${item.highlight ? " highlight" : ""}`;
  line.textContent = item.text;
  newsList.appendChild(line);
});

const experienceList = document.getElementById("experience-list");
experienceItems.forEach((item) => {
  const li = document.createElement("li");
  li.innerHTML = item.detail
    ? `<strong>${item.date}</strong>: ${item.role}, <span class="experience-organization">${item.organization}</span>. ${item.detail}`
    : `<strong>${item.date}</strong>: ${item.role}, <span class="experience-organization">${item.organization}</span>`;
  experienceList.appendChild(li);
});

const organizationGrid = document.getElementById("organization-grid");
organizations.forEach((item) => {
  const card = document.createElement("div");
  card.className = "organization-card";
  card.innerHTML = `<img class="organization-logo" src="${item.image}" alt="${item.alt}">`;
  organizationGrid.appendChild(card);
});

const publicationList = document.getElementById("publication-list");
const publicationGroups = [
  { key: "published", title: "Published / Accepted" },
  { key: "under-review", title: "Under Review" }
];

publicationGroups.forEach((group) => {
  const papers = publications.filter((paper) => paper.status === group.key);
  if (!papers.length) {
    return;
  }

  const section = document.createElement("section");
  section.className = "publication-group";

  const heading = document.createElement("h3");
  heading.className = "publication-group-title";
  heading.textContent = group.title;
  section.appendChild(heading);

  papers.forEach((paper) => {
    const article = document.createElement("article");
    article.className = "publication-item";
    const manuscriptLink = paper.manuscriptUrl
      ? `<a href="${paper.manuscriptUrl}" target="_blank" rel="noreferrer">Manuscript</a>`
      : `<span class="publication-link-placeholder">Manuscript</span>`;
    article.innerHTML = `
      <div class="publication-media">
        <img class="publication-image" src="${paper.image}" alt="Preview image for ${paper.title}">
      </div>
      <div class="publication-body">
        <h4 class="publication-title">${paper.title}</h4>
        <p class="publication-authors">${paper.authorsHtml}</p>
        <p class="publication-venue">${paper.venue}</p>
        <div class="publication-links">
          ${manuscriptLink}
        </div>
      </div>
    `;

    section.appendChild(article);
  });

  publicationList.appendChild(section);
});

const awardList = document.getElementById("award-list");
awards.forEach((item) => {
  const li = document.createElement("li");
  li.className = `award-item${item.featured ? " featured" : ""}`;
  li.innerHTML = `
    <span class="award-icon ${item.icon}">${awardIconMarkup(item.icon)}</span>
    <div class="award-content">
      <p class="award-title">
        <strong>${item.year}</strong> - ${item.title}
        ${item.badge ? `<span class="award-badge">${item.badge}</span>` : ""}
      </p>
      ${item.detail ? `<p class="award-detail">${item.detail}</p>` : ""}
    </div>
  `;
  awardList.appendChild(li);
});
