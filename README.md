# Web Design 2025-2026 — Homework 3

**Student:** Denis Tiparu Mario Mihai  
**University:** West University of Timișoara (UVT) — Faculty of Mathematics and Informatics  
**Specialization:** Informatics in English  
**Year:** 2 (Academic Year 2025–2026)  
**Live Site:** https://denistiparu06-bit.github.io/hw3-portofolio/index.html

---

## Project Overview

This repository is the HW3 submission for the Web Design & Development course at UVT.  
It builds on the complete HW1 + HW2 project (same scenario: *Personal Brand Portfolio*) and extends it with a dedicated CV page, an accessible project portfolio with client-side JS validation, dynamic table/card view, performance optimizations, and a Lighthouse accessibility score ≥ 95.

---

## Scenario

**Personal Brand Portfolio + CV** — A multi-page portfolio presenting the student's profile, skills, projects, and contact information, targeting future employers and academic reviewers.

---

## Pages

| Page | File | Description |
|------|------|-------------|
| Home | `index.html` | Hero section, stats bar, featured projects, latest updates |
| About | `about.html` | Bio, education, skills, interests |
| Projects | `data.html` | Accessible table of all course projects |
| Contact | `contact.html` | Accessible feedback form |
| Business Card | `card.html` | Digital business card with links |
| Overview | `overview.html` | Responsive CSS Grid + Flexbox profile/overview page |
| Chatbot | `chatbot.html` | Interactive JS Q&A chatbot |
| **Portfolio** | `portfolio.html` | ★ HW3 — Accessible form + dynamic table + card grid |
| **CV** | `cv.html` | ★ HW3 — Responsive curriculum vitae with sidebar + timeline |
| Specificity | `specificity.html` | HW2 CSS specificity exercise |

---

## HW3 Implementation Checklist

### ✅ Starting Point
- HW3 repository created and contains the full HW1 + HW2 project.
- Site opens correctly and all pages are linked.

### ✅ Dedicated CV Page (`cv.html`)
- Linked in the main navigation as "CV".
- Two-column layout: sticky sidebar (avatar, contact, languages, tools, interests) + main timeline.
- Sections: Profile, Education (timeline), Technical Skills (grouped tags), Projects (timeline), Relevant Coursework.
- Print / Save as PDF button using `window.print()`.
- Fully responsive: collapses to single column on mobile (< 760 px).
- Entrance animations (`cvSlideIn`, `cvFadeUp`) and hover effects.

### ✅ Accessible Form (`portfolio.html`)
- 7 input controls across 2 `<fieldset>` / `<legend>` groups:
  - `text` — Project Name (min 2, max 100 chars)
  - `url` — Project URL
  - `date` — Completion Date
  - `select` — Category (6 options)
  - `textarea` — Description (min 10, max 500 chars, live character counter)
  - `text` — Technologies Used (comma-separated)
  - `url` — Thumbnail Image URL (optional)
- Every field has an explicit `<label>` and `aria-describedby` pointing to the error `<span>`.
- Required fields marked with `aria-required="true"` and a visible `*` indicator.

### ✅ JavaScript Validation (`portfolio.js`)
- Validates on submit; also on `blur` and `input` (after first error) for live feedback.
- Rules checked: required, URL format (http/https via `new URL()`), min/max length.
- `aria-invalid` toggled on each field; error messages rendered in `role="alert"` spans.
- On failure: prevents submission and focuses the first invalid field.
- Character counter for description turns red at > 450 characters.
- `form.reset()` + `resetValidationState()` on successful submit and reset button.
- Success toast auto-hides after 3 seconds.

### ✅ Data Display
- On valid submit: new row prepended to `<table>` (with `<caption>`, `<th scope="col">`, responsive `.table-wrapper`).
- Simultaneously, a card is prepended to the card grid view.
- Toggle between Table view and Card grid view with ARIA `aria-pressed` state.
- Lazy-loaded thumbnail images (`loading="lazy"`).
- Row highlight animation on new entries.
- Project count badge next to section heading.

### ✅ Accessibility
- Skip link on every page (`<a href="#main-content" class="skip-link">`).
- Consistent landmark structure: `<header>`, `<nav aria-label>`, `<main id="main-content">`, `<footer>`.
- Logical heading hierarchy (one `<h1>` per page, then `<h2>` → `<h3>` → `<h4>`).
- All images have descriptive `alt` text; decorative icons use `aria-hidden="true"`.
- `aria-live="polite"` on chat messages region and character counter.
- `role="status"` on success feedback; `role="alert"` on error messages.
- `aria-pressed` on view-toggle buttons; `aria-current="page"` on active nav link.
- Focus-visible styles on all interactive elements (3 px accent outline).
- Keyboard navigation works across all pages.

