---
name: portfolio-product-engineer
description: Design system, architectural rules, and copywriting guidelines for Le Minh Tuong's personal portfolio (Tactile Product Engineering style).
---

# Portfolio Engineering & Design Skill

## 1. Core Positioning & Language
- **Language:** 100% English (professional, concise, product-engineering tone).
- **Identity:** Le Minh Tuong — Product-Minded Frontend Engineer (~3 years experience in React.js, TypeScript, React Native/Expo, Payment SDKs, and BLE IoT).
- **Anti-AI Cliché Rule:** Strictly avoid generic AI portfolio tropes:
  - NO purple/neon dark-mode gradients or heavy glassmorphism.
  - NO buzzword fluff ("passionate", "pixel-perfect", "crafting seamless experiences").
  - Replace adjectives with concrete ownership verbs: *Owned end-to-end, Architected, Integrated native SDKs, Shipped to App Store & Google Play*.

## 2. Visual System ("Apple HIG Craft × Tactile Product Engineering")
- **Dual Appearance (Light Technical Default + macOS Slate Dark Mode):**
  - **Light Mode (Default):** Canvas `#F5F5F7` (`48px` grid `rgba(15, 23, 42, 0.03)`), Elevated Surface `#FFFFFF`, Primary Ink `#1D1D1F`, Secondary `#515154`, Accent `#0071E3`.
  - **Dark Mode (`[data-theme="dark"]`):** macOS Slate Canvas `#0D0F14` (`48px` grid `rgba(255, 255, 255, 0.032)`), Elevated Surface `#171B26`, Primary Ink `#F5F5F7`, Secondary `#A8B0C2`, Accent `#2997FF` (no neon purple gradients).
  - Persisted via `localStorage` (`portfolio-theme`) with zero-FOUC `<head>` bootstrap, Header toggle, and Command Palette action.
  - Translucent Chrome (Header, Spotlight Palette, Floating Inspector Drawer): `backdrop-filter: saturate(180%) blur(20px)`.
  - Semantic Status: Emerald (`#059669` / `#34D399`), Amber (`#C26B00` / `#FBBF24`), Crimson (`#D92D20` / `#F87171`).
- **Typography:**
  - UI & Headings: `Inter` + Apple SF Pro fallback (`letter-spacing: -0.03em` to `-0.04em` on headings, `text-wrap: balance`).
  - Telemetry, Tags, Logs & Keyboard Shortcuts: `JetBrains Mono` (`10.5px`–`13px`).
- **Geometry & Motion:** Concentric border-radius hierarchy (`8px` controls → `10px` buttons → `16px–18px` cards → `20px–22px` floating sheets/hero), Apple deceleration/spring curves, and segmented controls.

## 3. Architectural Components & UX Standards
1. **Hero + Telemetry Card:** Pair value proposition with a structured JSON/key-value profile telemetry panel (`EXPERIENCE`, `CORE STACK`, `PRODUCTION APPS`, `DOMAIN DEPTH`, `ENGLISH PROFICIENCY`).
2. **Interactive Engineering Lab (Proof of Work):**
   - Prioritize interactive state-machine sandboxes over static screenshots:
     - *Kindie:* Web-to-Mobile state synchronization simulator.
     - *Kodo Fragrances:* BLE IoT discovery, handshake authentication, and real-time packet log console.
     - *BAMI:* Multi-gateway checkout abstraction (Apple Pay, Google Pay, Stripe, ANZ).
3. **Case Studies Structure:**
   - Filterable by domain (`All`, `Mobile & Store`, `Real-time & IoT`, `Web Platforms`).
   - Every project card must follow: **Domain & Platform Metadata -> Problem/Ownership Summary -> Engineering & UX Highlight Box -> Tech Stack Tags**.
4. **Keyboard-First Navigation:**
   - Maintain a Command Palette (`Ctrl+K` / `Cmd+K`, dismissible via `Esc`) for instant section jumping, email copying, and external links.
5. **Performance & Motion:**
   - Zero heavy scroll-jacking libraries. Use subtle CSS transitions (`150ms`–`250ms`) only on direct user interactions.

## 4. Architecture & Constraints
- **Current Architecture:** Modular zero-build static frontend (`index.html`, `src/styles/*.css`, `src/js/data/*.js`, `src/js/modules/*.js`) deployed directly on GitHub Pages (`MinhTuongLe.github.io`).
- **Positioning Constraints:**
  - Do NOT display LinkedIn links.
  - Do NOT include job-seeking / "open to opportunities" messaging.
  - Only include external live project links for personal project **LexiNote** (`https://lexi-note.vercel.app`); company products remain private without external URLs.