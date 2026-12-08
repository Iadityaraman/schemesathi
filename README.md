# SchemeSathi — Voice-First Indian Government Scheme Discovery

**SchemeSathi** is a voice-first, bilingual (**English + हिंदी**) web application that helps Indian citizens discover central government welfare schemes they are eligible for, track required documents, and calculate total household benefits.

Built for **WebNova 2026** with zero build steps — open `index.html` directly in any modern browser.

## Key Features
- **7-Step Smart Eligibility Wizard**: Evaluates age, state, annual income, occupation, social category, gender, and special conditions against **28 real Central Government schemes** (PM-KISAN, Ayushman Bharat, PMUY, PMAY, Mudra, PM Vishwakarma, NSP Scholarships, PM Surya Ghar, and more).
- **Voice-First (Web Speech API)**: Speak answers naturally in English (`en-IN`) or Hindi (`hi-IN`) and listen to questions aloud.
- **SchemeSathi AI Sahayak**: Bilingual chat assistant that explains any scheme in simple words — works 100% offline with smart contextual responses, plus an optional OpenAI/Gemini API key field.
- **Document Checklist Tracker**: Interactive per-scheme checklists with `localStorage` persistence and readiness percentage.
- **Impact Dashboard (Chart.js)**: Visualizes annual/cover benefit value unlocked, 5-year cumulative impact, category breakdown, and top schemes.
- **Shareable Result Card**: Export your personalized eligibility card as a PNG (`html2canvas`), Print/Save as PDF, or copy summary.
- **Accessible & Responsive**: High-contrast Dark/Light themes, ARIA landmarks & live regions, keyboard navigation, and mobile-first glassmorphism UI.

## Folder Structure
```text
schemesathi/
├── index.html
├── README.md
├── LICENSE
├── .gitignore
├── assets/
│   ├── logo.svg
│   └── favicon.svg
├── css/
│   ├── styles.css
│   └── components.css
├── data/
│   ├── schemes.json
│   └── schemes-data.js
└── js/
    ├── i18n.js
    ├── engine.js
    ├── voice.js
    ├── chat.js
    ├── dashboard.js
    ├── export.js
    └── app.js
```

## Quick Start
1. Clone or unzip the repository.
2. Double-click `index.html` (works even over `file://`) or serve with any static server (`npx serve .` or `python3 -m http.server 8080`).

## Tech Stack
- **Frontend**: Pure HTML5, CSS3 (Glassmorphism, Custom Properties, Dark/Light Themes), Vanilla JavaScript (ES6+)
- **Voice I/O**: Web Speech API (`SpeechRecognition` + `SpeechSynthesis` in `en-IN` and `hi-IN`)
- **Charts & Export**: Chart.js v4.4.4, html2canvas v1.4.1
- **Storage**: Browser `localStorage` (100% client-side privacy)

## Screenshots
- ![Hero & Quick Demo Profiles](assets/screenshots/hero-placeholder.png) *(Placeholder: Hero & Quick Demo Profiles)*
- ![Bilingual Eligibility Wizard](assets/screenshots/wizard-placeholder.png) *(Placeholder: 7-Step Voice-First Wizard)*
- ![Impact Dashboard](assets/screenshots/dashboard-placeholder.png) *(Placeholder: Chart.js Impact Dashboard)*

## Live Demo & License
- **Live Demo (GitHub Pages)**: https://iadityaraman.github.io/schemesathi/
- **License**: [MIT License](LICENSE)
