console.log("Job Profile Matcher content script loaded");

const PANEL_ID = "job-profile-match-panel";
const STYLE_ID = "job-profile-match-styles";

const SKILL_DICTIONARY = [
  "react testing library",
  "single page application",
  "cross-browser compatibility",
  "progressive web app",
  "styled components",
  "css modules",
  "responsive design",
  "web performance",
  "frontend architecture",
  "micro-frontends",
  "state management",
  "redux toolkit",
  "context api",
  "react native",
  "next.js",
  "nuxt.js",
  "node.js",
  "vue.js",
  "react.js",
  "angularjs",
  "javascript es6",
  "typescript",
  "javascript",
  "reactjs",
  "react",
  "angular",
  "svelte",
  "vue",
  "redux",
  "zustand",
  "mobx",
  "recoil",
  "rxjs",
  "jquery",
  "html5",
  "html",
  "css3",
  "css",
  "sass",
  "scss",
  "less",
  "tailwind css",
  "tailwind",
  "bootstrap",
  "material ui",
  "mui",
  "chakra ui",
  "ant design",
  "storybook",
  "webpack",
  "vite",
  "babel",
  "rollup",
  "parcel",
  "npm",
  "yarn",
  "pnpm",
  "esbuild",
  "eslint",
  "prettier",
  "spa",
  "pwa",
  "ssr",
  "csr",
  "seo",
  "accessibility",
  "wcag",
  "canvas",
  "svg",
  "animation",
  "three.js",
  "webgl",
  "d3.js",
  "chart.js",
  "highcharts",
  "figma",
  "adobe xd",
  "sketch",
  "restful apis",
  "restful api",
  "rest api",
  "web services",
  "microservices",
  "serverless",
  "event-driven architecture",
  "system design",
  "design patterns",
  "data structures",
  "algorithms",
  "object oriented programming",
  "functional programming",
  "domain driven design",
  "clean architecture",
  "distributed systems",
  "message queues",
  "api gateway",
  "graphql",
  "grpc",
  "soap",
  "rest",
  "api",
  "websocket",
  "websockets",
  "socket.io",
  "oauth",
  "oauth2",
  "openid connect",
  "jwt",
  "authentication",
  "authorization",
  "sso",
  "spring boot",
  "spring mvc",
  "spring security",
  "spring cloud",
  "hibernate",
  "express.js",
  "express",
  "nestjs",
  "nest.js",
  "fastapi",
  "fast api",
  "django rest framework",
  "django",
  "flask",
  "laravel",
  "rails",
  "asp.net core",
  "asp.net",
  ".net core",
  ".net",
  "entity framework",
  "node",
  "java",
  "python",
  "c#",
  "c++",
  "c",
  "golang",
  "kotlin",
  "scala",
  "ruby",
  "php",
  "rust",
  "swift",
  "dart",
  "elixir",
  "erlang",
  "r programming",
  "matlab",
  "shell scripting",
  "bash",
  "powershell",
  "sql server",
  "mysql",
  "postgresql",
  "postgres",
  "mongodb",
  "mongo db",
  "redis",
  "elasticsearch",
  "opensearch",
  "dynamodb",
  "cassandra",
  "oracle",
  "sqlite",
  "mariadb",
  "snowflake",
  "bigquery",
  "redshift",
  "firebase",
  "firestore",
  "supabase",
  "prisma",
  "sequelize",
  "typeorm",
  "mongoose",
  "sql",
  "nosql",
  "aws lambda",
  "aws ec2",
  "aws s3",
  "aws rds",
  "aws cloudfront",
  "aws",
  "azure functions",
  "azure devops",
  "azure",
  "google cloud",
  "gcp",
  "docker compose",
  "docker",
  "kubernetes",
  "k8s",
  "helm",
  "terraform",
  "ansible",
  "jenkins",
  "github actions",
  "gitlab ci",
  "circleci",
  "bitbucket pipelines",
  "ci/cd",
  "ci cd",
  "devops",
  "linux",
  "nginx",
  "apache",
  "prometheus",
  "grafana",
  "datadog",
  "new relic",
  "splunk",
  "observability",
  "monitoring",
  "logging",
  "unit testing",
  "integration testing",
  "end-to-end testing",
  "e2e testing",
  "automation testing",
  "test automation",
  "selenium webdriver",
  "selenium",
  "cypress",
  "playwright",
  "jest",
  "vitest",
  "mocha",
  "chai",
  "jasmine",
  "pytest",
  "junit",
  "testng",
  "postman",
  "testing",
  "machine learning",
  "deep learning",
  "natural language processing",
  "computer vision",
  "data science",
  "data engineering",
  "data analysis",
  "data visualization",
  "pandas",
  "numpy",
  "scikit-learn",
  "tensorflow",
  "pytorch",
  "keras",
  "opencv",
  "spark",
  "pyspark",
  "hadoop",
  "airflow",
  "dbt",
  "etl",
  "openai api",
  "gemini api",
  "hugging face",
  "langchain",
  "langgraph",
  "llamaindex",
  "vector database",
  "pinecone",
  "weaviate",
  "chromadb",
  "prompt engineering",
  "generative ai",
  "ai/ml",
  "llm",
  "rag",
  "agentic",
  "ai",
  "ml",
  "git",
  "github",
  "gitlab",
  "bitbucket",
  "jira",
  "confluence",
  "notion",
  "slack",
  "agile",
  "scrum",
  "kanban",
  "sdlc",
  "code review",
  "technical leadership",
  "mentoring",
  "architecture",
  "problem-solving",
  "problem solving",
];

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "extractJobDescription") {
    expandAboutJobMoreIfPresent().then(() => {
      const jobText = cleanJobText(extractVisibleJobText());
      sendResponse(
        jobText
          ? { success: true, jobDescription: jobText }
          : { success: false, error: "Could not find job description" },
      );
    });
    return true;
  }

  if (request.action === "analyzeCurrentJob") {
    renderLoadingPanel();

    expandAboutJobMoreIfPresent()
      .then(() => {
        const jobText = cleanJobText(extractVisibleJobText());
        if (!jobText || jobText.length < 100) {
          throw new Error(
            "Could not find the About the job text. Select a job and keep the details section visible.",
          );
        }

        const result = analyzeJobText(jobText, {
          yearsOfExperience: request.profile.experience,
          skills: request.profile.skills,
        });

        renderResultsPanel(result);
        sendResponse({ success: true });
      })
      .catch((error) => {
        renderError(error.message);
        sendResponse({ success: false, error: error.message });
      });

    return true;
  }
});

