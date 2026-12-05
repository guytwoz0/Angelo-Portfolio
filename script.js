
// =====================================
// EDIT YOUR SKILLS HERE
// Add another object to add a new skill.
// =====================================

const skills = [
  {
    category: "PERSONAL STRENGTH",
    title: "Problem Solving",
    description: "The ability to analyze problems and find practical solutions."
  },
  {
    category: "SOFT SKILL",
    title: "Teamwork",
    description: "The ability to work well with others, communicate, and share ideas."
  },
  {
    category: "TECHNICAL SKILL",
    title: "Basic Electrical Skills",
    description: "Knowledge of electrical components, wiring, and basic electrical systems."
  },
  {
    category: "CREATIVE SKILL",
    title: "Mechanical Troubleshooting",
    description: "The ability to understand machine operations and identify possible problems."
  }
];


// =====================================
// EDIT YOUR ACHIEVEMENTS HERE
// Add another object to add an achievement.
// =====================================

const achievements = [
  {
    title: "Academic Achievement",
    description: "Successfully continued college education in Mechatronics and gained new knowledge and skills related to technology and engineering."
  },
  {
    title: "Creative Project",
    description: "Completed school activities and practical projects that helped improve technical skills, creativity, and problem-solving abilities."
  },
  {
    title: "Personal Milestone",
    description: "Became more responsible, independent, and determined to achieve personal goals while working hard for education and a future career."
  }
];


// =====================================
// DISPLAY SKILLS
// =====================================

const skillsGrid = document.getElementById("skillsGrid");

skills.forEach((skill, index) => {
  const card = document.createElement("article");
  card.className = "skill-card reveal";

  card.innerHTML = `
        <div class="skill-card-top">
            <span class="skill-category">${skill.category}</span>
            <span class="skill-number">${String(index + 1).padStart(2, "0")}</span>
        </div>
        <h3>${skill.title}</h3>
        <p>${skill.description}</p>
    `;

  skillsGrid.appendChild(card);
});


// =====================================
// DISPLAY ACHIEVEMENTS
// =====================================

const achievementList = document.getElementById("achievementList");

achievements.forEach((achievement, index) => {
  const item = document.createElement("article");
  item.className = "achievement-item reveal";

  item.innerHTML = `
        <span class="achievement-number">${String(index + 1).padStart(2, "0")}</span>
        <div>
            <h3>${achievement.title}</h3>
            <p>${achievement.description}</p>
        </div>
        <span class="achievement-arrow">↗</span>
    `;

  achievementList.appendChild(item);
});


// =====================================
// MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
const navLinks = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("open");

  menuToggle.textContent = nav.classList.contains("open")
    ? "✕"
    : "☰";
});

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.textContent = "☰";
  });
});


// =====================================
// SCROLL REVEAL ANIMATION
// =====================================

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
  revealObserver.observe(element);
});


// =====================================
// ACTIVE NAVIGATION WHILE SCROLLING
// =====================================

const sections = document.querySelectorAll("main section[id]");

window.addEventListener("scroll", () => {
  let currentSection = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;

    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");

    if (link.getAttribute("href") === `#${currentSection}`) {
      link.classList.add("active");
    }
  });
});


// =====================================
// AUTOMATIC FOOTER YEAR
// =====================================

document.getElementById("year").textContent =
  new Date().getFullYear();