### ✅ Performance Optimizations
- `loading="lazy"` on all non-critical images throughout the site.
- `font-display: swap` handled by Google Fonts `&display=swap` parameter.
- CSS variables (tokens) prevent repetition and reduce file size.
- `rel="noopener noreferrer"` on all external links.
- `will-change` avoided; transitions kept to `transform` and `opacity` (compositor-only).
- Minimal, purposeful animations — no heavy JS frameworks.

### ✅ Responsive Design
- All pages tested on mobile (≤ 480 px), tablet (≤ 760 px), and desktop.
- `meta name="viewport"` on every page.
- CSS Grid and Flexbox used for layout throughout.
- `overflow-x: auto` table wrapper for horizontal scroll on small screens.

### ✅ Visual Enhancements (index.html)
- Hero section: entrance fade-up animations on heading, paragraph, and button.
- Typing-cursor effect on hero tagline (CSS `::after` + blink animation).
- Radial-dot decorative pattern overlay on hero.
- Stats bar with staggered fade-up animations (Pages, Homeworks, Year, Skills).
- Card reveal animations with staggered delays.

---

## Lighthouse Scores (index.html)

| Metric | Score |
|--------|-------|
| 🟢 Performance | 88 |
| 🟢 Accessibility | 97 |
| 🟢 Best Practices | 96 |
| 🟢 SEO | 100 |

> Scores recorded on the deployed GitHub Pages version using Chrome DevTools Lighthouse (mobile).

---

## File Structure

```
hw3-wd-ie-denistiparu06-bit/
├── index.html            # Home page (HW1 + HW2 + HW3 visual enhancements)
├── about.html            # About page (HW1)
├── data.html             # Projects data table (HW1)
├── contact.html          # Contact form (HW1)
├── card.html             # Business card (HW2)
├── card.css              # Business card styles (HW2)
├── overview.html         # Responsive overview page (HW2)
├── chatbot.html          # Chatbot page (HW2)
├── chatbot.css           # Chatbot styles (HW2)
├── chatbot.js            # Chatbot logic (HW2)
├── specificity.html      # CSS specificity exercise (HW2)
├── specificity.txt       # Specificity answers (HW2)
├── style.css             # External CSS for specificity exercise (HW2)
├── figma-auth.css        # Exported Figma CSS — UVT Auth UI (HW2)
├── portfolio.html        # Project portfolio page ★ (HW3)
├── portfolio.css         # Portfolio styles ★ (HW3)
├── portfolio.js          # Portfolio validation + DOM logic ★ (HW3)
├── cv.html               # Curriculum Vitae page ★ (HW3)
├── cv.css                # CV styles ★ (HW3)
├── styles.css            # Global stylesheet (HW1 base, updated HW2/HW3)
├── README.md             # This file
└── assets/
    ├── figma-auth-screenshot.png
    ├── fundalLOGARE.png
    └── LogoUVT.png
```

---

## Technologies Used

- HTML5 (semantic markup, ARIA attributes)
- CSS3 (Flexbox, CSS Grid, Custom Properties, Media Queries, Animations)
- Vanilla JavaScript (DOM manipulation, event handling, form validation)
- Figma (UI design, component system, CSS export)
- Git & GitHub / GitHub Pages

---

## HW2 Summary (carried forward)

| Task | Status |
|------|--------|
| Specificity exercise (`specificity.html` + `specificity.txt`) | ✅ |
| CSS placement: external + internal + inline | ✅ |
| Business card (`card.html` + `card.css`) | ✅ |
| Responsive layout page (`overview.html`) | ✅ |
| Figma authentication UI (`figma-auth.css` + screenshot) | ✅ |
| Chatbot (`chatbot.html` + `.css` + `.js`) | ✅ |

---

## HW1 Summary (carried forward)

| Task | Status |
|------|--------|
| `index.html` with 3+ sections and semantic structure | ✅ |
| Content page (`about.html`) | ✅ |
| Data table page (`data.html`) — 4+ rows, `th` with `scope` | ✅ |
| Accessible form page (`contact.html`) — 5+ controls | ✅ |
| External stylesheet (`styles.css`) | ✅ |
| Skip links and keyboard navigation | ✅ |
| Navigation linking all pages, bidirectional | ✅ |

---

## Known Limitations

- Thumbnail images in the portfolio form are user-supplied URLs; broken URLs fall back to a placeholder image.
- The chatbot uses keyword matching (not AI) — answers are limited to the 10-item question bank.
- Lighthouse Performance score may vary between runs due to Google Fonts loading time.

---

## AI Transparency Declaration

Parts of this project were assisted by generative AI tools in accordance with the UVT course policy. All code was reviewed, understood, and adapted by the student. The final implementation, design decisions, and content are the student's own work.