async function expandAboutJobMoreIfPresent() {
  const aboutSection = findAboutTheJobSection();
  const aboutContainer = aboutSection?.container;
  if (!aboutContainer) {
    return;
  }

  const maxRounds = 3;
  for (let round = 0; round < maxRounds; round++) {
    const moreControl = findMoreControlInsideAboutJob(
      aboutContainer,
      aboutSection.heading,
    );
    if (!moreControl) {
      return;
    }

    moreControl.click();
    await wait(350);
  }
}

function extractVisibleJobText() {
  const aboutText = extractAboutTheJobText();
  if (aboutText) {
    return aboutText;
  }

  const detailsPane = document.querySelector(
    ".jobs-search__job-details--container, .jobs-details, [class*='jobs-details']",
  );
  return detailsPane
    ? detailsPane.innerText || detailsPane.textContent || ""
    : document.body?.innerText || document.body?.textContent || "";
}

function extractAboutTheJobText() {
  const aboutContainer = findAboutTheJobSection()?.container;
  if (aboutContainer) {
    const text = aboutContainer.innerText || aboutContainer.textContent || "";
    if (normalizeText(text).length > 100) {
      return text;
    }
  }

  return "";
}

function findAboutTheJobSection() {
  const headings = Array.from(
    document.querySelectorAll("h1, h2, h3, h4, strong, span, div"),
  ).filter((element) => normalizeText(element.innerText || "") === "about the job");

  for (const heading of headings) {
    const section =
      heading.closest(".jobs-description") ||
      heading.closest(".jobs-description__content") ||
      heading.closest(".jobs-box__html-content") ||
      heading.closest(".jobs-box") ||
      heading.closest("section") ||
      heading.parentElement;
    if (section && normalizeText(section.innerText || section.textContent || "").length > 20) {
      return { heading, container: section };
    }

    const siblingText = collectFollowingText(heading);
    if (normalizeText(siblingText).length > 100) {
      return { heading, container: heading.parentElement };
    }
  }

  return null;
}

