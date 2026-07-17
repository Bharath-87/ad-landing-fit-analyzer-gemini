# 🚀 Ad Landing Page Fit Analyzer

> **An AI-powered web application that evaluates whether a landing page truly delivers on an advertisement's promise.**

Built using **Next.js**, **Google Gemini AI**, **TypeScript**, and **Tailwind CSS**, this application analyzes the relationship between an advertisement and its landing page, then generates an intelligent conversion optimization report with actionable recommendations.

---

## 🌟 Project Overview

Every day, businesses spend thousands of dollars on advertisements.

But...

👉 What happens if the landing page doesn't match what the advertisement promised?

Visitors leave.

Conversions drop.

Advertising money gets wasted.

This project solves that problem by using **Google Gemini AI** to compare an advertisement with its landing page and automatically generate a detailed conversion analysis.

---

# ✨ Features

✅ Analyze advertisement copy

✅ Upload advertisement screenshots (Vision AI)

✅ Extract landing page content automatically

✅ AI-powered message consistency analysis

✅ Landing Page Fit Score

✅ Trust Signal Analysis

✅ CTA (Call-to-Action) Alignment

✅ Identify conversion gaps

✅ Prioritized optimization recommendations

✅ AI-generated hero section rewrite

✅ Responsive modern UI

---

# 📸 Demo

> Add screenshots here before submission.

### Home Page

```
Screenshot Here
```

### Analysis Result

```
Screenshot Here
```

---

# 🧠 How It Works

```
          Advertisement
      (Text / Screenshot)
                │
                ▼
       Landing Page URL
                │
                ▼
────────────────────────────────────
        Next.js Backend API
────────────────────────────────────
                │
                ▼
      Extract Landing Page
      • Headings
      • Paragraphs
      • Buttons
      • Metadata
                │
                ▼
     Google Gemini AI
        analyzes both
                │
                ▼
 Structured JSON Report
                │
                ▼
 Beautiful Interactive UI
```

---

# 🎯 AI Capabilities

The application uses **Google Gemini** as an intelligent marketing analyst.

Instead of comparing simple keywords, Gemini understands:

- Marketing intent
- Product messaging
- Customer promises
- Conversion psychology
- CTA consistency
- Trust signals
- Landing page relevance

The AI returns a structured report instead of plain text.

---

# 📊 Output Includes

### ⭐ Landing Page Fit Score

Overall compatibility between the advertisement and landing page.

---

### 📄 Executive Summary

Quick explanation of the analysis.

---

### ✅ What's Working

Highlights the strengths of the landing page.

---

### ❌ Gaps to Close

Identifies missing information and conversion blockers.

---

### 💡 Prioritized Recommendations

Actionable suggestions to improve conversions.

---

### ✍ Copy-ready Hero Section

AI generates:

- Better headline
- Better subheading
- Better CTA

Ready to copy directly into the landing page.

---

# 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| Next.js | Full Stack Framework |
| React | User Interface |
| TypeScript | Type Safety |
| Tailwind CSS | Styling |
| Google Gemini API | AI Analysis |
| @google/genai | Gemini SDK |
| Cheerio | HTML Parsing |
| Zod | Output Validation |

---

# 📁 Project Structure

```
app/
│
├── api/
│   └── analyze/
│       └── route.ts
│
├── page.tsx
│
components/
│   └── analyzer.tsx
│
lib/
│   ├── extract.ts
│   ├── prompts.ts
│   └── types.ts
│
.env.example
README.md
```

---

# ⚙ Installation

Clone the repository

```bash
git clone https://github.com/Bharath-87/ad-landing-fit-analyzer-gemini.git
```

Move into the project

```bash
cd ad-landing-fit-analyzer-gemini
```

Install dependencies

```bash
npm install
```

Create environment file

```bash
copy .env.example .env.local
```

Add your Gemini API key

```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
GEMINI_MODEL=models/gemini-flash-latest
```

Run the application

```bash
npm run dev
```

Visit

```
http://localhost:3000
```

---

# 🔐 Environment Variables

| Variable | Description |
|-----------|-------------|
| GEMINI_API_KEY | Google Gemini API Key |
| GEMINI_MODEL | Gemini model name |
| LANDING_PAGE_TIMEOUT_MS | Request timeout |

---

# 🚀 Deployment

Deploy easily on **Vercel**

1. Push project to GitHub

2. Import repository into Vercel

3. Add

```
GEMINI_API_KEY
```

inside Environment Variables.

Deploy.

No database required.

---

# 💡 Future Enhancements

- User Authentication
- Report History
- PDF Export
- Shareable Reports
- Playwright Rendering
- A/B Testing Suggestions
- AI-generated Landing Pages
- Analytics Dashboard

---

# 📚 What I Learned

While building this project, I gained practical experience with:

- Integrating Google Gemini AI
- Prompt Engineering
- AI-powered Web Applications
- Next.js API Routes
- React State Management
- TypeScript
- REST APIs
- HTML Content Extraction
- JSON Validation using Zod
- Error Handling
- Environment Variables
- Deploying AI Applications

---

# 👨‍💻 Author

**Bharath Kusetty**

GitHub

https://github.com/Bharath-87

---

⭐ If you found this project useful, consider giving it a star!
