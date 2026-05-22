# Matching Algorithm Documentation

## Overview

The extension uses a **keyword-based matching algorithm** to compare your profile with job descriptions.

## Algorithm Components

### 1. Skills Matching (70% weight in overall score)

**Process:**

```
For each skill in your profile:
  - Convert to lowercase
  - Search for it in job description text
  - If found → Add to "Matched Skills"
  - If not found → Not counted

Skills Match % = (Matched Skills Count / Total Your Skills) × 100
```

**Example:**

- Your skills: JavaScript, React, Python, AWS, Docker (5 total)
- Job description contains: JavaScript, React, Docker (3 found)
- Skills Match = (3/5) × 100 = **60%**

### 2. Experience Matching (30% weight in overall score)

**Step 1: Extract Required Experience**
The algorithm looks for patterns like:

- "5 years of experience"
- "3-5 years of experience"
- "experience: 10 years"
- "minimum 2 years"

**Step 2: Calculate Experience Match %**

```
If your experience is within required range → 100%
If your experience is below required range → 100% - (shortage × 15%)
If your experience exceeds requirement → 100% (over-qualified is acceptable)
```

**Example:**

- Job requires: 3-5 years
- You have: 2 years
- Shortfall: 1 year
- Match = 100% - (1 × 15%) = **85%**

### 3. Overall Match Calculation

```
Overall Match % = (Skills Match % × 0.7) + (Experience Match % × 0.3)
```

**Example:**

- Skills Match: 60%
- Experience Match: 85%
- Overall = (60 × 0.7) + (85 × 0.3) = 42 + 25.5 = **67.5%**
- Rounded: **68%**

---

## Skill Recognition

The extension recognizes 100+ skills in these categories:

### Programming Languages

JavaScript, Python, Java, C#, C++, Go, Rust, PHP, Swift, Kotlin, TypeScript, etc.

### Frontend Frameworks

React, Angular, Vue, HTML5, CSS, Sass, Webpack, Gulp, Babel, etc.

### Backend Frameworks

Node.js, Express, Django, Flask, Spring, ASP.NET, Ruby on Rails, etc.

### Databases

SQL, MySQL, PostgreSQL, MongoDB, Redis, Elasticsearch, Cassandra, etc.

### Cloud & DevOps

AWS, Azure, GCP, Docker, Kubernetes, Jenkins, CI/CD, Git, GitHub, GitLab, etc.

### Other Skills

REST APIs, GraphQL, OAuth, JWT, Microservices, TDD, BDD, Agile, Scrum, etc.

---

## How Experience Extraction Works

The algorithm searches for common patterns:

1. **"X years of experience"**
   - Pattern: `(\d+)\s+years?\s+of\s+experience`
   - Example: "5 years of experience" → Extracted: 5
   - Range: 5 to 10 years (assumed)

2. **"X-Y years of experience"**
   - Pattern: `(\d+)\s*-\s*(\d+)\s+years?\s+of\s+experience`
   - Example: "3-5 years of experience" → Extracted: 3-5
   - Range: 3 to 5 years (exact)

3. **"X years minimum/required"**
   - Pattern: `(\d+)\s+years?\s+(?:minimum|required)`
   - Example: "2 years minimum" → Extracted: 2
   - Range: 2 to 7 years (assumed)

4. **"experience: X years"**
   - Pattern: `experience:\s*(\d+)\s*years?`
   - Example: "experience: 10 years" → Extracted: 10
   - Range: 10 to 15 years (assumed)

---

## Why Keyword Matching?

✅ **Advantages:**

- Fast and real-time results
- Works on any job description
- No AI/API calls needed (privacy)
- Consistent and predictable
- Works offline

⚠️ **Limitations:**

- May miss synonyms (e.g., "JS" vs "JavaScript")
- Needs exact skill names to work
- Can't understand context nuances
- Compound skills might be split

---

## Best Practices for Best Results

### For Skills:

1. ✅ Use standard skill names (not abbreviations)
   - Good: "JavaScript" or "Python"
   - Avoid: "JS", "Py"

2. ✅ Be specific about frameworks
   - Good: "React", "Express", "Django"
   - Avoid: "Web Development", "Backend"

3. ✅ Include both technical and soft skills
   - Good: "JavaScript, Communication, Leadership"
   - Not needed: "Computer Science" (too generic)

### For Experience:

- Enter your actual years of professional experience
- The algorithm understands both exact years and ranges

---

## Algorithm Examples

### Example 1: Perfect Match

```
Your Profile:
- Skills: JavaScript, React, Node.js, MongoDB, Git (5 skills)
- Experience: 5 years

Job Description:
- Requires: JavaScript, React, Node.js, REST APIs
- Experience: 3-5 years

Results:
- Matched Skills: JavaScript, React, Node.js (3 out of 5 = 60%)
- Experience Match: 5 years is in range 3-5 (100%)
- Overall: (60 × 0.7) + (100 × 0.3) = 42 + 30 = 72%
```

### Example 2: Under-Qualified

```
Your Profile:
- Skills: JavaScript, HTML, CSS (3 skills)
- Experience: 1 year

Job Description:
- Requires: JavaScript, React, Python, AWS, Docker
- Experience: 5 years

Results:
- Matched Skills: JavaScript (1 out of 3 = 33%)
- Experience Match: Below by 4 years (100% - 60% = 40%)
- Overall: (33 × 0.7) + (40 × 0.3) = 23 + 12 = 35%
```

### Example 3: Over-Qualified

```
Your Profile:
- Skills: Java, Python, Go, Rust, AWS, Docker, Kubernetes (7 skills)
- Experience: 10 years

Job Description:
- Requires: Python, basic DevOps
- Experience: 2-3 years

Results:
- Matched Skills: Python (1 out of 7 = 14%)
- Experience Match: Over-qualified (100%)
- Overall: (14 × 0.7) + (100 × 0.3) = 10 + 30 = 40%
```

---

## Future Improvements (Possible)

- Synonyms recognition (JS → JavaScript)
- Skill category matching (any database skill)
- Weighted importance (required vs nice-to-have)
- Natural language processing for better extraction
- Machine learning for smarter matching

---

## Technical Details

**Language:** JavaScript (runs in browser)
**Execution:** Real-time on button click
**Processing:** Synchronous (fast, < 1 second)
**Data Retention:** Results not stored, only displayed
**Privacy:** All processing local to your device

---

**Last Updated:** May 2026
**Version:** 1.0.0
