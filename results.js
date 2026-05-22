let isDragging = false;
let dragStartX = 0;
let dragStartY = 0;

const header = document.querySelector(".draggable-header");

header.addEventListener("mousedown", (e) => {
  isDragging = true;
  dragStartX = e.screenX;
  dragStartY = e.screenY;
  header.style.background = "#084399";
});

document.addEventListener("mousemove", (e) => {
  if (isDragging && (e.screenX !== dragStartX || e.screenY !== dragStartY)) {
    chrome.windows.getCurrent((win) => {
      const deltaX = e.screenX - dragStartX;
      const deltaY = e.screenY - dragStartY;

      chrome.windows.update(win.id, {
        left: Math.round(win.left + deltaX),
        top: Math.round(win.top + deltaY),
      });

      dragStartX = e.screenX;
      dragStartY = e.screenY;
    });
  }
});

document.addEventListener("mouseup", () => {
  if (isDragging) {
    isDragging = false;
    header.style.background = "#0a66c2";
  }
});

document.getElementById("closeBtn").addEventListener("click", () => {
  chrome.windows.getCurrent((win) => {
    chrome.windows.remove(win.id);
  });
});

const loadingScreen = document.getElementById("loadingScreen");
const resultsScreen = document.getElementById("resultsScreen");
const errorScreen = document.getElementById("errorScreen");
const errorMessage = document.getElementById("errorMessage");

const overallPercentage = document.getElementById("overallPercentage");
const skillsPercentage = document.getElementById("skillsPercentage");
const experienceMatch = document.getElementById("experienceMatch");
const matchedSkillsList = document.getElementById("matchedSkillsList");
const missingSkillsList = document.getElementById("missingSkillsList");

window.addEventListener("load", () => {
  const params = new URLSearchParams(window.location.search);
  const jobDescription = params.get("jobDesc");

  if (jobDescription) {
    loadAndDisplayResults(decodeURIComponent(jobDescription));
    return;
  }

  chrome.storage.local.get(["currentJobDescription"], (result) => {
    if (result.currentJobDescription) {
      loadAndDisplayResults(result.currentJobDescription);
    } else {
      showError(
        "No job description found. Please try again on a LinkedIn job posting.",
      );
    }
  });
});

function loadAndDisplayResults(jobDescription) {
  chrome.storage.local.get(["userSkills", "userExperience"], (result) => {
    if (result.userSkills && result.userExperience !== undefined) {
      const matchingResults = calculateMatching(
        result.userSkills,
        result.userExperience,
        jobDescription,
      );

      displayResults(matchingResults);
    } else {
      showError("User profile not found. Please setup your profile first.");
    }
  });
}

function calculateMatching(userSkills, userExperience, jobDescription) {
  const jobDescLower = jobDescription.toLowerCase();
  const expMatch = extractExperienceRequirement(jobDescription);
  const matchedSkills = [];
  const missingSkills = [];

  userSkills.forEach((skill) => {
    if (jobDescLower.includes(skill.toLowerCase())) {
      matchedSkills.push(skill);
    }
  });

  const allJobSkills = extractSkillsFromJobDescription(jobDescription);
  allJobSkills.forEach((skill) => {
    if (!userSkills.some((us) => us.toLowerCase() === skill.toLowerCase())) {
      missingSkills.push(skill);
    }
  });

  const skillMatchPercentage =
    userSkills.length > 0
      ? Math.round((matchedSkills.length / userSkills.length) * 100)
      : 0;

  const experienceMatchStatus =
    userExperience >= expMatch.min && userExperience <= expMatch.max
      ? "Match"
      : `Need ${expMatch.min}-${expMatch.max} years (You have ${userExperience})`;

  const experienceMatchPercentage = calculateExperiencePercentage(
    userExperience,
    expMatch,
  );

  const overallPercentage = Math.round(
    skillMatchPercentage * 0.7 + experienceMatchPercentage * 0.3,
  );

  return {
    skillMatchPercentage,
    experienceMatchPercentage,
    overallPercentage,
    matchedSkills,
    missingSkills,
    experienceMatchStatus,
    requiredExperience: expMatch,
  };
}

