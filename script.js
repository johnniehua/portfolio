// -------------------------------------------------------
// HIER DEINE PROJEKTE EINTRAGEN
// image: Bilddatei in assets/ ablegen und Pfad angeben.
// github: Link zum Repository. demo: optionale Live-Demo.
// -------------------------------------------------------
const projects = [
  {
    number: "01",
    title: "Promotion Jobbörse",
    category: { de: "Webentwicklung", en: "Web development" },
    year: "2025",
    description: {
      de: 
        "Dieses Webprojekt entstand im Rahmen meines Studiums und wurde gemeinsam in einem zehnköpfigen Team entwickelt." +
        "Es handelt sich um eine Jobbörse wo Unternehmen Stellen auschreiben können und Studenten sich darauf Bewerben." +
        "Mein Schwerpunkt lag auf der Frontend-Entwicklung sowie der Integration des Frontends mit dem Backend. Weitere Teammitglieder waren für die Backend-Entwicklung und das Testing verantwortlich."+
        "Durch die Zusammenarbeit konnten wir eine vollständige Webanwendung realisieren und unsere Kenntnisse in der teamorientierten Softwareentwicklung vertiefen."+
        "Eine kleine Reduzierte Demo version ist zum testen verfügbar",
      en: 
        "This web project was developed as part of my university studies in a team of ten."+
        "The main function of the website ist a jobmarket site where companies can post open jop positions and students can apply for them." +
       " My main responsibilities focused on frontend development and integrating the frontend with the backend."+
       "Other team members were responsible for backend development and testing. "+
        "Through this collaboration, we built a complete web application and further developed our skills in collaborative software development."
    },
    image: "assets/promotion.png",
    imageAlt: { de: "Abstrakte Vorschau für Projekt Eins", en: "Abstract preview for Project One" },
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/johnniehua/promotion-demo",
    demo: "https://promotion-demo.onrender.com"
  },
  {
    number: "02",
    title: "ICT Summerschool 2026 Finnland",
    category: { de: "Webenticklung", en: "Web development" },
    year: "2026",
    description: {
      de: 
"Diese Webseite entstand im Rahmen eines zweiwöchigen Kurses mit dem Titel **„From Web Basics to Digital Makerspaces“** in Finnland."+
"Während des Kurses wurden die grundlegenden Kenntnisse in HTML, CSS und JavaScript wiederholt, vertieft und praktisch angewendet."+
"Ziel war es, die erlernten Webentwicklungskompetenzen in einem eigenen Projekt umzusetzen."+
"Die Webseite wurde vollständig mit Frontend-Technologien entwickelt. Sie basiert auf HTML, CSS und JavaScript und verfügt über keine Anbindung an ein Backend oder eine serverseitige Datenbank.",
      en: 
"This website was developed as part of a two-week course entitled **“From Web Basics to Digital Makerspaces”** in Finland."+
"During the course, the fundamental concepts of HTML, CSS and JavaScript were revisited, further developed and applied in practice."+
"The aim was to put the acquired web development skills into practice by creating an individual project."+
"The website was developed entirely using frontend technologies. It is built with HTML, CSS and JavaScript and does not include any backend integration or server-side database."
    },
    image: "assets/ICT.png",
    imageAlt: { de: "Abstrakte Vorschau für Projekt Zwei", en: "Abstract preview for Project Two" },
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/johnniehua/ICT-Summerschool-2026.git",
    demo: "https://johnniehua.github.io/ICT-Summerschool-2026/HTML/index.html"
  },
  {
    number: "03",
    title: "E-Commerce Sales & Customer Analytics",
    category: { de: "Daten Analyse", en: "Data Analysis" },
    year: "2026",
    description: {
      de: "In diesem Projekt habe ich den E-Commerce-Datensatz „Online Retail II“ mit PostgreSQL analysiert "+
      "und die Ergebnisse mit Power BI visualisiert. Der Fokus lag auf der Untersuchung von "+ 
      "Umsatzentwicklungen, Produktperformance und Kundenverhalten."+
      "Durch SQL-Abfragen, Datenbereinigung und eine RFM-Analyse habe ich wertvolle Einblicke in das Kaufverhalten und die umsatzstärksten Kundensegmente gewonnen. Die Ergebnisse wurden in einem "+
        "interaktiven Power-BI-Dashboard aufbereitet.",
      en: "In this project, I analyzed the **Online Retail I**  e-commerce dataset using PostgreSQL and visualized the results with Power BI." +
        "The main focus was on sales trends, product performance, and customer behavior."+
        "Using SQL queries, data cleaning, and RFM analysis, I identified key insights into purchasing behavior and the most valuable customer segments. The findings were presented in an interactive Power BI dashboard."
    },
    image: "assets/Kundenanalyse.png",
    imageAlt: { de: "Vorschau für Projekt Drei", en: "Preview for Project three" },
    tags: ["SQL", "Power BI", "Postgre SQL","data-analysis"],
    github: "https://github.com/johnniehua/ecommerce-sql-data-analysis.git",
  },
  {
    number: "04",
    title: "Netflix Data Analyse",
    category: { de: "Data Analyse", en: "Data Analysis" },
    year: "2026",
    description: {
      de: "Analyse eines Netflix-Datensatzes mit Python zur Untersuchung möglicher Erfolgsfaktoren von Filmen und Serien." +
        "Mithilfe von Pandas, Matplotlib und Seaborn werden unter anderem Genre, IMDb-Bewertungen, Produktionsbudgets und Top-10-Erfolge ausgewertet und visualisiert.",
      en: "Analysis of a Netflix dataset using Python to explore potential success factors of movies and TV shows. Using Pandas, Matplotlib, and Seaborn,"+
        "the project examines and visualizes genres, IMDb ratings, production budgets, and Top 10 performance."
    },
    image: "assets/Netflix.jpeg",
    imageAlt: { de: "Abstrakte Vorschau für Projekt Vier", en: "Abstract preview for Project Four" },
    tags: ["Python", "data-analysis", "jupyter-notebook","pandas","numpy","matplotlib","seaborn"],
    github: "https://github.com/johnniehua/Netflix-Data-Analysis.git",
    demo: ""
  }
];

