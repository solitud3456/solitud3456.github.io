# Moss and Iron — Portfolio of Nguyễn Quốc Anh

A dark Vietnamese noir interactive portfolio, inspired by the comic project
**Moss and Iron**. Built with React + Vite, Tailwind CSS, Framer Motion, and a
light Three.js 3D scene.

This README is written for a beginner. It tells you exactly **where to change
your information** and **how to run the website**.

---

## ▶ How to run the website

Open a terminal **in this folder** (`MossIron-Portfolio`) and run:

```bash
npm install      # do this ONCE (downloads everything the site needs)
npm run dev      # starts the website — opens in your browser automatically
```

Then open the address it shows (usually **http://localhost:5173**).
While `npm run dev` is running, any change you save updates the site instantly.

To stop the website: click the terminal and press **Ctrl + C**.

To build a final version for uploading online later:

```bash
npm run build    # creates a "dist" folder you can host (Netlify, Vercel, etc.)
```

---

## ✏ Where do I change things? (The simple version)

**Almost everything you'll want to change is in ONE file:**

> `src/data/portfolioData.js`

Open it in VS Code. It is full of comments telling you what each part does.
Just change the text **inside the quotes** `"like this"` and save.

| I want to change…                | Open this file                         | Look for…              |
| -------------------------------- | -------------------------------------- | ---------------------- |
| Name, phone, email, location     | `src/data/portfolioData.js`            | top of the file        |
| Headline + intro (hero)          | `src/data/portfolioData.js`            | `hero:`                |
| About Me text                    | `src/data/portfolioData.js`            | `about:`               |
| **YouTube video link**           | `src/data/portfolioData.js`            | `presentation:` → `youtubeUrl` |
| **Substack (Moss and Iron) link**| `src/data/portfolioData.js`            | `mossAndIron:` → `substackUrl` |
| Projects (add/edit/remove)       | `src/data/portfolioData.js`            | `projects:`            |
| Skills                           | `src/data/portfolioData.js`            | `skills:`              |
| Timeline / journey               | `src/data/portfolioData.js`            | `timeline:`            |
| Social links + CV file           | `src/data/portfolioData.js`            | `contact:`             |
| **Colors / theme mood**          | `src/data/themeData.js` **and** `tailwind.config.js` | `colors`  |
| Section titles (e.g. "The Alley")| `src/data/themeData.js`                | `sectionTitles`        |
| Portfolio Alley clickable hotspots | `src/data/sceneHotspots.js`          | the list of hotspots   |

> ⚠ **Golden rules when editing:** keep the quotes `"..."`, keep the commas
> at the end of lines, and don't delete the `{ }` or `[ ]` brackets. If
> something breaks, press **Ctrl + Z** to undo and save again.

---

## 📌 The 8 things you asked about — exactly where they are

1. **Name / phone / email / intro** → `src/data/portfolioData.js` (top of file,
   plus `hero` for the intro).
2. **YouTube video link** → `src/data/portfolioData.js` → `presentation` →
   `youtubeUrl`. (The video embeds itself automatically.)
3. **Substack Moss and Iron link** → `src/data/portfolioData.js` →
   `mossAndIron` → `substackUrl`.
4. **Project images** → put image files in `public/images/projects/`, then set
   the `image:` path in each project inside `portfolioData.js`. (See the
   README.txt inside that folder.)
5. **Your CV file** → put the PDF in `public/cv/`, then set `cvFile` in the
   `contact` section of `portfolioData.js`. (See README.txt in that folder.)
6. **Colors / theme** → main colors live in **two** places that should match:
   `tailwind.config.js` (the `colors` block) and `src/data/themeData.js`.
7. **Portfolio Alley** → `src/data/sceneHotspots.js` controls the background
   image (`alleyImage`), the small overlay text (`alleyOverlay`), and the 4
   clickable areas (`sceneHotspots`: label, link, and `left`/`top`/`width`/`height`
   percentages). The image itself goes at
   `public/images/backgrounds/portfolio-alley.png`. The full-width look (height,
   brightness, parallax on/off) is tuned at the top of
   `src/components/PortfolioAlley.jsx`.
8. **Run the site again** → open a terminal here and run `npm run dev`.

---

## 📁 Folder map

```
MossIron-Portfolio/
├─ index.html                 ← page title & fonts
├─ package.json               ← the project + its commands
├─ tailwind.config.js         ← theme COLORS (match these with themeData.js)
├─ public/
│  ├─ images/
│  │  ├─ projects/            ← your project pictures (see README.txt inside)
│  │  ├─ backgrounds/         ← big background images (incl. portfolio-alley.png)
│  │  └─ objects/             ← optional extra object pictures
│  └─ cv/                     ← your CV PDF
└─ src/
   ├─ data/                   ← ⭐ YOUR CONTENT LIVES HERE ⭐
   │  ├─ portfolioData.js     ←   main control panel (edit this most)
   │  ├─ themeData.js         ←   colors, effects, section titles
   │  └─ sceneHotspots.js     ←   the Portfolio Alley clickable hotspots
   ├─ components/             ← the building blocks (the "how it looks")
   │  ├─ Hero.jsx             ← "The Gate" opening screen
   │  ├─ About.jsx            ← "The Alley"
   │  ├─ Presentation.jsx     ← your YouTube video
   │  ├─ MossAndIron.jsx      ← your comic project (the heart)
   │  ├─ Projects.jsx         ← "The Wall of Evidence"
   │  ├─ Skills.jsx           ← "Tools on the Workbench"
   │  ├─ PortfolioAlley.jsx   ← "The Portfolio Alley" interactive street scene
   │  ├─ Timeline.jsx         ← "The Road"
   │  ├─ Contact.jsx          ← "The Signal"
   │  ├─ Layout.jsx           ← navbar + footer + textures
   │  ├─ ComicCaption.jsx     ← the cream comic narration boxes
   │  ├─ SectionWrapper.jsx   ← shared section shell
   │  └─ RainOverlay.jsx      ← the animated rain
   ├─ lib/helpers.js          ← small utilities (you rarely touch this)
   ├─ App.jsx                 ← the order of sections on the page
   ├─ main.jsx                ← starts the app (don't edit)
   └─ index.css               ← base styles & comic textures
```

---

## 🎨 Changing the look (quick tips)

- **Make the rain lighter / heavier:** `src/data/themeData.js` →
  `effects.rainDropCount` (lower = lighter). Set `effects.rain` to `false` to
  turn rain off.
- **Move a Portfolio Alley hotspot:** `src/data/sceneHotspots.js` → change the
  `left`/`top`/`width`/`height` percentages of that hotspot until its glowing
  dot sits on the right object in the image.
- **Make the alley taller / brighter, or turn parallax off:** the dials at the
  top of `src/components/PortfolioAlley.jsx` (`SECTION_HEIGHT`,
  `IMAGE_BRIGHTNESS`, `PARALLAX`).
- **Change the main accent color (the gold):** change `gold` in BOTH
  `tailwind.config.js` and `src/data/themeData.js`.
- **Reorder or hide a section:** open `src/App.jsx` and move or remove a line.

---

## 🆘 If something breaks

- **A red error page / blank screen:** usually a missing quote or comma in
  `portfolioData.js`. Press **Ctrl + Z** in VS Code until it works, then save.
- **`npm run dev` won't start:** make sure you ran `npm install` first, and
  that you're in the `MossIron-Portfolio` folder.
- **The 3D doesn't show:** it's automatically off on phones; on a computer make
  sure `effects.enable3D` is `true` in `themeData.js`.

You can also paste any error message into ChatGPT / Claude and ask for help —
the project is organized so an AI can fix small things without breaking the rest.