function findMoreControlInsideAboutJob(container, heading) {
  const controls = Array.from(
    container.querySelectorAll("button, a, [role='button']"),
  );

  return controls.find((element) => {
    if (!isElementVisible(element)) {
      return false;
    }

    if (heading.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_PRECEDING) {
      return false;
    }

    const text = [
      element.getAttribute("aria-label") || "",
      element.getAttribute("title") || "",
      element.innerText || element.textContent || "",
    ].join(" ");
    const normalized = normalizeText(text).replace(/^(\.{3}|…)\s*/, "");

    return ["more", "see more", "show more", "view more", "read more"].includes(
      normalized,
    );
  });
}

function collectFollowingText(startElement) {
  const texts = [];
  let current = startElement.nextElementSibling;

  while (current && texts.join(" ").length < 8000) {
    const text = current.innerText || current.textContent || "";
    if (normalizeText(text)) {
      texts.push(text);
    }
    current = current.nextElementSibling;
  }

  return texts.join("\n");
}

function analyzeJobText(jobText, candidate) {
  const normalizedJobText = normalizeText(jobText);
  const requiredExperience = parseExperienceRequirements(normalizedJobText);
  const experienceScore = calculateExperienceScore(
    candidate.yearsOfExperience,
    requiredExperience,
  );
  const experienceMatched = isExperienceMatched(
    candidate.yearsOfExperience,
    requiredExperience,
  );
  const allJobSkills = extractSkills(normalizedJobText, SKILL_DICTIONARY);
  const scoringSkillText = extractScoringSkillText(jobText);
  const scoringSkills = extractSkills(scoringSkillText, SKILL_DICTIONARY);
  const jobSkills = scoringSkills.length >= 2 ? scoringSkills : allJobSkills;
  const otherSkills = allJobSkills.filter((skill) => !jobSkills.includes(skill));
  const skillResult = calculateSkillMatch(jobSkills, candidate.skills);
  const overallScore = calculateOverallScore(
    skillResult.score,
    experienceScore,
  );
  const recommendation = recommendationFromScore(overallScore);

  return {
    candidateYearsOfExperience: candidate.yearsOfExperience,
    requiredExperience,
    experienceScore,
    experienceMatched,
    jobSkills,
    allJobSkills,
    otherSkills,
    candidateSkills: candidate.skills,
    skillScore: skillResult.score,
    matchedSkills: skillResult.matched,
    missingSkills: skillResult.missing,
    totalRequired: skillResult.totalRequired,
    overallScore,
    recommendation,
  };
}

function extractScoringSkillText(jobText) {
  const section = extractFirstMatchingSection(jobText, [
    "required skills",
    "requirements",
    "skills and expertise",
    "skills & expertise",
    "qualifications",
    "what you will need",
    "what you'll need",
    "must have",
  ]);

  return section || jobText;
}