function extractExperienceRequirement(jobDescription) {
  const patterns = [
    /(\d+)\s*-\s*(\d+)\s*years?\s+of\s+experience/gi,
    /(\d+)\s*(?:\+)?\s*years?\s+of\s+experience/gi,
    /experience:\s*(\d+)\s*years?/gi,
    /(\d+)\s*years?\s+(?:minimum|required|preferred)/gi,
  ];

  let minExp = 1;
  let maxExp = 10;

  for (const pattern of patterns) {
    const match = pattern.exec(jobDescription);
    if (match) {
      if (match[2]) {
        minExp = parseInt(match[1]);
        maxExp = parseInt(match[2]);
      } else if (match[1]) {
        const exp = parseInt(match[1]);
        minExp = exp;
        maxExp = exp + 5;
      }
      break;
    }
  }

  return { min: minExp, max: maxExp };
}

function extractSkillsFromJobDescription(jobDescription) {
  const commonSkills = [
    "javascript",
    "python",
    "java",
    "csharp",
    "c++",
    "go",
    "rust",
    "php",
    "swift",
    "kotlin",
    "react",
    "angular",
    "vue",
    "node.js",
    "express",
    "django",
    "flask",
    "spring",
    "asp.net",
    "html",
    "css",
    "sass",
    "webpack",
    "gulp",
    "npm",
    "yarn",
    "sql",
    "mysql",
    "postgresql",
    "mongodb",
    "redis",
    "elasticsearch",
    "cassandra",
    "aws",
    "azure",
    "gcp",
    "docker",
    "kubernetes",
    "jenkins",
    "gitlab",
    "github",
    "git",
    "linux",
    "unix",
    "windows",
    "macos",
    "rest",
    "graphql",
    "api",
    "oauth",
    "jwt",
    "microservices",
    "monolith",
    "agile",
    "scrum",
    "kanban",
    "ci/cd",
    "devops",
    "tdd",
    "bdd",
    "machine learning",
    "ai",
    "data science",
    "tensorflow",
    "pytorch",
    "keras",
    "html5",
    "es6",
    "typescript",
    "babel",
    "json",
    "xml",
    "junit",
    "pytest",
    "mocha",
    "jasmine",
    "jest",
    "selenium",
    "figma",
    "sketch",
    "xd",
    "photoshop",
    "illustrator",
    "communication",
    "leadership",
    "teamwork",
    "problem-solving",
    "analytical",
    "design patterns",
    "oop",
    "functional programming",
    "reactive programming",
  ];

  const jobDescLower = jobDescription.toLowerCase();
  const foundSkills = [];

  commonSkills.forEach((skill) => {
    if (jobDescLower.includes(skill) && !foundSkills.includes(skill)) {
      foundSkills.push(skill);
    }
  });

  return foundSkills;
}

function calculateExperiencePercentage(userExp, required) {
  if (userExp >= required.min && userExp <= required.max) {
    return 100;
  }

  if (userExp < required.min) {
    const shortfall = required.min - userExp;
    return Math.max(0, 100 - shortfall * 15);
  }

  return 100;
}

function displayResults(results) {
  loadingScreen.style.display = "none";
  resultsScreen.style.display = "block";

  overallPercentage.textContent = results.overallPercentage + "%";
  skillsPercentage.textContent = results.skillMatchPercentage + "%";
  experienceMatch.textContent = results.experienceMatchStatus;

  document.getElementById("overallProgressFill").style.width =
    results.overallPercentage + "%";
  document.getElementById("skillsProgressFill").style.width =
    results.skillMatchPercentage + "%";

  matchedSkillsList.innerHTML = results.matchedSkills
    .map((skill) => `<span class="skill-tag">${escapeHtml(skill)}</span>`)
    .join("");

  missingSkillsList.innerHTML = results.missingSkills
    .slice(0, 10)
    .map(
      (skill) => `<span class="skill-tag missing">${escapeHtml(skill)}</span>`,
    )
    .join("");
}

function showError(message) {
  loadingScreen.style.display = "none";
  errorScreen.style.display = "block";
  errorMessage.textContent = message;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
