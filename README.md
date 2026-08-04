# 🍎 Orchard Match-3 — Playable Ad

A high-performance, responsive **Phaser 3** match-3 game designed as a mobile playable ad featuring custom fruit vector graphics (`Apple`, `Orange`, `Grape`, `Cherry`, `Green Apple`), smooth cascade mechanics, high-legibility mobile typography, and a 3-column HUD.

---

## ✨ Features

- **Phaser 3 Game Engine**: Built with modern ES6+ Object-Oriented JavaScript.
- **Custom Fruit Vector Assets**: Custom SVG tile textures for high DPI mobile displays.
- **Responsive Layout**: Powered by `Phaser.Scale.FIT` and CSS Flexbox for seamless scaling across portrait mobile, tablet, and desktop viewports.
- **Game Objectives & Mechanics**:
  - **Goal**: Reach **1,000 points** to win.
  - **Move Limit**: **15 moves** total.
  - Cascade matches, gravity refills, animated selection feedback, and score progress tracking.
- **Standalone Playable Ad Bundle**: Includes `standalone.html`, a single-file zero-dependency bundle ready for playable ad ad-networks.

---

## 🚀 Getting Started (Run Locally)

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v16 or higher) installed on your machine.

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/malikhabibnazar/orchard-match3.git
   cd orchard-match3
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run locally in development mode**:
   ```bash
   npm run dev
   ```
   Open your browser at the URL shown in your terminal (usually `http://localhost:5173`).

---

## 📦 Production Build

To generate the production build:
```bash
npm run build
```

To preview the production build locally:
```bash
npm run preview
```

---

## 📄 License
This project is created for assessment purposes. All rights reserved.
