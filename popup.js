const setupScreen = document.getElementById("setupScreen");
const mainScreen = document.getElementById("mainScreen");
const setupForm = document.getElementById("setupForm");
const checkMatchBtn = document.getElementById("checkMatchBtn");
const editProfileBtn = document.getElementById("editProfile");

const userSkillsDisplay = document.getElementById("userSkillsDisplay");
const userExpDisplay = document.getElementById("userExpDisplay");

document.addEventListener("DOMContentLoaded", () => {
  chrome.storage.local.get(["userSkills", "userExperience"], (result) => {
    if (result.userSkills && result.userExperience !== undefined) {
      showMainScreen(result.userSkills, result.userExperience);
    } else {
      showSetupScreen();
    }
  });
});

function showSetupScreen() {
  setupScreen.style.display = "";
  mainScreen.style.display = "";
  setupScreen.classList.remove("hidden");
  mainScreen.classList.add("hidden");
}

function showMainScreen(skills, experience) {
  setupScreen.style.display = "";
  mainScreen.style.display = "";
  setupScreen.classList.add("hidden");
  mainScreen.classList.remove("hidden");

  userSkillsDisplay.textContent = skills.join(", ");
  userExpDisplay.textContent = experience;
}

setupForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const skillsInput = document
    .getElementById("skills")
    .value.split(",")
    .map((s) => s.trim().toLowerCase())
    .filter((s) => s);

  const experienceInput = parseInt(document.getElementById("experience").value);

  if (skillsInput.length === 0) {
    alert("Please enter at least one skill");
    return;
  }

  chrome.storage.local.set(
    {
      userSkills: skillsInput,
      userExperience: experienceInput,
    },
    () => {
      showMainScreen(skillsInput, experienceInput);
      document.getElementById("skills").value = "";
      document.getElementById("experience").value = "";
    },
  );
});

editProfileBtn.addEventListener("click", () => {
  showSetupScreen();

  chrome.storage.local.get(["userSkills", "userExperience"], (result) => {
    document.getElementById("skills").value = (result.userSkills || []).join(
      ", ",
    );
    document.getElementById("experience").value = result.userExperience ?? "";
  });
});

function setAnalyzingState() {
  checkMatchBtn.disabled = true;
  checkMatchBtn.textContent = "Analyzing...";
}

function resetCheckButton() {
  checkMatchBtn.disabled = false;
  checkMatchBtn.textContent = "Analyze";
}

function sendAnalyzeMessage(tabId, profile, callback) {
  chrome.tabs.sendMessage(
    tabId,
    {
      action: "analyzeCurrentJob",
      profile,
    },
    callback,
  );
}

function injectContentScript(tabId, callback) {
  chrome.scripting.executeScript(
    {
      target: { tabId },
      files: ["content.js"],
    },
    callback,
  );
}

function analyzeCurrentTab(tabId, profile, callback) {
  sendAnalyzeMessage(tabId, profile, (response) => {
    if (!chrome.runtime.lastError) {
      callback(response);
      return;
    }

    injectContentScript(tabId, () => {
      if (chrome.runtime.lastError) {
        callback(null);
        return;
      }

      sendAnalyzeMessage(tabId, profile, (injectedResponse) => {
        callback(chrome.runtime.lastError ? null : injectedResponse);
      });
    });
  });
}

checkMatchBtn.addEventListener("click", () => {
  setAnalyzingState();

  chrome.storage.local.get(["userSkills", "userExperience"], (profile) => {
    if (!profile.userSkills || profile.userExperience === undefined) {
      alert("Please setup your profile first.");
      resetCheckButton();
      return;
    }

    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (!tabs || tabs.length === 0) {
        alert(
          "No active tab found. Please make sure you have a LinkedIn page open.",
        );
        resetCheckButton();
        return;
      }

      const activeTab = tabs[0];
      const activeUrl = activeTab.url || "";

      if (!/^https:\/\/(www\.)?linkedin\.com\/jobs\//i.test(activeUrl)) {
        alert("Please open a LinkedIn jobs page first.");
        resetCheckButton();
        return;
      }

      analyzeCurrentTab(
        activeTab.id,
        {
          skills: profile.userSkills,
          experience: profile.userExperience,
        },
        (response) => {
          if (!response || !response.success) {
            alert(
              response?.error ||
                "Could not analyze this page. Open a LinkedIn job with the About the job section visible.",
            );
          }

          resetCheckButton();
        },
      );
    });
  });
});