const translations = {
  de: {
    navProjects: "Projekte", navAbout: "Über mich", navContact: "Kontakt",
    eyebrow: "PERSÖNLICHES PORTFOLIO",
    heroTitle: 'Ideen werden zu<br><span class="gradient-text">digitalen Projekten.</span>',
    heroDescription: "Willkommen auf meinem Portfolio. Hier findest du eine Auswahl meiner Projekte, Experimente und Dinge, die ich mit Leidenschaft entwickle.",
    viewProjects: "Projekte entdecken", moreAbout: "Mehr über mich", meta: "LERNEN · BAUEN · VERBESSERN",
    chipCreative: "Kreativ denken", projectsEyebrow: "AUSGEWÄHLTE ARBEITEN", projectsTitle: "Meine Projekte",
    projectsIntro: "Eine Sammlung von Projekten die ich während meines Studiums oder in meiner Freizeit entwickelt habe.",
    editHint: "Tipp: testen sie gerne die Live-Demo wenn verfügbar",
    aboutEyebrow: "DIE PERSON DAHINTER", aboutTitle: 'Hi, ich bin<br><span class="gradient-text">Johnnie Hua.</span>',
    aboutText: "Ich interessiere mich für Technologie, kreative Problemlösungen und die Entwicklung digitaler Erlebnisse. Dieses Portfolio zeigt, was ich im Laufe meines Studiums und meiner Freizeit erlernt habe",
    aboutNote: "Ich bin Informatikstudent kurz vor dem Studienabschluss und möchte mein erlerntes Wissen in der Praxis einsetzen, um echte Probleme zu lösen. Ich bin lernbegeistert, aufgeschlossen und freue mich darauf, neue Herausforderungen anzunehmen.",
    githubProfile: "Mein GitHub-Profil", contactEyebrow: "IN VERBINDUNG BLEIBEN",
    contactTitle: 'Eine Idee im Kopf?<br><span class="gradient-text">Lass uns sprechen.</span>',
    contactText: "Du möchtest mehr über eines meiner Projekte erfahren oder dich austauschen? Ich freue mich auf deine Nachricht.",
    writeEmail: "E-Mail schreiben", footer: "Mit Neugier und Code erstellt.", backTop: "Zurück nach oben ↑",
    github: "GitHub ansehen", demo: "Live-Demo"
  },
en: {
  navProjects: "Projects", navAbout: "About me", navContact: "Contact",
  eyebrow: "PERSONAL PORTFOLIO",
  heroTitle: 'Turning ideas into<br><span class="gradient-text">digital projects.</span>',
  heroDescription: "Welcome to my portfolio. Here you'll find a selection of my projects, experiments and things I'm passionate about building.",
  viewProjects: "Explore projects", moreAbout: "More about me", meta: "LEARN · BUILD · IMPROVE",
  chipCreative: "Think creatively", projectsEyebrow: "SELECTED WORK", projectsTitle: "My projects",
  projectsIntro: "A collection of projects I've developed during my studies or in my free time.",
  editHint: "Tip: Try the live demo if available.",
  aboutEyebrow: "THE PERSON BEHIND IT", aboutTitle: 'Hi, I’m<br><span class="gradient-text">Johnnie Hua.</span>',
  aboutText: "I'm interested in technology, creative problem-solving and creating digital experiences. This portfolio showcases what I've learned throughout my studies and in my free time.",
  aboutNote: "I'm a computer science student nearing graduation, and I want to apply what I've learned in practice to solve real-world problems. I'm eager to learn, open-minded and excited to take on new challenges.",
  githubProfile: "My GitHub profile", contactEyebrow: "STAY IN TOUCH",
  contactTitle: 'Have an idea in mind?<br><span class="gradient-text">Let’s talk.</span>',
  contactText: "Would you like to learn more about one of my projects or exchange ideas? I'd love to hear from you.",
  writeEmail: "Send an email", footer: "Built with curiosity and code.", backTop: "Back to top ↑",
  github: "View on GitHub", demo: "Live demo"
}
};

