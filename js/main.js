/* ==========================================================================
   MAIN APPLICATION SCRIPT — AKBAR BAGHIROV PORTFOLIO (SITE 1101)
   Handles navigation, UTC HUD clock, project filtering, detail modals,
   and privacy-safe contact handle copying.
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. PROJECT DOSSIER DATA (SITE 1101 CORE + FLAGSHIP BUILDS)
     ------------------------------------------------------------------------ */
  const PROJECT_DETAILS = {
    'site-p1': {
      badge: 'SITE 1101 // PROJECT 01',
      title: 'Project 1 — Digital Logic & Hardware Foundations',
      subtitle: 'Boolean Algebra, Gate-Level Arithmetic & Computer Organization',
      image: './assets/images/project1.jpg',
      fallback: './assets/images/project1.svg',
      slotPath: './assets/images/project1.jpg',
      summary:
        'Implemented and verified foundational combinational logic circuits from truth tables down to physical gate wiring—covering AND, OR, NOT, XOR primitives, half-adder/full-adder carry propagation, and binary arithmetic mapping inside a CPU ALU.',
      specs: [
        'Derived canonical Sum-of-Products (SOP) Boolean expressions and verified 2-bit and 4-bit binary addition truth tables.',
        'Constructed gate-level half-adder (XOR sum + AND carry) and chained full-adder stages to demonstrate ripple-carry timing.',
        'Documented Von Neumann fetch-decode-execute register flow connecting ALU flags, program counter, and bus lines.',
        'Artifact / Team Photo Slot: drop project1.jpg into assets/images/ to display team hardware build photo.'
      ],
      tags: ['Boolean Algebra', 'Logic Gates', 'Half/Full Adder', 'Binary ALU', 'SITE 1101']
    },
    'site-p2': {
      badge: 'SITE 1101 // PROJECT 02',
      title: 'Project 2 — Hour of Code: Community CS Outreach',
      subtitle: 'Algorithmic Thinking, Loops & Structured Problem-Solving Workshop',
      image: './assets/images/hour-of-code.jpg',
      fallback: './assets/images/hour-of-code.svg',
      slotPath: './assets/images/hour-of-code.jpg',
      summary:
        'Planned and delivered a hands-on Hour of Code outreach session introducing school students to computational decomposition, conditional branching, iteration loops, and debugging methodology.',
      specs: [
        'Guided participating students from visual block sequencing to loop-invariant reasoning and step-by-step trace debugging.',
        'Structured interactive problem checkpoints so beginners experienced immediate feedback between algorithm edits and execution.',
        'Connected foundational CS outreach with ongoing mentorship experience preparing younger students for competitive programming.',
        'Artifact / Event Photo Slot: drop hour-of-code.jpg into assets/images/ to display session documentation.'
      ],
      tags: ['Hour of Code', 'CS Outreach', 'Loops & Logic', 'Mentorship', 'SITE 1101']
    },
    'site-p3': {
      badge: 'SITE 1101 // PROJECT 03',
      title: 'Project 3 — Autonomous Robotics & Sensor Control',
      subtitle: 'Closed-Loop Sensor Feedback, Motor Actuation & Path Execution',
      image: './assets/images/project3-robotics.jpg',
      fallback: './assets/images/project3-robotics.svg',
      slotPath: './assets/images/project3-robotics.jpg',
      summary:
        'Team robotics build implementing real-time sensor acquisition, deterministic state-machine decision logic, PWM motor actuation, and autonomous path traversal without manual intervention.',
      specs: [
        'Integrated proximity/IR sensor telemetry into a deterministic feedback loop to modulate differential drive wheel speeds.',
        'Eliminated oscillation on sharp turns by tuning sensor sampling intervals and H-bridge PWM duty cycles.',
        'Validated repeatable autonomous navigation runs across obstacle and boundary-tracking test courses.',
        'Artifact / Build Photo Slot: drop project3-robotics.jpg into assets/images/ to display the team robot.'
      ],
      tags: ['Closed-Loop Control', 'Sensors', 'PWM Actuation', 'Autonomous Path', 'SITE 1101']
    },
    'rov-arovc': {
      badge: 'FLAGSHIP // 1ST PLACE NATIONAL',
      title: 'Subsea Oil-Spill Detection AI ROV',
      subtitle: '"Sabahın Alimləri" XV (1st Place) & AROVC 2026 National Champion',
      image: './assets/images/rov-arovc.jpg',
      fallback: './assets/images/rov-arovc.svg',
      slotPath: './assets/images/rov-arovc.jpg',
      summary:
        'Designed and built four competition-grade underwater vehicles from scratch, culminating in a subsea environmental inspection ROV that detects underwater hydrocarbon spills using 365nm UV-LED fluorescence excitation and OpenCV masking.',
      specs: [
        'Propulsion & Frame: 3-thruster surge/pitch/yaw geometry mounted inside parametric OpenSCAD 3D-printed hydrodynamic frames.',
        'Control Core: Pixhawk flight controller running ArduSub firmware with tethered MAVLink telemetry and custom power distribution.',
        'Computer Vision: UV-LED array excites oil fluorescence underwater while an OpenCV HSV + morphological contour pipeline isolates and tracks spill plumes in real time.',
        'Official Demonstrations: Presented working ROV prototypes at Ganja STEAM Center to the Minister of Education and senior officials.'
      ],
      tags: ['Pixhawk / ArduSub', 'MAVLink', 'OpenCV', 'UV-LED Fluorescence', 'OpenSCAD', '3-Thruster ROV']
    },
    'fc-pcb': {
      badge: 'EMBEDDED & PCBs // KICAD 9',
      title: 'Custom MAVLink Flight Controller & KiCad 9 PCBs',
      subtitle: 'Bare-Metal STM32F103C8T6, ESP8266 Telemetry & 20A 3-Phase ESC',
      image: './assets/images/flight-controller-pcb.jpg',
      fallback: './assets/images/flight-controller-pcb.svg',
      slotPath: './assets/images/flight-controller-pcb.jpg',
      summary:
        'Engineered custom flight control firmware and multi-layer PCBs in KiCad 9—replicating Pixhawk MAVLink telemetry over an ESP8266/RF iBUS-PPM link, paired with register-level STM32 firmware and a custom 20A brushless ESC.',
      specs: [
        'STM32 Bare-Metal: Direct register-level GPIO, EXTI external interrupts, and hardware Timer/PWM configuration on STM32F103C8T6 (Blue Pill) via ST-Link V2.',
        'Custom Flight Controller & Remote: ESP8266-based flight controller paired with an iBUS/PPM RF telemetry remote encoding MAVLink attitude and heartbeat frames.',
        'KiCad 9 Custom Silicon Boards: Designed an STM32/ESP32 development board fabricated via Hack Club Fabricate, plus a 20A 3-phase brushless ESC power stage.',
        'Tooling: PlatformIO, VS Code, Debian 12 Linux toolchain, and hardware bring-up diagnostics.'
      ],
      tags: ['STM32F103C8T6', 'ESP8266', 'KiCad 9', '20A 3-Phase ESC', 'iBUS / PPM', 'MAVLink']
    },
    'ada-robot': {
      badge: 'ROBOTICS // ADA CHALLENGE',
      title: 'Autonomous Homing Mobile Robot',
      subtitle: 'ESP32 DEVKIT V1, Dual TB6612FNG, HW-123 IMU & 38kHz IR Homing',
      image: './assets/images/autonomous-robot.jpg',
      fallback: './assets/images/autonomous-robot.svg',
      slotPath: './assets/images/autonomous-robot.jpg',
      summary:
        'Built an autonomous four-wheel mobile robot for the ADA University Robot Challenge featuring modular 3D-printed mechanics, regulated power delivery, IMU heading stabilization, and modulated 38kHz infrared target homing.',
      specs: [
        'Compute & Drive: ESP32 DEVKIT V1 commanding dual TB6612FNG H-bridge drivers across four TT geared DC motors.',
        'Power Architecture: MP1584 high-efficiency buck converter stepping battery rail down to regulated logic voltage without brownouts under stall torque.',
        'Guidance & Sensing: HW-123 IMU for yaw drift correction combined with 38kHz modulated IR emitter/receiver pairs for directional beacon homing.',
        'Mechanical CAD: 6-part parametric chassis authored in OpenSCAD, sliced in UltiMaker Cura, and calibrated via Pronterface.'
      ],
      tags: ['ESP32 DEVKIT V1', 'TB6612FNG', 'HW-123 IMU', '38kHz IR Homing', 'MP1584 Buck', 'OpenSCAD']
    },
    'vision-ai': {
      badge: 'AI & EDGE VISION',
      title: 'Edge Computer Vision Pan-Tilt Tracker & AI Discord Assistant',
      subtitle: 'Milk-V Duo S (RISC-V) + STM32 Stepper Gimbal & Groq Whisper Bot',
      image: './assets/images/vision-tracker.jpg',
      fallback: './assets/images/vision-tracker.svg',
      slotPath: './assets/images/vision-tracker.jpg',
      summary:
        'Combined embedded edge Linux vision with precision electromechanical actuation on a 2-axis pan-tilt rig, alongside a Python Discord assistant integrating Groq Whisper audio transcription and automated moderation.',
      specs: [
        'Edge Vision Core: Milk-V Duo S (RISC-V + CSI camera) running lightweight frame-centroid tracking and streaming angular deltas over serial.',
        'Precision Actuation: STM32 co-processor driving a NEMA 17 stepper motor via a TB6600 driver for yaw and an MG996R metal-gear servo for pitch.',
        'AI Discord Bot: Python asynchronous bot utilizing Groq Whisper API for fast voice/audio transcription, automated moderation rules, and context-aware LLM responses.',
        'Broader ML Stack: Experience across OpenCV, YOLO object detection, XGBoost, CatBoost, and Flask inference wrappers.'
      ],
      tags: ['Milk-V Duo S', 'RISC-V CSI', 'NEMA 17 + TB6600', 'MG996R', 'Python', 'Groq Whisper']
    },
    'java-web': {
      badge: 'SOFTWARE & SYSTEMS',
      title: 'Java Minecraft Modding & AREA Web Operations',
      subtitle: 'Create / Steam \'n\' Rails Technical Systems & Production Web Platforms',
      image: './assets/images/java-modding.jpg',
      fallback: './assets/images/java-modding.svg',
      slotPath: './assets/images/java-modding.jpg',
      summary:
        'Developed custom Java modifications and complex kinetic/rail automation networks in Minecraft alongside administering live production web portals and inventory platforms at AREA.',
      specs: [
        'Java Technical Modding: Authored custom Minecraft mod behaviors and engineered high-throughput kinetic/rail signaling architectures in Create and Steam \'n\' Rails ecosystems.',
        'AREA Web Platforms: Technical administration and maintenance of Texnobaba.az, crn.robot.org.az, and anbarai.az supporting robotics operations and electronics inventory.',
        'Systems Administration: Debian 12 Linux environments, SSH workflows, Git version control, and hardware/software procurement tracking.'
      ],
      tags: ['Java', 'Minecraft Modding', 'Create / Steam \'n\' Rails', 'HTML5/CSS3/JS', 'Linux / SSH']
    },
    'cpp-algo': {
      badge: 'ALGORITHMS // C++20',
      title: 'C++ Algorithmic Engineering (RFO & ICPC ADA U 6)',
      subtitle: 'Bronze Medalist (RFO), 1549 Codeforces & ICPC Semi-Finalist',
      image: './assets/images/competitive-programming.jpg',
      fallback: './assets/images/competitive-programming.svg',
      slotPath: './assets/images/competitive-programming.jpg',
      summary:
        'Applied algorithmic problem solving in C++ across graph theory, dynamic programming, and advanced data structures—earning national Olympiad recognition and representing ADA University in ICPC.',
      specs: [
        'Competitive Credentials: Bronze Medal & Finalist at Republic Subject Olympiads (RFO, 2024–2026) in Informatics; 1549 Codeforces rating with a 93rd global Div. 2 placement.',
        'ICPC Representation: Active competitor on ADA University ICPC Semi-Finalist team ADA U 6.',
        'Algorithmic Library: Fast implementations of Segment Trees, Fenwick Trees, Dijkstra/Bellman-Ford, DSU, bitmask DP, and modular combinatorics.',
        'Mentorship Impact: Taught C++ algorithms and data structures to middle-school students preparing for the Azercell Cup.'
      ],
      tags: ['C++20', 'Graph Theory', 'Dynamic Programming', 'Segment Trees', 'ICPC ADA U 6', 'RFO Bronze']
    }
  };

  /* ------------------------------------------------------------------------
     2. MOBILE NAVIGATION TOGGLE
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', function (evt) {
      if (!navLinks.contains(evt.target) && !navToggle.contains(evt.target)) {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. LIVE TELEMETRY UTC CLOCK (INDEX HERO)
     ------------------------------------------------------------------------ */
  const clockEl = document.getElementById('utc-clock');
  if (clockEl) {
    const updateClock = function () {
      const now = new Date();
      const hh = String(now.getUTCHours()).padStart(2, '0');
      const mm = String(now.getUTCMinutes()).padStart(2, '0');
      const ss = String(now.getUTCSeconds()).padStart(2, '0');
      clockEl.textContent = 'UTC ' + hh + ':' + mm + ':' + ss;
    };
    updateClock();
    setInterval(updateClock, 1000);
  }

  /* ------------------------------------------------------------------------
     4. MODAL HELPERS (CONTACT & PROJECT DETAILS)
     ------------------------------------------------------------------------ */
  const contactModal = document.getElementById('contact-modal');
  const projectModal = document.getElementById('project-modal');
  let lastFocusedTrigger = null;

  function openModal(modal, triggerEl) {
    if (!modal) return;
    lastFocusedTrigger = triggerEl || document.activeElement;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    const closeBtn = modal.querySelector('[data-close-modal]');
    if (closeBtn) closeBtn.focus();
  }

  function closeAllModals() {
    [contactModal, projectModal].forEach(function (modal) {
      if (modal) modal.classList.remove('open');
    });
    document.body.style.overflow = '';
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  }

  document.querySelectorAll('[data-open-contact]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openModal(contactModal, btn);
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach(function (btn) {
    btn.addEventListener('click', closeAllModals);
  });

  [contactModal, projectModal].forEach(function (modal) {
    if (!modal) return;
    modal.addEventListener('click', function (evt) {
      if (evt.target === modal) closeAllModals();
    });
  });

  document.addEventListener('keydown', function (evt) {
    if (evt.key === 'Escape') {
      closeAllModals();
    }
  });

  /* Copy-to-Clipboard for Handles */
  document.querySelectorAll('[data-copy-text]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const text = btn.getAttribute('data-copy-text') || '';
      const original = btn.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          btn.textContent = 'Copied!';
          btn.classList.add('text-emerald');
          setTimeout(function () {
            btn.textContent = original;
            btn.classList.remove('text-emerald');
          }, 1600);
        }).catch(function () {
          btn.textContent = 'Ready';
        });
      } else {
        const tmp = document.createElement('textarea');
        tmp.value = text;
        tmp.setAttribute('readonly', '');
        tmp.style.position = 'absolute';
        tmp.style.left = '-9999px';
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        document.body.removeChild(tmp);
        btn.textContent = 'Copied!';
        setTimeout(function () {
          btn.textContent = original;
        }, 1600);
      }
    });
  });

  /* ------------------------------------------------------------------------
     5. PROJECTS PAGE: CATEGORY FILTERING & DETAIL MODAL
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll('.filter-btn[data-filter]');
  const projectCards = document.querySelectorAll('.project-card[data-category]');
  const projectGroups = document.querySelectorAll('[data-project-group]');

  if (filterButtons.length && projectCards.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const filter = btn.getAttribute('data-filter');

        filterButtons.forEach(function (b) {
          b.classList.toggle('active', b === btn);
        });

        projectCards.forEach(function (card) {
          const cats = (card.getAttribute('data-category') || '').split(/\s+/);
          const visible = filter === 'all' || cats.indexOf(filter) !== -1;
          card.style.display = visible ? 'flex' : 'none';
        });

        projectGroups.forEach(function (group) {
          const visibleInGroup = group.querySelectorAll('.project-card[data-category]:not([style*="display: none"])').length;
          group.style.display = visibleInGroup > 0 ? 'block' : 'none';
        });
      });
    });
  }

  /* Project Detail Modal Population */
  if (projectModal) {
    const pmBadge = document.getElementById('pm-badge');
    const pmTitle = document.getElementById('pm-title');
    const pmSubtitle = document.getElementById('pm-subtitle');
    const pmImg = document.getElementById('pm-img');
    const pmSummary = document.getElementById('pm-summary');
    const pmSpecs = document.getElementById('pm-specs');
    const pmTags = document.getElementById('pm-tags');
    const pmSlot = document.getElementById('pm-slot');

    document.querySelectorAll('[data-project-id]').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        const id = trigger.getAttribute('data-project-id');
        const data = PROJECT_DETAILS[id];
        if (!data) return;

        pmBadge.textContent = data.badge;
        pmTitle.textContent = data.title;
        pmSubtitle.textContent = data.subtitle;
        pmSummary.textContent = data.summary;
        pmSlot.textContent = 'PHOTO SLOT: ' + data.slotPath;

        pmImg.onerror = function () {
          pmImg.onerror = null;
          pmImg.src = data.fallback;
        };
        pmImg.src = data.image;
        pmImg.alt = data.title + ' technical schematic';

        pmSpecs.innerHTML = '';
        data.specs.forEach(function (line) {
          const li = document.createElement('li');
          li.textContent = line;
          pmSpecs.appendChild(li);
        });

        pmTags.innerHTML = '';
        data.tags.forEach(function (tag) {
          const span = document.createElement('span');
          span.className = 'tech-tag';
          span.textContent = tag;
          pmTags.appendChild(span);
        });

        openModal(projectModal, trigger);
      });
    });
  }
})();