function extractFirstMatchingSection(jobText, sectionNames) {
  const lines = String(jobText)
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  const stopHeadings = new Set([
    "responsibilities",
    "what you will do",
    "about the role",
    "about us",
    "preferred qualifications",
    "good to have",
    "nice to have",
    "additional information",
    "perks",
    "benefits",
    "company",
  ]);

  for (const sectionName of sectionNames) {
    for (let index = 0; index < lines.length; index++) {
      const normalizedLine = normalizeHeading(lines[index]);
      if (normalizedLine !== sectionName) {
        continue;
      }

      const sectionLines = [];
      for (let nextIndex = index + 1; nextIndex < lines.length; nextIndex++) {
        const nextHeading = normalizeHeading(lines[nextIndex]);
        if (stopHeadings.has(nextHeading) || sectionNames.includes(nextHeading)) {
          break;
        }
        sectionLines.push(lines[nextIndex]);
      }

      if (sectionLines.length) {
        return sectionLines.join("\n");
      }
    }
  }

  return "";
}

function normalizeHeading(value) {
  return normalizeText(value).replace(/:$/, "");
}

function parseExperienceRequirements(jobText) {
  const text = normalizeText(jobText);
  const rangeRegex = /(\d+)\s*(?:-|\u2013|to)\s*(\d+)\s*\+?\s*years?/i;
  const plusRegex = /(\d+)\s*\+\s*years?/i;
  const minRegex = /minimum\s*(\d+)\s*[-+]?\s*years?/i;
  const genericRegex = /(?:experience|exp\.?|years?)\s*(?:of)?\s*(\d+)\s*\+?\s*years?/i;

  const rangeMatch = text.match(rangeRegex);
  if (rangeMatch) {
    return {
      min: Number(rangeMatch[1]),
      max: Number(rangeMatch[2]),
      raw: rangeMatch[0],
    };
  }

  const minMatch = text.match(minRegex);
  if (minMatch) {
    return { min: Number(minMatch[1]), max: null, raw: minMatch[0] };
  }

  const plusMatch = text.match(plusRegex);
  if (plusMatch) {
    return { min: Number(plusMatch[1]), max: null, raw: plusMatch[0] };
  }

  const genericMatch = text.match(genericRegex);
  if (genericMatch) {
    return { min: Number(genericMatch[1]), max: null, raw: genericMatch[0] };
  }

  const allYearMatches = [...text.matchAll(/(\d+)\s*\+?\s*years?/gi)].map(
    (match) => Number(match[1]),
  );
  if (allYearMatches.length) {
    const minYears = Math.min(...allYearMatches);
    return {
      min: minYears,
      max: null,
      raw: `${minYears}+ years (inferred)`,
    };
  }

  return null;
}

function calculateExperienceScore(candidateYears, requiredExp) {
  if (!requiredExp || !requiredExp.min) {
    return 100;
  }

  if (requiredExp.max != null) {
    if (
      candidateYears >= requiredExp.min &&
      candidateYears <= requiredExp.max
    ) {
      return 100;
    }
    if (candidateYears < requiredExp.min) {
      return Math.round((candidateYears / requiredExp.min) * 100);
    }
    return 90;
  }

  if (candidateYears >= requiredExp.min) {
    return 100;
  }
  return Math.round((candidateYears / requiredExp.min) * 100);
}

function isExperienceMatched(candidateYears, requiredExp) {
  if (!requiredExp || !requiredExp.min) {
    return true;
  }

  return candidateYears >= requiredExp.min;
}

function extractSkills(text, skillDictionary = SKILL_DICTIONARY) {
  const normalized = normalizeText(text);
  const found = [];

  for (const skill of skillDictionary) {
    const normalizedSkill = normalizeText(skill);
    if (!normalizedSkill) {
      continue;
    }

    const escaped = normalizedSkill.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const rightBoundary = normalizedSkill.includes(".")
      ? "[^a-z0-9+.#-]"
      : "[^a-z0-9+#-]";
    const pattern = new RegExp(
      `(^|[^a-z0-9+.#-])${escaped}(${rightBoundary}|$)`,
      "i",
    );

    if (pattern.test(normalized)) {
      found.push(canonicalSkillName(skill));
    }
  }

  return unique(found);
}

