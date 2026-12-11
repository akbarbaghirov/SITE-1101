# Akbar Baghirov — Engineering Portfolio & Subsea ROV Expedition

**Course:** SITE 1101: Principles of Information Systems (Individual Project 04)  
**Institution:** ADA University — School of Information Technologies and Engineering (B.S. Computer Engineering)  
**Author:** Akbar Baghirov (Əkbər Bağırov)  
**Stack:** 100% Static HTML5, CSS3, Vanilla ES6+ JavaScript (Zero build steps, zero server dependencies)

---

## Architecture & Repository Structure

All asset references across HTML, CSS, and JavaScript use strict **relative paths** (`./css/...`, `./js/...`, `./assets/images/...`) so the site deploys cleanly on GitHub Pages at both root user domains (`https://akbarbaghirov.github.io`) and project subpaths (`https://akbarbaghirov.github.io/SITE-1101`).

```text
SITE-1101/
├── index.html                  # Home Page: Profile frame, engineering bio, highlights & featured builds
├── about.html                  # About & Gamified Resume: Side-Scrolling Subsea ROV Expedition + Full Dossier
├── projects.html               # Projects Page: SITE 1101 Core (Projects 1–3) + Flagship Engineering Showcase
├── css/
│   ├── style.css               # Minimalist design tokens (#0B0F19 / #111827 / #38BDF8), command palette & layout
│   └── gamified.css            # Panoramic Subsea ROV Expedition canvas stage, waypoints & milestone cards
├── js/
│   ├── main.js                 # Navigation, Ctrl+K / Cmd+K command palette, project filters, modals & handles
│   └── rov-mission.js          # Side-scrolling HTML5 <canvas> Subsea ROV Expedition & Auto-Pilot Dive
├── assets/
│   └── images/                 # Clean monochrome + accent SVG schematics + drop-in .jpg photo overrides
├── .nojekyll                   # Bypass Jekyll processing on GitHub Pages
└── README.md                   # Architecture, photo replacement guide, and deployment instructions
```

---

## Key Features

1. **Minimalist Engineering Design System (`css/style.css`):**
   - High-contrast dark slate surfaces (`#0B0F19` canvas, `#111827` cards with `1px solid rgba(255, 255, 255, 0.08)` borders, `#38BDF8` single primary accent).
   - Typography via Google Fonts: `Space Grotesk` (headings), `Inter` (body copy), `JetBrains Mono` (metadata).
2. **Global Command Palette (`Ctrl+K` / `⌘K` in `js/main.js`):**
   - Accessible via the navbar `Search ⌘K` button or keyboard shortcut `Ctrl+K` / `⌘K` for instant page navigation and one-click URL copying (`github.com/akbarbaghirov`, LinkedIn, Codeforces `Akbarr1` — 1799 rating).
3. **Side-Scrolling Subsea ROV Expedition (`about.html` & `js/rov-mission.js`):**
   - Horizontal underwater descent (`100m · 2022` to `1000m · 2026`) featuring parallax ocean ridges, depth contours, thruster bubble trails, volumetric UV-LED headlight cone, and 6 custom seabed landmarks including a UV-fluorescent oil-spill plume.
   - Supports `A`/`D` & `W`/`S` or Arrow keys, `SPACE` UV-LED sonar pulse, click-to-navigate, clickable depth waypoint pills, **`Auto-Pilot Dive`**, and **`Unlock Full Dossier`**.
4. **Curriculum & Flagship Projects (`projects.html` & `js/main.js`):**
   - Explicitly leads with **SITE 1101 Core Course Projects** (Project 1: Digital Logic & Hardware Foundations, Project 2: Hour of Code Outreach, Project 3: Autonomous Robotics & Sensor Control), followed by Flagship Engineering Builds.
5. **Privacy-Safe Contact System:**
   - Avoids publishing raw personal email addresses or phone numbers in plain HTML text. Provides verified links to GitHub (`github.com/akbarbaghirov`), LinkedIn, and Codeforces (`Akbarr1`, 1799 rating) alongside an interactive Handle-Copy modal.

---

## Adding Real Photographs (Zero Broken Images System)

Every image slot maps to a clean `.jpg` filename inside `assets/images/` with an automatic `onerror` fallback to a custom vector schematic (`.svg`) of the same name. To replace any technical schematic with a real photograph, place the `.jpg` file into `assets/images/` using the exact filename below:

| Slot Filename | Target Section | Default Fallback |
| :--- | :--- | :--- |
| `profile.jpg` | Home Page Hero Profile Frame | `profile.svg` |
| `project1.jpg` | SITE 1101 Project 1 (Digital Logic & Hardware) | `project1.svg` |
| `hour-of-code.jpg` | SITE 1101 Project 2 (Hour of Code Outreach) | `hour-of-code.svg` |
| `project3-robotics.jpg` | SITE 1101 Project 3 (Autonomous Robotics) | `project3-robotics.svg` |
| `rov-arovc.jpg` | Subsea Oil-Spill Detection AI ROV | `rov-arovc.svg` |
| `flight-controller-pcb.jpg` | Custom MAVLink FC & KiCad 9 PCBs | `flight-controller-pcb.svg` |
| `autonomous-robot.jpg` | ADA Autonomous Homing Mobile Robot | `autonomous-robot.svg` |
| `vision-tracker.jpg` | Edge Vision Pan-Tilt Tracker & Discord Bot | `vision-tracker.svg` |
| `java-modding.jpg` | Java Minecraft Modding & Web Systems | `java-modding.svg` |
| `competitive-programming.jpg` | C++ Algorithmic Engineering (RFO & ICPC) | `competitive-programming.svg` |

---

## Local Preview & GitHub Pages Deployment

### Local Preview
```bash
python3 -m http.server 8080
```
Then visit `http://localhost:8080`.

### GitHub Pages Activation
1. Push this repository to GitHub (`github.com/akbarbaghirov/SITE-1101`).
2. Open **Settings → Pages** in the GitHub repository.
3. Under **Build and deployment → Source**, select **Deploy from a branch** (`main`, `/ (root)`), then click **Save**.
4. The live portfolio will publish at `https://akbarbaghirov.github.io/SITE-1101/`.
