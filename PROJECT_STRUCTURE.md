# 📦 Project Structure - LinkedIn Job Profile Matcher

## Directory: `d:\jobprofilematch\`

### Core Extension Files

#### 1. **manifest.json**

- Chrome extension configuration file
- Defines permissions, content scripts, and extension metadata
- Links popup, content script, and permissions needed

#### 2. **popup.html**

- User interface for the extension popup
- Two main screens:
  - **Setup Screen**: First-time user profile creation
  - **Main Screen**: Check matching interface
- Displays results with progress bars and skill lists

#### 3. **popup.css**

- Styling for the popup interface
- Responsive design with LinkedIn color scheme (blue #0a66c2)
- Progress bars, buttons, form elements styling
- Mobile-friendly popup layout

#### 4. **popup.js**

- Main JavaScript logic for the popup
- Handles:
  - User profile setup (save/edit)
  - LocalStorage management
  - Message passing to content script
  - Matching algorithm execution
  - Results display and formatting
- **Key Functions:**
  - `setupMainScreen()` - Show profile interface
  - `calculateMatching()` - Core matching algorithm
  - `extractExperienceRequirement()` - Parse job requirements
  - `extractSkillsFromJobDescription()` - Find skills in text
  - `displayResults()` - Format and show results

#### 5. **content.js**

- Content script that runs on LinkedIn pages
- Extracts job description from LinkedIn DOM
- Communicates with popup via Chrome messaging API
- Handles page analysis when user clicks "Check Matching"

#### 6. **images/** (Directory)

- Placeholder for extension icons
- 16px, 48px, and 128px versions needed
- Currently empty (extension works without icons)

---

### Documentation Files

#### 7. **README.md**

- Complete user guide and feature overview
- How to install and use the extension
- Supported skills list
- Troubleshooting guide
- Privacy information

#### 8. **INSTALLATION.md**

- Step-by-step installation instructions
- Developer Mode enablement guide
- Quick start walkthrough
- Detailed troubleshooting
- Non-technical, user-friendly format

#### 9. **ALGORITHM.md**

- Technical documentation of matching algorithm
- Skills matching calculation (70% weight)
- Experience matching calculation (30% weight)
- Overall score formula
- Examples and best practices
- Experience extraction patterns

#### 10. **PROJECT_STRUCTURE.md** (This File)

- Overview of all files and their purposes
- File descriptions and relationships

---

## How Files Work Together

```
User clicks extension icon
    ↓
popup.html loads with popup.css styling
    ↓
popup.js initializes
    ├─→ Check localStorage for saved profile
    ├─→ If no profile: Show setupScreen
    └─→ If profile exists: Show mainScreen

User clicks "Check Matching"
    ↓
popup.js sends message to content.js
    ↓
content.js (running on LinkedIn page)
    ├─→ Extracts job description from DOM
    └─→ Returns text to popup.js

popup.js receives job description
    ↓
popup.js calls calculateMatching()
    ├─→ calculateMatching() calls:
    │   ├─ extractExperienceRequirement()
    │   └─ extractSkillsFromJobDescription()
    ├─→ Compares user skills with job skills
    ├─→ Calculates percentages
    └─→ Returns results object

popup.js calls displayResults()
    ↓
Results shown in popup.html (resultsScreen)
```

---

## File Interactions

| File          | Interacts With                     | Purpose                     |
| ------------- | ---------------------------------- | --------------------------- |
| manifest.json | All                                | Configuration & permissions |
| popup.html    | popup.js, popup.css                | UI Structure                |
| popup.css     | popup.html                         | Styling                     |
| popup.js      | popup.html, content.js, Chrome API | Logic & coordination        |
| content.js    | popup.js, LinkedIn DOM             | Data extraction             |

---

## Data Flow

```
1. Setup Phase:
   User Input → popup.js → LocalStorage ✓

2. Check Matching Phase:
   popup.js → content.js → LinkedIn page
         ↓
   content.js → popup.js → calculateMatching()
         ↓
   Results → displayResults() → popup.html display

3. Persistent Data:
   Chrome LocalStorage (never leaves device)
```

---

## Matching Algorithm Components

Located in: **popup.js**

### Functions:

- `calculateMatching(userSkills, userExperience, jobDescription)`
  - Main orchestrator function
  - Calls helper functions
  - Returns results object

- `extractExperienceRequirement(jobDescription)`
  - Regex-based pattern matching
  - Extracts min/max years from text
  - Returns {min, max} object

- `extractSkillsFromJobDescription(jobDescription)`
  - Searches 100+ common skills
  - Case-insensitive matching
  - Returns array of found skills

- `calculateExperiencePercentage(userExp, required)`
  - Compares user experience with requirements
  - Handles under/over-qualified scenarios
  - Returns 0-100 percentage

### Weighting:

- Skills Match: 70%
- Experience Match: 30%
- Formula: `(skillsMatch × 0.7) + (experienceMatch × 0.3)`

---

## Skills Database

Hardcoded in: **popup.js** (line ~150)

**Categories:**

- Programming Languages (10+)
- Frontend Frameworks (10+)
- Backend Frameworks (10+)
- Databases (10+)
- Cloud & DevOps (15+)
- APIs & Concepts (15+)
- Tools & Methodologies (20+)

**Total: 100+ recognized skills**

---

## Storage & Privacy

**Storage Location:** Chrome LocalStorage

- `userSkills` - Array of user's skills
- `userExperience` - Number of years

**Data Security:**

- Stored only in user's local Chrome profile
- Not synced to Google account
- Not sent to external servers
- Not tracked or logged
- Cleared only if user clears browser data

---

## Permissions Used

In **manifest.json**:

- `storage` - Access LocalStorage
- `scripting` - Run content script on LinkedIn
- `activeTab` - Get current tab information

**Host Permissions:**

- `https://www.linkedin.com/jobs/*` - Read LinkedIn job pages

---

## How to Load Extension

1. Navigate to: `chrome://extensions/`
2. Enable "Developer mode"
3. Click "Load unpacked"
4. Select: `d:\jobprofilematch\`
5. Extension appears in toolbar

---

## Future Enhancements

Possible additions without changing core algorithm:

- [ ] Add actual icon images (16, 48, 128 px)
- [ ] Export results as PDF
- [ ] Save job matches history
- [ ] Add skill recommendations
- [ ] Support for Indeed, Glassdoor, etc.
- [ ] Dark mode
- [ ] Multiple profiles

---

## Version Information

**Current Version:** 1.0.0
**Release Date:** May 2026
**Manifest Version:** 3 (MV3 - Latest Chrome Standard)
**Minimum Chrome Version:** 88+

---

**Built with:** HTML, CSS, JavaScript
**Size:** ~50 KB (uncompressed)
**Performance:** < 1 second per analysis
**Browser:** Chrome 88+

---

Last updated: May 22, 2026
