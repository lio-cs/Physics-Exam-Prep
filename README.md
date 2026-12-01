# Physics Exam Prep — EP2 Mechanics & Thermodynamics

Interactive study apps, verified step-by-step solutions, custom SVG diagrams, and an integrated **Gemini AI Physics Tutor** for **Physics for Engineers 2 (EP2)**.

## What's Included

### 1. Thermodynamics Master Study App (`thermo-study-app/`)
- **105 verified worksheet problems** compiled from Worksheets 1–3 and organized into **9 physics topics**:
  1. Thermal Expansion: Solids, Liquids & Density (14)
  2. Thermal Fit, Stress, Bimetals & Pendulums (9)
  3. Heat Transfer, Power & Energy Conversion (9)
  4. Calorimetry, Mixtures & Phase Transitions (11)
  5. Ideal Gas Law, Gas Mixing & Connected Vessels (17)
  6. Thermodynamic Diagrams & Process Conversions (8)
  7. Pistons, Springs & Mechanical–Thermal Equilibrium (15)
  8. Mercury Columns, Manometers & Hydrostatic Tubes (13)
  9. Thermodynamic Cycles, Efficiency & Entropy — Cycles (a)–(i), $f=3$ (9)
- **🎯 Sample Exam Prep Pathway (18 build-up + 6 unlockable Sample Test questions):** Maps each of the 6 Thermodynamics Sample Midterm questions (`Q1–Q6`) to **3 progressive build-up worksheet problems** (*Foundation → Core Technique → Exam Rehearsal*). Completing all 3 build-up problems for a mission unlocks the actual **Sample Midterm question** directly inside the app (with unspoiled prompt diagrams, step-by-step solutions, verified solution diagrams, and live Gemini AI Tutor context). Also available as a printable checklist in `sample test/Thermodynamics_Exam_Prep_Roadmap.md`.
- **Step-by-step interactive solver** with progressive hints, Course Logic Key, verified answers, sanity checks, search, mastery tracking, and an **Active-Recall Drill** mode (including unlocked Sample Test questions).
- **22 custom SVG diagrams** (all 9 Worksheet 3 cycles, 9 Worksheet 2 schematics, plus unspoiled prompt & verified solution diagrams for Sample Test Q5 and Q6).
- **Integrated Gemini AI Physics Tutor** (`gemini_chat.js`) powered by the **Gemini Interactions API (`v1`)** with live SSE streaming, multi-turn chaining (`previous_interaction_id`), automatic `503`/`429` model fallback, offline Markdown + LaTeX math rendering, Socratic vs. Direct modes, and automatic problem-context injection.

### 2. Midterm Study Deck (`study-app/`)
- Interactive 12-question flashcard, quiz, and formula deck covering the Mechanics & Thermodynamics sample midterms.

### 3. Verified Solution Guides (`sample test/`)
- `Mechanics_Sample_Test_Solutions.md` & `Thermodynamics_Sample_Test_Solutions.md` — full step-by-step derivations, SVG free-body/cycle diagrams, and flagged handwritten key checks.

---

## Quick Start

### Option A — Run with Local Proxy (Recommended for Gemini AI Tutor)
Keeps your Gemini API key securely in a local `.env` file (ignored by Git):

```bash
cp thermo-study-app/.env.example thermo-study-app/.env
# Edit thermo-study-app/.env and set GEMINI_API_KEY=your_key_from_google_ai_studio
python thermo-study-app/server.py
```

Then open: **http://127.0.0.1:8765/thermo-study-app/index.html**

### Option B — Open Offline Directly
Double-click `thermo-study-app/index.html` or `study-app/index.html` in your browser. To use the Gemini AI Tutor without the local server, click **Ask Gemini Tutor → ⚙** and paste your API key (saved only in your browser's `localStorage`).
