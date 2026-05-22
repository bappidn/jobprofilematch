# LinkedIn Job Profile Matcher

A Chrome extension that analyzes the visible LinkedIn job details and shows how well the job matches your saved skills and experience.

The result appears directly on the LinkedIn page in a draggable panel. Your profile data stays in Chrome local storage.

## Features

- Save your skills and years of experience once.
- Analyze the currently open LinkedIn jobs page.
- Reads the `About the job` section only.
- Clicks `More` only when that control exists inside `About the job`.
- Shows results in a draggable in-page panel.
- Calculates overall match and skill match.
- Shows experience as `Matching` or `Not matching`.
- Detects required skills, matched skills, missing skills, and other skills found.
- Uses a 293-skill dictionary with aliases for common market terms.
- Works locally without external APIs or servers.

## How It Works

1. You enter your skills and experience in the extension popup.
2. You open a LinkedIn job page yourself.
3. You click `Analyze`.
4. The extension reads the visible `About the job` section.
5. If `About the job` has a collapsed `More` button, the extension expands it.
6. It extracts skills and experience requirements.
7. It compares them with your saved profile.
8. A draggable `Job Match` panel appears on the LinkedIn page.

## Installation

1. Open Chrome.
2. Go to `chrome://extensions/`.
3. Turn on `Developer mode`.
4. Click `Load unpacked`.
5. Select this project folder: `jobprofilematch`.
6. Pin the extension from the Chrome toolbar if you want quick access.

After changing extension files, click `Reload` on the extension card in `chrome://extensions/`, then refresh LinkedIn.

## Usage

### 1. Set Up Profile

1. Click the extension icon.
2. Enter skills separated by commas.
3. Enter years of experience.
4. Click `Save Profile`.

Example skills:

```text
React.js, React Native, Next.js, TypeScript, JavaScript ES6, Redux Toolkit, Node.js, Express.js, MongoDB, REST API development, OpenAI API
```

### 2. Analyze A Job

1. Open LinkedIn.
2. Open or select a job so the `About the job` section is visible.
3. Click the extension icon.
4. Click `Analyze`.
5. Review the draggable result panel on the page.

## Result Panel

The panel shows:

- `Overall`: combined match score.
- `Skills`: required-skill match score.
- `Experience`: `Matching` in green or `Not matching` in red.
- `Required Skills`: skills used for scoring.
- `Other Skills Found`: extra skills found in the job text but not used as required-skill penalties.
- `Matched Skills`: required skills found in your profile.
- `Missing Skills`: required skills not found in your profile.

You can drag the blue panel header anywhere on the page and close it with `x`.

## Matching Logic

### Text Extraction

The extension targets the LinkedIn `About the job` section. It does not click random `More` buttons elsewhere on the page.

If a job has a section like `Required Skills`, the extension prioritizes that section for skill scoring.

If no explicit `Required Skills` section exists, it falls back to sections such as:

- `Requirements`
- `Skills and Expertise`
- `Qualifications`
- `What you will need`
- `Must have`

### Skill Matching

The extension uses a broad dictionary of 293 skills and normalizes aliases before comparing.

Examples:

- `react.js`, `reactjs`, `react native` -> `react`
- `javascript es6`, `es6`, `js` -> `javascript`
- `rest api`, `restful api`, `restful apis` -> `rest`
- `nodejs`, `node js` -> `node.js`
- `nextjs`, `next js` -> `next.js`
- `k8s` -> `kubernetes`
- `postgres` -> `postgresql`
- `mongo db` -> `mongodb`
- `github actions`, `gitlab ci`, `circleci` -> `ci/cd`
- `machine learning`, `deep learning` -> `ml`
- `ai/ml`, `generative ai` -> `ai`

### Experience Matching

The extension detects formats like:

- `4-7 years`
- `4 to 7 years`
- `4+ years`
- `minimum 4 years`
- `6 to 8 years of experience`

Experience is shown as:

- `Matching` if your years meet the minimum requirement.
- `Not matching` if your years are below the minimum requirement.

The UI does not show an experience percentage, but the overall score still uses experience internally.

### Overall Score

The score uses:

- 70% skill score
- 30% experience score

Recommendations:

- `Highly Recommended`: 80+
- `Good Match`: 60-79
- `Possible Match`: 40-59
- `Low Match`: below 40

## Privacy

All data stays local.

- Profile data is stored in `chrome.storage.local`.
- No job data is sent to a server.
- No external API is used.
- No tracking or analytics are included.

## Files

- `manifest.json`: Chrome extension metadata and permissions.
- `popup.html`: Extension popup UI.
- `popup.js`: Profile save/edit and Analyze button logic.
- `popup.css`: Shared popup/result styling.
- `content.js`: LinkedIn page analyzer and draggable result panel.
- `images/`: Image assets for the extension, such as screenshots, UI references, or icons. The current image is `images/image.png`.
- `results.html` and `results.js`: Legacy result-window files from the older flow.

## Images

Put extension-related images inside the `images` folder.

Current image:

```text
images/image.png
```

You can use this folder for:

- README screenshots
- extension icons
- UI reference images
- future popup/result panel assets

If you want `images/image.png` to become the Chrome toolbar icon, add icon sizes such as `16x16`, `48x48`, and `128x128`, then reference them from `manifest.json`.

## Troubleshooting

### Analyze does nothing

- Reload the extension in `chrome://extensions/`.
- Refresh the LinkedIn page.
- Make sure the current tab URL starts with `linkedin.com/jobs/`.

### It cannot find the job text

- Open or select a job so `About the job` is visible.
- Wait for LinkedIn to finish loading.
- Try refreshing LinkedIn and clicking `Analyze` again.

### Scores look too low

- Edit your profile and add specific skills you have.
- Include common aliases in your profile if useful, such as `React.js`, `JavaScript ES6`, `REST API`, `Redux Toolkit`.
- Remember that optional or good-to-have skills are shown separately when possible.

### New changes are not visible

1. Go to `chrome://extensions/`.
2. Click `Reload` on this extension.
3. Refresh LinkedIn.
4. Try `Analyze` again.

## Current Version

`1.0.0`
