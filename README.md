# Akbar Baghirov — Engineering Portfolio & Subsea ROV Telemetry Showcase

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
├── about.html                  # About & Gamified Resume: Interactive Subsea ROV Sonar Mission + Full Dossier
├── projects.html               # Projects Page: SITE 1101 Core (Projects 1–3) + Flagship Engineering Showcase
├── css/
│   ├── style.css               # Design tokens ("Abyssal Telemetry"), responsive grid, modals, typography
│   └── gamified.css            # ROV Sonar Canvas HUD, module rack, telemetry dossier styles
├── js/
│   ├── main.js                 # Navigation, telemetry HUD clock, project filters, project & contact modals
│   └── rov-mission.js          # HTML5 <canvas> 2D Subsea ROV Sonar & UV-LED Beacon Scanner
├── assets/
│   └── images/                 # Technical SVG schematics (default) + drop-in .jpg photo overrides
├── .nojekyll                   # Bypass Jekyll processing on GitHub Pages
└── README.md                   # Architecture, photo replacement guide, and deployment instructions
```

---

## Key Features

1. **Abyssal Telemetry & Hardware Lab Design System (`css/style.css`):**
   - High-contrast dark engineering aesthetic (`#090D16` Abyssal Navy, `#06B6D4` Sonar Cyan, `#8B5CF6` UV-LED Violet, `#10B981` Telemetry Emerald).
   - Typography via Google Fonts: `Space Grotesk` (headings), `Inter` (body copy), `JetBrains Mono` (telemetry readouts, pins, specs).
2. **Interactive Subsea ROV Sonar & Telemetry Mission (`about.html` & `js/rov-mission.js`):**
   - Pilot a 3-thruster top-down underwater ROV across a subsea sector using `WASD` / Arrow Keys or click/touch-to-navigate.
   - Trigger `SPACE` or **PING UV-LED SONAR** to emit an expanding UV-Violet & Cyan sonar pulse that illuminates 6 submerged career/technical beacons, awards `+150 XP` per lock, installs hardware modules on the ROV HUD schematic, and unlocks detailed dossier cards.
   - Includes a one-click **"UNLOCK ALL TELEMETRY / FULL DOSSIER VIEW"** fail-safe button in the HUD bar, plus full static sections below for Education, Experience, Awards, and Technical Stack.
3. **Curriculum & Flagship Projects (`projects.html` & `js/main.js`):**
   - Explicitly leads with **SITE 1101 Core Course Projects** (Project 1: Digital Logic & Hardware Foundations, Project 2: Hour of Code Outreach, Project 3: Autonomous Robotics & Sensor Control), followed by Flagship Engineering Builds (AROVC & "Sabahın Alimləri" 1st Place Oil-Spill AI ROV, Custom MAVLink Flight Controller & KiCad 9 PCBs, ADA Autonomous Homing Robot, Edge Vision Pan-Tilt Tracker & Discord AI Bot, Java Minecraft Modding, and C++ Competitive Programming).
   - Interactive category filtering and detailed technical specification modals for every project.
4. **Privacy-Safe Contact System:**
   - Avoids publishing raw personal email addresses or phone numbers in plain HTML text. Provides verified links to GitHub, LinkedIn, and Codeforces alongside an interactive Contact / Handle-Copy modal.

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
Because all scripts and stylesheets use standard relative paths without ES module bundlers or server APIs, you can preview the site by opening `index.html` directly or starting any local static file server:

```bash
# Example using Python's built-in static HTTP server (preview only)
python3 -m http.server 8080
```
Then visit `http://localhost:8080`.

### GitHub Pages Activation
1. Push this repository to GitHub (e.g., `github.com/akbarbaghirov/SITE-1101`).
2. Open **Settings → Pages** in the GitHub repository.
3. Under **Build and deployment → Source**, select **Deploy from a branch**.
4. Choose branch `main` and folder `/ (root)`, then click **Save**.
5. The live portfolio will publish at `https://akbarbaghirov.github.io/SITE-1101/`.