function normalizeSkillAliases(skills) {
  const normalizedSkills = [];

  skills.forEach((skill) => {
    const expandedSkills = extractSkills(skill, SKILL_DICTIONARY);
    if (expandedSkills.length) {
      normalizedSkills.push(...expandedSkills);
      return;
    }

    normalizedSkills.push(canonicalSkillName(skill));
  });

  return unique(normalizedSkills);
}

function canonicalSkillName(skill) {
  const map = new Map([
    ["js", "javascript"],
    ["ts", "typescript"],
    ["reactjs", "react"],
    ["react js", "react"],
    ["react.js", "react"],
    ["react native", "react"],
    ["javascript es6", "javascript"],
    ["es6", "javascript"],
    ["nextjs", "next.js"],
    ["next js", "next.js"],
    ["nodejs", "node.js"],
    ["node js", "node.js"],
    ["vue.js", "vue"],
    ["vuejs", "vue"],
    ["angularjs", "angular"],
    ["rest api", "rest"],
    ["restful api", "rest"],
    ["restful apis", "rest"],
    ["context api", "api"],
    ["openai api", "api"],
    ["gemini api", "api"],
    ["fast api", "fastapi"],
    ["django rest framework", "django"],
    ["spring boot", "spring"],
    ["spring mvc", "spring"],
    ["spring security", "spring"],
    ["spring cloud", "spring"],
    ["asp.net core", "asp.net"],
    [".net core", ".net"],
    ["mongo db", "mongodb"],
    ["postgres", "postgresql"],
    ["sql server", "sql"],
    ["mariadb", "mysql"],
    ["google cloud", "gcp"],
    ["aws lambda", "aws"],
    ["aws ec2", "aws"],
    ["aws s3", "aws"],
    ["aws rds", "aws"],
    ["aws cloudfront", "aws"],
    ["azure functions", "azure"],
    ["azure devops", "azure"],
    ["docker compose", "docker"],
    ["k8s", "kubernetes"],
    ["github actions", "ci/cd"],
    ["gitlab ci", "ci/cd"],
    ["circleci", "ci/cd"],
    ["bitbucket pipelines", "ci/cd"],
    ["ci cd", "ci/cd"],
    ["problem solving", "problem-solving"],
    ["html5", "html"],
    ["css3", "css"],
    ["tailwind css", "tailwind"],
    ["material ui", "mui"],
    ["chakra ui", "chakra"],
    ["ant design", "antd"],
    ["css modules", "css"],
    ["react testing library", "testing"],
    ["unit testing", "testing"],
    ["integration testing", "testing"],
    ["end-to-end testing", "testing"],
    ["e2e testing", "testing"],
    ["automation testing", "testing"],
    ["test automation", "testing"],
    ["selenium webdriver", "selenium"],
    ["redux toolkit", "redux"],
    ["express.js", "express"],
    ["nest.js", "nestjs"],
    ["socket.io", "websocket"],
    ["websockets", "websocket"],
    ["three.js", "three"],
    ["d3.js", "d3"],
    ["chart.js", "chart"],
    ["machine learning", "ml"],
    ["deep learning", "ml"],
    ["natural language processing", "nlp"],
    ["computer vision", "cv"],
    ["data visualization", "data visualisation"],
    ["scikit-learn", "sklearn"],
    ["hugging face", "huggingface"],
    ["vector database", "vector db"],
    ["prompt engineering", "prompting"],
    ["generative ai", "ai"],
    ["ai/ml", "ai"],
    ["ai ml", "ai"],
    ["ml", "ai"],
    ["object oriented programming", "oop"],
    ["functional programming", "fp"],
    ["domain driven design", "ddd"],
    ["event-driven architecture", "event driven architecture"],
    ["shell scripting", "bash"],
    ["r programming", "r"],
    ["c plus plus", "c++"],
  ]);

  const normalized = normalizeText(skill)
    .replace(/\+/g, " plus ")
    .replace(/[()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return map.get(normalized) || normalized;
}

function calculateSkillMatch(jobSkills, candidateSkills) {
  const jobSet = new Set(normalizeSkillAliases(jobSkills).map(normalizeText));
  const candidateSet = new Set(
    normalizeSkillAliases(candidateSkills).map(normalizeText),
  );
  const matched = [...jobSet].filter((skill) => candidateSet.has(skill));
  const missing = [...jobSet].filter((skill) => !candidateSet.has(skill));
  const score =
    jobSet.size === 0 ? 0 : Math.round((matched.length / jobSet.size) * 100);

  return {
    score,
    matched: unique(matched),
    missing: unique(missing),
    totalRequired: jobSet.size,
  };
}

function calculateOverallScore(skillScore, experienceScore) {
  return Math.round(skillScore * 0.7 + experienceScore * 0.3);
}

function recommendationFromScore(overallScore) {
  if (overallScore >= 80) {
    return "Highly Recommended";
  }
  if (overallScore >= 60) {
    return "Good Match";
  }
  if (overallScore >= 40) {
    return "Possible Match";
  }
  return "Low Match";
}

function cleanJobText(rawText) {
  return String(rawText)
    .replace(/\s+\|\s+/g, " | ")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]+/g, " ")
    .trim();
}

