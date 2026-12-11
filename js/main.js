/* ==========================================================================
   MAIN APPLICATION SCRIPT — AKBAR BAGHIROV PORTFOLIO (SITE 1101)
   Handles navigation, Ctrl+K / Cmd+K command palette, project filtering,
   detail modals, and privacy-safe contact handle copying.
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
      subtitle: 'Boolean Algebra, Logic Gate Circuits & Binary Arithmetic',
      image: './assets/images/project1.jpg',
      fallback: './assets/images/project1.svg',
      summary:
        'Explored Boolean algebra truth tables, combinational logic gate circuits (AND, OR, NOT, XOR), and binary arithmetic fundamentals as part of the SITE 1101 hardware organization module.',
      specs: [
        'Verified Boolean algebra expressions and truth tables for fundamental combinational logic gates (AND, OR, NOT, XOR).',
        'Constructed and traced binary addition circuits connecting gate-level logic to CPU ALU operations.',
        'Documented core computer hardware organization and binary data representation principles.'
      ],
      tags: ['Boolean Algebra', 'Logic Gates', 'Binary Arithmetic', 'SITE 1101']
    },
    'site-p2': {
      badge: 'SITE 1101 // PROJECT 02',
      title: 'Project 2 — Hour of Code: Community CS Outreach',
      subtitle: 'Algorithmic Thinking, Loops, Conditionals & Structured Debugging',
      image: './assets/images/hour-of-code.jpg',
      fallback: './assets/images/hour-of-code.svg',
      summary:
        'Delivered a community Hour of Code outreach session introducing school students to algorithmic thinking, loops, conditionals, and structured debugging.',
      specs: [
        'Guided school students from problem decomposition into structured sequences, loops, and conditional branches.',
        'Demonstrated step-by-step debugging techniques so beginners could trace and correct logic errors independently.',
        'Connected introductory CS outreach with ongoing C++ mentorship for younger olympiad students.'
      ],
      tags: ['Hour of Code', 'CS Outreach', 'Loops & Conditionals', 'SITE 1101']
    },
    'site-p3': {
      badge: 'SITE 1101 // PROJECT 03',
      title: 'Project 3 — Autonomous Robotics & Sensor Control',
      subtitle: 'Closed-Loop Sensor Feedback, Motor Control & Autonomous Path Execution',
      image: './assets/images/project3-robotics.jpg',
      fallback: './assets/images/project3-robotics.svg',
      summary:
        'Team robotics build implementing closed-loop sensor feedback, motor control, and autonomous path execution without manual intervention.',
      specs: [
        'Integrated sensor feedback into a closed-loop control routine to adjust motor speed and heading in real time.',
        'Tuned motor actuation and threshold logic for consistent autonomous path traversal.',
        'Validated repeatable navigation behavior across team test runs.'
      ],
      tags: ['Closed-Loop Control', 'Sensor Feedback', 'Motor Control', 'SITE 1101']
    },
    'rov-arovc': {
      badge: 'FLAGSHIP // 1ST PLACE NATIONAL',
      title: 'Subsea Oil-Spill Detection AI ROV',
      subtitle: '"Sabahın Alimləri" XV (1st Place Robotics & AI) & AROVC 2026 National Champion',
      image: './assets/images/rov-arovc.jpg',
      fallback: './assets/images/rov-arovc.svg',
      summary:
        'Custom underwater ROVs engineered from scratch—featuring 3-thruster surge/pitch/yaw geometry, OpenSCAD 3D-printed shrouds/frames, Pixhawk/ArduSub control, OpenCV shape and QR code detection, and UV-LED fluorescence masking for subsea oil-spill detection.',
      specs: [
        'Propulsion & Frame: 3-thruster surge/pitch/yaw configuration with OpenSCAD 3D-printed thruster shrouds and hydrodynamic frames.',
        'Control Core: Pixhawk flight controller running ArduSub firmware with tethered telemetry.',
        'Computer Vision & UV-LED: OpenCV pipeline performing UV-LED fluorescence oil-spill masking ("Sabahın Alimləri" XV 1st Place, 2026) as well as underwater shape and QR code detection (AROVC 1st Place National Champion).',
        'Official Demonstrations: Presented working ROV prototypes at Ganja STEAM Center to the Minister of Education and senior officials.'
      ],
      tags: ['Pixhawk / ArduSub', 'OpenCV', 'UV-LED Fluorescence', 'OpenSCAD', '3-Thruster ROV']
    },
    'fc-pcb': {
      badge: 'EMBEDDED & PCBs // C & KICAD 9',
      title: 'Custom MAVLink Flight Controller, RF Remote & KiCad 9 PCB Design',
      subtitle: 'Completed ESP8266/STM32 Hardware + Active Multi-Layer KiCad 9 PCBs',
      image: './assets/images/flight-controller-pcb.jpg',
      fallback: './assets/images/flight-controller-pcb.svg',
      summary:
        'Combines completed bare-metal firmware and custom MAVLink telemetry hardware with active multi-layer PCB engineering in KiCad 9.',
      specs: [
        'Completed: Custom ESP8266-based flight controller and RF telemetry remote (iBUS/PPM) replicating Pixhawk MAVLink telemetry capabilities.',
        'Completed: Bare-metal register-level C firmware on STM32F103C8T6 (Blue Pill) using ST-Link V2 and PlatformIO.',
        'Active PCB Design (KiCad 9): Designing custom multi-layer PCBs starting with a combined STM32 + ESP32 development board (Hack Club Fabricate) and progressing toward a custom flight controller and 20A 3-phase brushless ESC.'
      ],
      tags: ['STM32F103C8T6', 'ESP8266', 'MAVLink / iBUS / PPM', 'KiCad 9', 'PlatformIO']
    },
    'ada-robot': {
      badge: 'ROBOTICS // ADA CHALLENGE',
      title: 'Autonomous Homing Mobile Robot',
      subtitle: 'ESP32 DEVKIT V1, Dual TB6612FNG, HW-123 IMU & 38kHz IR Homing',
      image: './assets/images/autonomous-robot.jpg',
      fallback: './assets/images/autonomous-robot.svg',
      summary:
        'Built an autonomous four-wheel mobile robot for the ADA University Robot Challenge featuring modular 3D-printed mechanics, regulated power delivery, IMU heading stabilization, and modulated 38kHz infrared target homing.',
      specs: [
        'Compute & Drive: ESP32 DEVKIT V1 commanding dual TB6612FNG H-bridge drivers across four TT geared DC motors.',
        'Power Architecture: MP1584 buck converter stepping battery power down to regulated logic voltage.',
        'Guidance & Sensing: HW-123 IMU combined with 38kHz modulated IR emitter/receiver pairs for directional target homing.',
        'Mechanical CAD: 6-part parametric chassis authored in OpenSCAD, sliced in UltiMaker Cura, and calibrated via Pronterface.'
      ],
      tags: ['ESP32 DEVKIT V1', 'TB6612FNG', 'HW-123 IMU', '38kHz IR Homing', 'MP1584 Buck', 'OpenSCAD']
    },
    'vision-ai': {
      badge: 'AI & EDGE VISION',
      title: 'Edge Vision Pan-Tilt Tracker & Python AI Discord Bot',
      subtitle: 'Milk-V Duo S (RISC-V) + STM32 Stepper Gimbal & Groq Whisper Bot',
      image: './assets/images/vision-tracker.jpg',
      fallback: './assets/images/vision-tracker.svg',
      summary:
        'Paired embedded RISC-V edge vision with precision electromechanical actuation on a 2-axis pan-tilt rig, alongside a Python Discord bot featuring automated moderation filtering, Groq Whisper audio transcription, and mention-triggered AI replies.',
      specs: [
        'Edge Vision & Actuation: Milk-V Duo S (RISC-V + CSI camera) paired with STM32 controlling a NEMA 17 stepper motor (TB6600 driver) and MG996R servo.',
        'Python AI Discord Bot: Automated moderation filtering, Groq Whisper audio transcription, and mention-triggered AI replies.',
        'Broader ML Stack: Experience across OpenCV, YOLO, XGBoost, CatBoost, and Flask.'
      ],
      tags: ['Milk-V Duo S', 'STM32', 'NEMA 17 + TB6600', 'MG996R', 'Python', 'Groq Whisper']
    },
    'java-web': {
      badge: 'SOFTWARE & WEB OPS',
      title: 'Java Minecraft Modding & AREA Web Systems',
      subtitle: 'Fabric, Create, Steam \'n\' Rails & Production Web Platforms',
      image: './assets/images/java-modding.jpg',
      fallback: './assets/images/java-modding.svg',
      summary:
        'Developed custom Java modifications and technical automation/rail systems in Minecraft alongside administering live production web portals and inventory platforms at AREA.',
      specs: [
        'Java Modding: Custom Java modifications and technical automation/rail systems in Minecraft across Fabric, Create, and Steam \'n\' Rails ecosystems.',
        'AREA Web Platforms: Administration and technical operations for Texnobaba.az, crn.robot.org.az, and anbarai.az.',
        'Systems Environment: Debian 12 Linux, Zsh, SSH, Git, and GitHub workflows.'
      ],
      tags: ['Java', 'Fabric', 'Create / Steam \'n\' Rails', 'HTML5/CSS3/JS', 'Debian 12']
    },
    'cpp-algo': {
      badge: 'ALGORITHMS // C++20',
      title: 'C++ Algorithmic Engineering (RFO & ICPC ADA U 6)',
      subtitle: 'RFO Bronze Medalist, 1799 Codeforces & ICPC Semi-Finalist',
      image: './assets/images/competitive-programming.jpg',
      fallback: './assets/images/competitive-programming.svg',
      summary:
        'Competitive programming in C++ across graph theory, dynamic programming, and data structures—earning national Olympiad recognition and representing ADA University in ICPC.',
      specs: [
        'Competitive Credentials: RFO Informatics Bronze Medalist & Finalist (2024–2026); 1799 Codeforces rating (93rd place in Div. 2).',
        'ICPC Representation: Active member of ADA University ICPC Semi-Finalist team ADA U 6.',
        'Mentorship Impact: C++ instructor and mentor preparing middle-school students for the Azercell Cup.'
      ],
      tags: ['C++20', 'Graph Theory', 'Dynamic Programming', 'ICPC ADA U 6', 'RFO Bronze']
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
     3. MODAL HELPERS (CONTACT & PROJECT DETAILS)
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

  // Modal Escape handling is unified in the Command Palette keydown listener above.

  function copyTextToClipboard(text, onDone) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        if (onDone) onDone(true);
      }).catch(function () {
        if (onDone) onDone(false);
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
      if (onDone) onDone(true);
    }
  }

  /* Copy-to-Clipboard for Handles */
  document.querySelectorAll('[data-copy-text]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const text = btn.getAttribute('data-copy-text') || '';
      const original = btn.textContent;
      copyTextToClipboard(text, function (ok) {
        btn.textContent = ok ? 'Copied!' : 'Ready';
        setTimeout(function () {
          btn.textContent = original;
        }, 1600);
      });
    });
  });

  /* ------------------------------------------------------------------------
     4. COMMAND PALETTE (CTRL+K / CMD+K)
     ------------------------------------------------------------------------ */
  const CMDK_ACTIONS = [
    {
      label: 'Navigate: Home Overview',
      hint: 'Page',
      keywords: 'home index bio overview',
      run: function () { window.location.href = './index.html'; }
    },
    {
      label: 'Navigate: Subsea ROV Expedition & Resume',
      hint: '2022 → 2026',
      keywords: 'about rov expedition sonar resume timeline skills',
      run: function () { window.location.href = './about.html#rov-mission'; }
    },
    {
      label: 'Navigate: All Engineering Projects',
      hint: '9 Builds',
      keywords: 'projects showcase hardware embedded firmware',
      run: function () { window.location.href = './projects.html'; }
    },
    {
      label: 'Navigate: SITE 1101 Core Projects (1–3)',
      hint: 'Coursework',
      keywords: 'site 1101 digital logic hour of code robotics core',
      run: function () { window.location.href = './projects.html#site1101-core'; }
    },
    {
      label: 'Copy GitHub: github.com/akbarbaghirov',
      hint: 'Copy URL',
      copyValue: 'https://github.com/akbarbaghirov',
      keywords: 'github repository code akbarbaghirov'
    },
    {
      label: 'Copy LinkedIn: linkedin.com/in/əkbər-bağırov',
      hint: 'Copy URL',
      copyValue: 'https://www.linkedin.com/in/%C9%99kb%C9%99r-ba%C4%9F%C4%B1rov-a4a692387/',
      keywords: 'linkedin profile network'
    },
    {
      label: 'Copy Codeforces: Akbarr1 (1799 Rating)',
      hint: 'Copy URL',
      copyValue: 'https://codeforces.com/profile/Akbarr1',
      keywords: 'codeforces akbarr1 1799 competitive programming'
    },
    {
      label: 'Open Verified Profiles & Handles',
      hint: 'Modal',
      keywords: 'contact handles social modal links',
      run: function () {
        closeCmdk();
        openModal(contactModal);
      }
    }
  ];

  const cmdkBackdrop = document.createElement('div');
  cmdkBackdrop.id = 'cmdk-modal';
  cmdkBackdrop.className = 'cmdk-backdrop';
  cmdkBackdrop.setAttribute('role', 'dialog');
  cmdkBackdrop.setAttribute('aria-modal', 'true');
  cmdkBackdrop.setAttribute('aria-label', 'Quick Navigation Command Palette');
  cmdkBackdrop.innerHTML =
    '<div class="cmdk-dialog">' +
      '<div class="cmdk-input-wrap">' +
        '<span class="mono" style="font-size:0.8rem;">&gt;_</span>' +
        '<input type="text" class="cmdk-input" id="cmdk-input" placeholder="Type a command or search pages &amp; handles..." autocomplete="off" aria-label="Search commands">' +
        '<button type="button" class="modal-close" id="cmdk-close" aria-label="Close command palette">&times;</button>' +
      '</div>' +
      '<ul class="cmdk-list" id="cmdk-list" role="listbox"></ul>' +
      '<div class="cmdk-footer">' +
        '<span>&uarr;&darr; navigate &middot; &crarr; select</span>' +
        '<span>ESC to close</span>' +
      '</div>' +
    '</div>';
  document.body.appendChild(cmdkBackdrop);

  const cmdkInput = document.getElementById('cmdk-input');
  const cmdkList = document.getElementById('cmdk-list');
  const cmdkCloseBtn = document.getElementById('cmdk-close');
  let cmdkFiltered = CMDK_ACTIONS.slice();
  let cmdkActiveIndex = 0;
  let cmdkLastTrigger = null;

  function renderCmdkList() {
    cmdkList.innerHTML = '';
    if (!cmdkFiltered.length) {
      const empty = document.createElement('li');
      empty.className = 'cmdk-empty';
      empty.textContent = 'No matching commands.';
      cmdkList.appendChild(empty);
      return;
    }

    cmdkFiltered.forEach(function (item, idx) {
      const li = document.createElement('li');
      li.className = 'cmdk-item' + (idx === cmdkActiveIndex ? ' active' : '');
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', String(idx === cmdkActiveIndex));

      const labelSpan = document.createElement('span');
      labelSpan.textContent = item.label;

      const hintSpan = document.createElement('span');
      hintSpan.className = 'cmdk-item-hint';
      hintSpan.textContent = item.hint;

      li.appendChild(labelSpan);
      li.appendChild(hintSpan);

      li.addEventListener('mouseenter', function () {
        cmdkActiveIndex = idx;
        updateCmdkSelection();
      });
      li.addEventListener('click', function () {
        executeCmdkItem(item, hintSpan);
      });

      cmdkList.appendChild(li);
    });
  }

  function updateCmdkSelection() {
    const items = cmdkList.querySelectorAll('.cmdk-item');
    items.forEach(function (el, idx) {
      const isActive = idx === cmdkActiveIndex;
      el.classList.toggle('active', isActive);
      el.setAttribute('aria-selected', String(isActive));
      if (isActive && typeof el.scrollIntoView === 'function') {
        el.scrollIntoView({ block: 'nearest' });
      }
    });
  }

  function executeCmdkItem(item, hintEl) {
    if (!item) return;
    if (item.copyValue) {
      copyTextToClipboard(item.copyValue, function () {
        if (hintEl) hintEl.textContent = 'Copied!';
        setTimeout(function () {
          closeCmdk();
        }, 420);
      });
    } else if (typeof item.run === 'function') {
      item.run();
    }
  }

  function openCmdk(triggerEl) {
    closeAllModals();
    cmdkLastTrigger = triggerEl || document.activeElement;
    cmdkBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
    cmdkInput.value = '';
    cmdkFiltered = CMDK_ACTIONS.slice();
    cmdkActiveIndex = 0;
    renderCmdkList();
    setTimeout(function () { cmdkInput.focus(); }, 10);
  }

  function closeCmdk() {
    if (!cmdkBackdrop.classList.contains('open')) return;
    cmdkBackdrop.classList.remove('open');
    document.body.style.overflow = '';
    if (cmdkLastTrigger && typeof cmdkLastTrigger.focus === 'function') {
      cmdkLastTrigger.focus();
      cmdkLastTrigger = null;
    }
  }

  document.querySelectorAll('[data-open-cmdk]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (cmdkBackdrop.classList.contains('open')) {
        closeCmdk();
      } else {
        openCmdk(btn);
      }
    });
  });

  if (cmdkCloseBtn) {
    cmdkCloseBtn.addEventListener('click', closeCmdk);
  }

  cmdkBackdrop.addEventListener('click', function (evt) {
    if (evt.target === cmdkBackdrop) closeCmdk();
  });

  cmdkInput.addEventListener('input', function () {
    const q = cmdkInput.value.trim().toLowerCase();
    cmdkFiltered = CMDK_ACTIONS.filter(function (item) {
      return !q ||
        item.label.toLowerCase().indexOf(q) !== -1 ||
        item.hint.toLowerCase().indexOf(q) !== -1 ||
        item.keywords.toLowerCase().indexOf(q) !== -1;
    });
    cmdkActiveIndex = 0;
    renderCmdkList();
  });

  cmdkInput.addEventListener('keydown', function (evt) {
    if (!cmdkFiltered.length) return;
    if (evt.key === 'ArrowDown') {
      evt.preventDefault();
      cmdkActiveIndex = (cmdkActiveIndex + 1) % cmdkFiltered.length;
      updateCmdkSelection();
    } else if (evt.key === 'ArrowUp') {
      evt.preventDefault();
      cmdkActiveIndex = (cmdkActiveIndex - 1 + cmdkFiltered.length) % cmdkFiltered.length;
      updateCmdkSelection();
    } else if (evt.key === 'Enter') {
      evt.preventDefault();
      const activeItem = cmdkFiltered[cmdkActiveIndex];
      const activeLi = cmdkList.querySelectorAll('.cmdk-item')[cmdkActiveIndex];
      const hintEl = activeLi ? activeLi.querySelector('.cmdk-item-hint') : null;
      executeCmdkItem(activeItem, hintEl);
    }
  });

  document.addEventListener('keydown', function (evt) {
    if ((evt.metaKey || evt.ctrlKey) && evt.key.toLowerCase() === 'k') {
      evt.preventDefault();
      if (cmdkBackdrop.classList.contains('open')) {
        closeCmdk();
      } else {
        openCmdk(document.activeElement);
      }
      return;
    }
    if (evt.key === 'Escape') {
      if (cmdkBackdrop.classList.contains('open')) {
        closeCmdk();
      } else {
        closeAllModals();
      }
    }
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

    document.querySelectorAll('[data-project-id]').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        const id = trigger.getAttribute('data-project-id');
        const data = PROJECT_DETAILS[id];
        if (!data) return;

        pmBadge.textContent = data.badge;
        pmTitle.textContent = data.title;
        pmSubtitle.textContent = data.subtitle;
        pmSummary.textContent = data.summary;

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