let currentLanguage = "de";
const projectGrid = document.getElementById("projectGrid");

function safeExternalLink(url, label) {
  if (!url || url.includes("DEIN-NAME")) return "";
  return `<a href="${url}" target="_blank" rel="noopener noreferrer">${label} <span>↗</span></a>`;
}

function renderProjects() {
  projectGrid.innerHTML = projects.map((project, index) => {
    const description = project.description[currentLanguage] || project.description.de;
    const category = project.category[currentLanguage] || project.category.de;
    const alt = project.imageAlt[currentLanguage] || project.imageAlt.de;
    const links = [
      safeExternalLink(project.github, translations[currentLanguage].github),
      safeExternalLink(project.demo, translations[currentLanguage].demo)
    ].filter(Boolean).join("");
    return `
      <article class="project-card reveal" style="--delay:${index * 90}ms">
        <div class="project-image-wrap">
          <img class="project-image" src="${project.image}" alt="${alt}" loading="lazy">
          <span class="project-index">${project.number} / 0${projects.length}</span>
        </div>
        <div class="project-content">
          <div class="project-topline"><span class="project-category">${category}</span><span class="project-year">${project.year}</span></div>
          <h3>${project.title}</h3>
          <p class="project-description">${description}</p>
          <div class="tags">${project.tags.map(tag => `<span class="tag">${tag}</span>`).join("")}</div>
          ${links ? `<div class="project-links">${links}</div>` : ""}
        </div>
      </article>`;
  }).join("");
  observeReveals();
}

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (translations[language][key]) element.textContent = translations[language][key];
  });
  document.querySelectorAll("[data-i18n-html]").forEach(element => {
    const key = element.dataset.i18nHtml;
    if (translations[language][key]) element.innerHTML = translations[language][key];
  });
  document.getElementById("languageToggle").textContent = language === "de" ? "EN" : "DE";
  renderProjects();
}

document.getElementById("languageToggle").addEventListener("click", () => {
  setLanguage(currentLanguage === "de" ? "en" : "de");
});

let revealObserver;
function observeReveals() {
  if (revealObserver) revealObserver.disconnect();
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal").forEach(element => element.classList.add("visible"));
    return;
  }
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal:not(.visible)").forEach(element => revealObserver.observe(element));
}

setLanguage("de");