function renderLoadingPanel() {
  ensureStyles();
  const panel = ensurePanel();
  panel.querySelector(".jpm-body").innerHTML = `
    <div class="jpm-loading">
      <div class="jpm-spinner"></div>
      <div>Expanding and analyzing visible job...</div>
    </div>
  `;
}

function renderResultsPanel(results) {
  ensureStyles();
  const panel = ensurePanel();
  const experienceText = formatExperienceText(results);

  panel.querySelector(".jpm-body").innerHTML = `
    <div class="jpm-recommendation">${escapeHtml(results.recommendation)}</div>
    <div class="jpm-score-row">
      ${renderScore("Overall", results.overallScore)}
      ${renderScore("Skills", results.skillScore)}
    </div>
    <div class="jpm-section">
      <div class="jpm-label">Experience</div>
      <div class="jpm-status ${results.experienceMatched ? "match" : "missing"}">
        <span class="jpm-status-dot"></span>
        <span>${results.experienceMatched ? "Matching" : "Not matching"}</span>
      </div>
      <div class="jpm-text">${escapeHtml(experienceText)}</div>
    </div>
    <div class="jpm-section">
      <div class="jpm-label">Required Skills (${results.totalRequired})</div>
      <div class="jpm-tags">${renderTags(results.jobSkills, "neutral")}</div>
    </div>
    ${
      results.otherSkills.length
        ? `<div class="jpm-section">
            <div class="jpm-label">Other Skills Found</div>
            <div class="jpm-tags">${renderTags(results.otherSkills.slice(0, 16), "neutral")}</div>
          </div>`
        : ""
    }
    <div class="jpm-section">
      <div class="jpm-label">Matched Skills</div>
      <div class="jpm-tags">${renderTags(results.matchedSkills, "match")}</div>
    </div>
    <div class="jpm-section">
      <div class="jpm-label">Missing Skills</div>
      <div class="jpm-tags">${renderTags(results.missingSkills.slice(0, 14), "missing")}</div>
    </div>
  `;
}

function formatExperienceText(results) {
  const required = results.requiredExperience;
  if (!required) {
    return `No clear requirement found. You have ${results.candidateYearsOfExperience} years.`;
  }

  const range = required.max == null ? `${required.min}+` : `${required.min}-${required.max}`;
  return `Required: ${range} years (${required.raw}). You have ${results.candidateYearsOfExperience} years.`;
}

function renderError(message) {
  ensureStyles();
  const panel = ensurePanel();
  panel.querySelector(".jpm-body").innerHTML = `
    <div class="jpm-error">${escapeHtml(message)}</div>
  `;
}

function renderScore(label, value) {
  return `
    <div class="jpm-score">
      <div class="jpm-score-label">${label}</div>
      <div class="jpm-score-value">${value}%</div>
      <div class="jpm-bar"><div class="jpm-fill" style="width: ${clamp(value, 0, 100)}%"></div></div>
    </div>
  `;
}

