# Selvartnam Shakeeban — Portfolio

Personal portfolio website for **Selvartnam Shakeeban**, BICT (Hons) undergraduate at the University of Vavuniya specializing in Cybersecurity, Full-Stack Development, and aspiring DevSecOps & Cloud Security Engineering.

## Live Deployment

- **Live URL:** `https://your-deployment-url.example.com` *(Replace with your deployed Vercel / Netlify / GitHub Pages URL)*

## Tech Stack

- **Frontend:** React 19, Vite 6
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations:** Framer Motion
- **Icons:** Lucide React, Devicon, Simple Icons
- **Typography:** Google Fonts (`Syne`, `Space Grotesk`, `Bangers`, `JetBrains Mono`)

## Folder Structure

```text
portfolio/
├── background_music/              # Background audio track
├── certifications/                # Certificate images for the marquee
├── competitions_and_leadership/   # Competition & workshop photo galleries
├── my_image/                      # Portrait asset
├── projects/                      # Project screenshots & repo link notes
├── resume/                        # Downloadable PDF resume
├── src/
│   ├── assets/                    # Local background artwork
│   ├── components/                # UI sections, navbar, lightbox & player
│   │   ├── AboutEducationSection.jsx
│   │   ├── AchievementsSection.jsx
│   │   ├── CertificationsMarquee.jsx
│   │   ├── ContactSection.jsx
│   │   ├── HeroSection.jsx
│   │   ├── LightboxModal.jsx
│   │   ├── MirrorDimensionBackground.jsx
│   │   ├── MusicPlayer.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectsSection.jsx
│   │   └── SkillsSection.jsx
│   ├── data/                      # Asset glob loader & structured portfolio data
│   │   ├── assets.js
│   │   └── portfolioData.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Running Locally

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

## Credits & Attributions

- **Frameworks & Libraries:** React, Vite, Tailwind CSS, Framer Motion
- **Icons:** [Lucide](https://lucide.dev/), [Devicon](https://devicon.dev/), [Simple Icons](https://simpleicons.org/)
- **Fonts:** [Google Fonts](https://fonts.google.com/) (`Syne`, `Space Grotesk`, `Bangers`, `JetBrains Mono`)
- **External Assets:** Neon cityscape background image (`src/assets/neon-cityscape.jpg`) and background music track (*Sunflower* — Post Malone)