function renderTags(skills, type) {
  if (!skills.length) {
    return `<span class="jpm-empty">None found</span>`;
  }

  return skills
    .map((skill) => `<span class="jpm-tag ${type}">${escapeHtml(skill)}</span>`)
    .join("");
}

function ensurePanel() {
  let panel = document.getElementById(PANEL_ID);
  if (panel) {
    panel.style.display = "block";
    return panel;
  }

  panel = document.createElement("div");
  panel.id = PANEL_ID;
  panel.innerHTML = `
    <div class="jpm-header">
      <div>Job Match</div>
      <button class="jpm-close" type="button" aria-label="Close">&times;</button>
    </div>
    <div class="jpm-body"></div>
  `;
  document.body.appendChild(panel);

  panel.querySelector(".jpm-close").addEventListener("click", () => {
    panel.style.display = "none";
  });
  makePanelDraggable(panel, panel.querySelector(".jpm-header"));

  return panel;
}

function makePanelDraggable(panel, dragHandle) {
  let dragging = false;
  let startX = 0;
  let startY = 0;
  let startLeft = 0;
  let startTop = 0;

  dragHandle.addEventListener("mousedown", (event) => {
    if (event.target.closest("button")) {
      return;
    }

    dragging = true;
    startX = event.clientX;
    startY = event.clientY;
    startLeft = panel.offsetLeft;
    startTop = panel.offsetTop;
    event.preventDefault();
  });

  document.addEventListener("mousemove", (event) => {
    if (!dragging) {
      return;
    }

    panel.style.left = `${Math.max(8, startLeft + event.clientX - startX)}px`;
    panel.style.top = `${Math.max(8, startTop + event.clientY - startY)}px`;
    panel.style.right = "auto";
  });

  document.addEventListener("mouseup", () => {
    dragging = false;
  });
}

function ensureStyles() {
  if (document.getElementById(STYLE_ID)) {
    return;
  }

  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = `
    #${PANEL_ID} {
      position: fixed;
      top: 88px;
      right: 24px;
      width: 380px;
      max-width: calc(100vw - 32px);
      background: #ffffff;
      border: 1px solid #d0d7de;
      border-radius: 8px;
      box-shadow: 0 16px 40px rgba(0, 0, 0, 0.18);
      color: #1f2328;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif;
      font-size: 13px;
      z-index: 2147483647;
      overflow: hidden;
    }
    #${PANEL_ID} .jpm-header {
      height: 46px;
      padding: 0 12px 0 16px;
      background: linear-gradient(135deg, #0a66c2, #004182);
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-weight: 700;
      cursor: move;
      user-select: none;
    }
    #${PANEL_ID} .jpm-close {
      width: 28px;
      height: 28px;
      border: 0;
      border-radius: 4px;
      background: transparent;
      color: #ffffff;
      cursor: pointer;
      font-size: 22px;
      line-height: 1;
    }
    #${PANEL_ID} .jpm-close:hover {
      background: rgba(255, 255, 255, 0.16);
    }
    #${PANEL_ID} .jpm-body {
      padding: 14px;
      max-height: 600px;
      overflow: auto;
      background: linear-gradient(180deg, #ffffff 0%, #f8fbff 100%);
    }
    #${PANEL_ID} .jpm-recommendation {
      padding: 11px 12px;
      margin-bottom: 12px;
      border-radius: 8px;
      background: #ecfdf5;
      border: 1px solid #bbf7d0;
      color: #047857;
      font-weight: 800;
      text-align: center;
      box-shadow: 0 1px 0 rgba(4, 120, 87, 0.08);
    }
    #${PANEL_ID} .jpm-score-row {
      display: grid;
      gap: 10px;
    }
    #${PANEL_ID} .jpm-score {
      border: 1px solid #e5e7eb;
      border-radius: 8px;
      padding: 12px;
      background: #ffffff;
      box-shadow: 0 1px 2px rgba(15, 23, 42, 0.05);
    }
    #${PANEL_ID} .jpm-score-label,
    #${PANEL_ID} .jpm-label {
      font-size: 12px;
      font-weight: 700;
      color: #4b5563;
      margin-bottom: 6px;
    }
    #${PANEL_ID} .jpm-score-value {
      font-size: 22px;
      font-weight: 800;
      color: #0a66c2;
      margin-bottom: 8px;
    }
    #${PANEL_ID} .jpm-bar {
      height: 10px;
      border-radius: 999px;
      background: #e5e7eb;
      overflow: hidden;
    }
    #${PANEL_ID} .jpm-fill {
      height: 100%;
      border-radius: inherit;
      background: linear-gradient(90deg, #0a66c2, #19a974);
    }
    #${PANEL_ID} .jpm-section {
      margin-top: 14px;
      padding-top: 12px;
      border-top: 1px solid #edf2f7;
    }
    #${PANEL_ID} .jpm-status {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      border-radius: 999px;
      padding: 7px 11px;
      margin-bottom: 8px;
      font-size: 12px;
      font-weight: 800;
      letter-spacing: 0;
      box-shadow: 0 1px 2px rgba(15, 23, 42, 0.08);
    }
    #${PANEL_ID} .jpm-status-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: currentColor;
      box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.75);
    }
    #${PANEL_ID} .jpm-status.match {
      background: #dcfce7;
      color: #15803d;
      border: 1px solid #86efac;
    }
    #${PANEL_ID} .jpm-status.missing {
      background: #fee2e2;
      color: #b91c1c;
      border: 1px solid #fca5a5;
    }
    #${PANEL_ID} .jpm-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    #${PANEL_ID} .jpm-tag {
      border-radius: 999px;
      padding: 6px 10px;
      font-size: 12px;
      font-weight: 600;
    }
    #${PANEL_ID} .jpm-tag.match {
      background: #e8f4f8;
      color: #0a66c2;
      border: 1px solid #b0d8f0;
    }
    #${PANEL_ID} .jpm-tag.missing {
      background: #fff1f2;
      color: #be123c;
      border: 1px solid #fecdd3;
    }
    #${PANEL_ID} .jpm-tag.neutral {
      background: #f3f4f6;
      color: #374151;
      border: 1px solid #e5e7eb;
    }
    #${PANEL_ID} .jpm-empty,
    #${PANEL_ID} .jpm-text {
      color: #4b5563;
    }
    #${PANEL_ID} .jpm-loading {
      min-height: 120px;
      display: grid;
      place-items: center;
      gap: 12px;
      color: #0a66c2;
      font-weight: 700;
      text-align: center;
    }
    #${PANEL_ID} .jpm-spinner {
      width: 34px;
      height: 34px;
      border: 4px solid #dbeafe;
      border-top-color: #0a66c2;
      border-radius: 50%;
      animation: jpm-spin 1s linear infinite;
    }
    #${PANEL_ID} .jpm-error {
      color: #b91c1c;
      background: #fee2e2;
      border: 1px solid #fecaca;
      border-radius: 6px;
      padding: 12px;
    }
    @keyframes jpm-spin {
      to { transform: rotate(360deg); }
    }
  `;
  document.documentElement.appendChild(style);
}

function normalizeText(text = "") {
  return String(text)
    .toLowerCase()
    .replace(/\u00a0/g, " ")
    .replace(/[\t\r\n]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function unique(arr) {
  return [...new Set(arr.filter(Boolean))];
}

function clamp(num, min, max) {
  return Math.max(min, Math.min(max, num));
}

function isElementVisible(element) {
  const rect = element.getBoundingClientRect();
  const style = window.getComputedStyle(element);
  return (
    rect.width > 0 &&
    rect.height > 0 &&
    style.visibility !== "hidden" &&
    style.display !== "none"
  );
}

function wait(ms) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

console.log("Content script ready to analyze visible LinkedIn jobs");
