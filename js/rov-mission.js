/* ==========================================================================
   SUBSEA ROV EXPEDITION: DEPTH DESCENT (2022 -> 2026)
   about.html — Side-Scrolling HTML5 <canvas> Expedition & Auto-Pilot
   ========================================================================== */

(function () {
  'use strict';

  const canvas = document.getElementById('rov-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');

  /* ------------------------------------------------------------------------
     1. SIX SUBSEA LANDMARKS ALONG THE SEABED (100m -> 1000m)
     ------------------------------------------------------------------------ */
  const VIEW_W = 960;
  const VIEW_H = 400;
  const WORLD_W = 3300;
  canvas.width = VIEW_W;
  canvas.height = VIEW_H;

  const LANDMARKS = [
    {
      id: 'b1',
      code: 'LANDMARK 01',
      year: '2022',
      depthLabel: '100m',
      depthNum: 100,
      kind: 'buoy',
      x: 340,
      title: 'VEX IQ Telemetry Buoy (USA World Stage)',
      summary:
        'National 2nd Place & Official Global Finalist representing Azerbaijan at the VEX IQ World Championship in the United States; SAF 2022 Excellence Award.',
      highlights: 'USA Global Finalist · National 2nd Place · SAF 2022 Excellence'
    },
    {
      id: 'b2',
      code: 'LANDMARK 02',
      year: '2024–2026',
      depthLabel: '260m',
      depthNum: 260,
      kind: 'monolith',
      x: 840,
      title: 'Algorithmic Data Monolith (RFO & Codeforces 1799)',
      summary:
        'Republic Subject Olympiads (RFO) Informatics Bronze Medalist & Finalist; 1799 Codeforces rating (Akbarr1) with a 93rd global Div. 2 finish; Azercell Cup C++ mentor.',
      highlights: 'RFO Bronze · Codeforces 1799 (Akbarr1) · 93rd Div. 2 · C++ Mentor'
    },
    {
      id: 'b3',
      code: 'LANDMARK 03',
      year: '2025',
      depthLabel: '440m',
      depthNum: 440,
      kind: 'arch',
      x: 1340,
      title: 'SAF DeepDive Subsea Arch',
      summary:
        "1st Place in Steam'ool Olympiad & Best Team Award in DeepDive underwater robotics at STEAM Azerbaijan Festival 2025; AKTA Cyber Summer School graduate.",
      highlights: "SAF 2025 Steam'ool 1st · DeepDive Best Team · AKTA Cyber"
    },
    {
      id: 'b4',
      code: 'LANDMARK 04',
      year: '2026',
      depthLabel: '620m',
      depthNum: 620,
      kind: 'plume',
      x: 1850,
      title: 'Fluorescent Oil-Spill Plume ("Sabahın Alimləri" & AROVC 1st)',
      summary:
        '1st Place in Robotics & AI at XV "Sabahın Alimləri" National Competition and 1st Place National Champion at AROVC 2026 (3-thruster surge/pitch/yaw ROV, OpenSCAD frames, Pixhawk/ArduSub, OpenCV + UV-LED fluorescence masking).',
      highlights: 'Sabahın Alimləri 1st · AROVC 2026 Champion · UV-LED + OpenCV'
    },
    {
      id: 'b5',
      code: 'LANDMARK 05',
      year: '2025–2026',
      depthLabel: '810m',
      depthNum: 810,
      kind: 'lab',
      x: 2370,
      title: 'Embedded Hardware & KiCad 9 Lab',
      summary:
        'Completed ESP8266 MAVLink flight controller & iBUS/PPM RF telemetry remote, bare-metal register-level STM32F103C8T6 firmware, Milk-V Duo S vision tracking, active KiCad 9 custom PCB designs (STM32+ESP32 dev board & 20A 3-phase ESC), OpenSCAD 3D printing, and Java Minecraft modding.',
      highlights: 'STM32 Bare-Metal · ESP8266 MAVLink · KiCad 9 PCBs · Java Modding'
    },
    {
      id: 'b6',
      code: 'LANDMARK 06',
      year: '2026–Present',
      depthLabel: '1000m',
      depthNum: 1000,
      kind: 'base',
      x: 2890,
      title: 'ADA University & AREA Command Base',
      summary:
        '1st-Year B.S. Computer Engineering student at ADA University (ICPC Semi-Finalist team ADA U 6) & Technical Team Member at Azerbaijan Robotics Engineering Academy (AREA) managing branch operations, web portals (Texnobaba.az, crn.robot.org.az, anbarai.az), and electronics procurement.',
      highlights: 'ADA University B.S. CE · ICPC ADA U 6 · AREA Technical Team'
    }
  ];

  function seabedY(wx) {
    const raw = 326 + Math.sin(wx * 0.0045) * 18 + Math.cos(wx * 0.011) * 10;
    return Math.min(358, Math.max(296, raw));
  }

  /* ------------------------------------------------------------------------
     2. DOM REFERENCES
     ------------------------------------------------------------------------ */
  const missionShell = document.querySelector('.mission-shell');
  const depthValEl = document.getElementById('hud-depth-val');
  const xpValEl = document.getElementById('hud-xp-val');
  const xpBarEl = document.getElementById('hud-xp-bar');
  const beaconCountEl = document.getElementById('hud-beacons-val');
  const coordsEl = document.getElementById('hud-coords');

  const autoPilotBtn = document.getElementById('btn-autopilot');
  const unlockAllBtn = document.getElementById('btn-unlock-all');
  const pingBtn = document.getElementById('btn-ping-sonar');
  const resetBtn = document.getElementById('btn-reset-mission');

  const waypointBar = document.getElementById('waypoint-bar');
  const activePanel = document.getElementById('active-beacon-panel');
  const activeCode = document.getElementById('active-beacon-code');
  const activeTitle = document.getElementById('active-beacon-title');
  const activeDesc = document.getElementById('active-beacon-desc');
  const activeMeta = document.getElementById('active-beacon-meta');
  const beaconGrid = document.getElementById('beacon-cards-grid');

  /* ------------------------------------------------------------------------
     3. EXPEDITION STATE
     ------------------------------------------------------------------------ */
  const rov = {
    x: 160,
    y: 190,
    vx: 0,
    vy: 0,
    facing: 1,
    pitch: 0,
    speed: 265,
    target: null
  };

  let cameraX = 0;
  const keys = Object.create(null);
  const pulses = [];
  const bubbles = [];
  const snow = [];
  const oilDroplets = [];
  const unlockedSet = new Set();
  let selectedId = null;
  let pilotControlsActive = false;
  let bubbleTimer = 0;

  const autoPilot = {
    active: false,
    queue: [],
    currentIdx: 0,
    dwellTimer: 0,
    pingedCurrent: false
  };

  // Marine snow particles across world viewport
  for (let i = 0; i < 64; i++) {
    snow.push({
      x: Math.random() * VIEW_W,
      y: Math.random() * VIEW_H,
      r: 0.7 + Math.random() * 1.5,
      speedY: 5 + Math.random() * 10,
      parallax: 0.25 + Math.random() * 0.55,
      alpha: 0.12 + Math.random() * 0.22
    });
  }

  // Rising hydrocarbon droplets at Landmark 4 (Oil-Spill Plume)
  const plumeLandmark = LANDMARKS[3];
  for (let i = 0; i < 18; i++) {
    oilDroplets.push({
      dx: (Math.random() - 0.5) * 44,
      offsetY: Math.random() * 115,
      r: 2.5 + Math.random() * 3.5,
      speed: 22 + Math.random() * 20
    });
  }

  /* ------------------------------------------------------------------------
     4. WAYPOINTS, TELEMETRY HUD & DOSSIER CARDS
     ------------------------------------------------------------------------ */
  function renderWaypoints() {
    if (!waypointBar) return;
    waypointBar.innerHTML = '';

    LANDMARKS.forEach(function (b, idx) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className =
        'waypoint-pill' +
        (unlockedSet.has(b.id) ? ' unlocked' : '') +
        (selectedId === b.id ? ' active' : '');
      btn.textContent = b.year + ' · ' + b.depthLabel;
      btn.setAttribute('aria-label', 'Pilot ROV to ' + b.title);

      btn.addEventListener('click', function () {
        stopAutoPilot();
        rov.target = {
          x: b.x - 70,
          y: Math.min(seabedY(b.x) - 82, 215),
          pingOnArrive: true
        };
        if (unlockedSet.has(b.id)) {
          selectLandmark(b.id);
        } else {
          autoPilot.currentIdx = idx;
        }
      });

      waypointBar.appendChild(btn);
    });
  }

  function renderBeaconCards() {
    if (!beaconGrid) return;
    beaconGrid.innerHTML = '';

    LANDMARKS.forEach(function (b) {
      const isUnlocked = unlockedSet.has(b.id);
      const isSelected = selectedId === b.id;

      const card = document.createElement('article');
      card.className =
        'beacon-card ' +
        (isUnlocked ? 'unlocked' : 'locked') +
        (isSelected ? ' selected' : '');

      const head = document.createElement('div');
      head.className = 'beacon-card-head';

      const badge = document.createElement('span');
      badge.className = 'badge';
      badge.textContent = b.year + ' · ' + b.depthLabel;

      const status = document.createElement('span');
      status.className = 'mono';
      status.style.fontSize = '0.7rem';
      status.style.color = isUnlocked ? '#38BDF8' : '#64748B';
      status.textContent = isUnlocked ? 'SCANNED' : 'UNDISCOVERED';

      head.appendChild(badge);
      head.appendChild(status);

      const title = document.createElement('h3');
      title.textContent = isUnlocked ? b.title : 'Uncharted Seabed Landmark';

      const desc = document.createElement('p');
      desc.textContent = isUnlocked
        ? b.summary
        : 'Pilot the ROV east to ' + b.depthLabel + ' or use Auto-Pilot Dive / Unlock Full Dossier.';

      card.appendChild(head);
      card.appendChild(title);
      card.appendChild(desc);

      if (isUnlocked) {
        card.style.cursor = 'pointer';
        card.setAttribute('tabindex', '0');
        card.addEventListener('click', function () {
          selectLandmark(b.id);
        });
        card.addEventListener('keydown', function (evt) {
          if (evt.key === 'Enter' || evt.key === ' ') {
            evt.preventDefault();
            selectLandmark(b.id);
          }
        });
      }

      beaconGrid.appendChild(card);
    });
  }

  function updateHudTelemetry() {
    const count = unlockedSet.size;
    const xp = count * 150;
    const maxXp = LANDMARKS.length * 150;
    const pct = Math.round((xp / maxXp) * 100);

    if (xpValEl) xpValEl.textContent = xp + ' / ' + maxXp + ' XP';
    if (xpBarEl) xpBarEl.style.width = pct + '%';
    if (beaconCountEl) beaconCountEl.textContent = count + ' / ' + LANDMARKS.length;

    renderWaypoints();
    renderBeaconCards();
  }

  function selectLandmark(id) {
    const b = LANDMARKS.find(function (item) { return item.id === id; });
    if (!b || !activePanel) return;

    selectedId = id;
    activePanel.classList.add('unlocked');
    activeCode.textContent = b.code + ' // ' + b.year + ' · ' + b.depthLabel;
    activeTitle.textContent = b.title;
    activeDesc.textContent = b.summary;
    activeMeta.textContent = b.highlights;

    renderWaypoints();
    renderBeaconCards();
  }

  function unlockLandmark(landmark) {
    const isNew = !unlockedSet.has(landmark.id);
    if (isNew) {
      unlockedSet.add(landmark.id);
      updateHudTelemetry();
    }
    if (isNew || selectedId === null) {
      selectLandmark(landmark.id);
    }
  }

  /* ------------------------------------------------------------------------
     5. SONAR, AUTO-PILOT DIVE, UNLOCK ALL & RESET
     ------------------------------------------------------------------------ */
  function triggerSonarPing() {
    pulses.push({
      x: rov.x + rov.facing * 20,
      y: rov.y,
      radius: 16,
      maxRadius: 280,
      speed: 330,
      alpha: 0.95
    });
  }

  function startAutoPilot() {
    const remaining = LANDMARKS.filter(function (b) { return !unlockedSet.has(b.id); });
    autoPilot.queue = remaining.length ? remaining.slice() : LANDMARKS.slice();
    autoPilot.currentIdx = 0;
    autoPilot.dwellTimer = 0;
    autoPilot.pingedCurrent = false;
    autoPilot.active = true;
    rov.target = null;

    if (autoPilotBtn) {
      autoPilotBtn.classList.add('active');
      autoPilotBtn.textContent = 'Stop Auto-Pilot';
    }
  }

  function stopAutoPilot() {
    autoPilot.active = false;
    if (autoPilotBtn) {
      autoPilotBtn.classList.remove('active');
      autoPilotBtn.textContent = 'Auto-Pilot Dive';
    }
  }

  function unlockAllDossier() {
    stopAutoPilot();
    LANDMARKS.forEach(function (b) {
      unlockedSet.add(b.id);
    });
    triggerSonarPing();
    updateHudTelemetry();
    selectLandmark('b4');
  }

  function resetMission() {
    stopAutoPilot();
    unlockedSet.clear();
    selectedId = null;
    pulses.length = 0;
    bubbles.length = 0;
    rov.x = 160;
    rov.y = 190;
    rov.vx = 0;
    rov.vy = 0;
    rov.facing = 1;
    rov.pitch = 0;
    rov.target = null;
    cameraX = 0;

    if (activePanel) {
      activePanel.classList.remove('unlocked');
      activeCode.textContent = 'EXPEDITION READY // 2022 → 2026';
      activeTitle.textContent = 'Pilot the ROV Across the Seabed';
      activeDesc.textContent =
        'Use A/D or Left/Right Arrows to cruise from 100m (2022) to 1000m (2026), W/S to adjust depth, SPACE to ping UV-LED sonar, or press Auto-Pilot Dive for a guided tour.';
      activeMeta.textContent = 'Click any depth pill above or anywhere inside the ocean to navigate.';
    }
    updateHudTelemetry();
  }

  if (autoPilotBtn) {
    autoPilotBtn.addEventListener('click', function () {
      if (autoPilot.active) {
        stopAutoPilot();
      } else {
        startAutoPilot();
      }
    });
  }

  if (unlockAllBtn) {
    unlockAllBtn.addEventListener('click', unlockAllDossier);
  }

  if (pingBtn) {
    pingBtn.addEventListener('click', triggerSonarPing);
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', resetMission);
  }

  /* ------------------------------------------------------------------------
     6. INPUT HANDLERS (SAFE WITH CTRL+K PALETTE & PAGE SCROLL)
     ------------------------------------------------------------------------ */
  function isOverlayOrInputActive(evt) {
    const tag = evt.target && evt.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
    if (document.querySelector('.cmdk-backdrop.open, .modal-backdrop.open')) return true;
    return false;
  }

  window.addEventListener('keydown', function (evt) {
    if (evt.ctrlKey || evt.metaKey || evt.altKey) return;
    if (isOverlayOrInputActive(evt)) return;

    const k = evt.key.toLowerCase();
    if (['w', 'a', 's', 'd'].indexOf(k) !== -1) {
      keys[k] = true;
      rov.target = null;
      stopAutoPilot();
    }

    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright'].indexOf(k) !== -1) {
      if (pilotControlsActive || document.activeElement === canvas) {
        evt.preventDefault();
        keys[k] = true;
        rov.target = null;
        stopAutoPilot();
      }
    }

    if (evt.code === 'Space') {
      if (document.activeElement === canvas) {
        evt.preventDefault();
        triggerSonarPing();
      }
    }
  });

  window.addEventListener('keyup', function (evt) {
    keys[evt.key.toLowerCase()] = false;
  });

  document.addEventListener('pointerdown', function (evt) {
    if (missionShell && !missionShell.contains(evt.target)) {
      pilotControlsActive = false;
    }
  });

  canvas.addEventListener('pointerdown', function (evt) {
    pilotControlsActive = true;
    canvas.focus();
    stopAutoPilot();

    const rect = canvas.getBoundingClientRect();
    const localX = (evt.clientX - rect.left) * (VIEW_W / rect.width);
    const localY = (evt.clientY - rect.top) * (VIEW_H / rect.height);
    const worldX = Math.max(40, Math.min(WORLD_W - 40, cameraX + localX));
    const worldY = Math.max(46, Math.min(seabedY(worldX) - 34, localY));

    rov.target = { x: worldX, y: worldY, pingOnArrive: false };

    LANDMARKS.forEach(function (b) {
      if (Math.abs(worldX - b.x) < 60) {
        rov.target.pingOnArrive = true;
      }
    });
  });

  const dpadMap = { up: 'w', down: 's', left: 'a', right: 'd' };
  document.querySelectorAll('[data-dpad]').forEach(function (btn) {
    const mapped = dpadMap[btn.getAttribute('data-dpad')];
    if (!mapped) return;

    const press = function (e) {
      e.preventDefault();
      pilotControlsActive = true;
      stopAutoPilot();
      keys[mapped] = true;
      rov.target = null;
    };
    const release = function () {
      keys[mapped] = false;
    };

    btn.addEventListener('pointerdown', press);
    btn.addEventListener('pointerup', release);
    btn.addEventListener('pointerleave', release);
    btn.addEventListener('pointercancel', release);
  });

  /* ------------------------------------------------------------------------
     7. SIMULATION UPDATE LOOP
     ------------------------------------------------------------------------ */
  function spawnBubble() {
    bubbles.push({
      x: rov.x - rov.facing * 28 + (Math.random() - 0.5) * 6,
      y: rov.y + (Math.random() - 0.5) * 8,
      r: 1.5 + Math.random() * 2.5,
      vx: -rov.facing * (18 + Math.random() * 22),
      vy: -(24 + Math.random() * 24),
      alpha: 0.65
    });
  }

  function update(dt) {
    let dx = 0;
    let dy = 0;

    if (keys['d'] || keys['arrowright']) dx += 1;
    if (keys['a'] || keys['arrowleft']) dx -= 1;
    if (keys['w'] || keys['arrowup']) dy -= 1;
    if (keys['s'] || keys['arrowdown']) dy += 1;

    if (dx !== 0 || dy !== 0) {
      const len = Math.hypot(dx, dy);
      dx /= len;
      dy /= len;
      rov.vx = dx * rov.speed;
      rov.vy = dy * rov.speed * 0.82;
      if (dx > 0.05) rov.facing = 1;
      else if (dx < -0.05) rov.facing = -1;
    } else if (autoPilot.active && autoPilot.queue.length) {
      const targetBm = autoPilot.queue[autoPilot.currentIdx];
      if (!targetBm) {
        stopAutoPilot();
      } else {
        const goalX = targetBm.x - 74;
        const goalY = Math.min(seabedY(targetBm.x) - 82, 220);
        const tx = goalX - rov.x;
        const ty = goalY - rov.y;
        const dist = Math.hypot(tx, ty);

        if (dist > 14) {
          const spd = 235;
          rov.vx = (tx / dist) * spd;
          rov.vy = (ty / dist) * spd;
          if (Math.abs(tx) > 6) rov.facing = tx >= 0 ? 1 : -1;
        } else {
          rov.vx *= 0.8;
          rov.vy *= 0.8;
          rov.facing = 1;
          if (!autoPilot.pingedCurrent) {
            triggerSonarPing();
            unlockLandmark(targetBm);
            autoPilot.pingedCurrent = true;
          }
          autoPilot.dwellTimer += dt;
          if (autoPilot.dwellTimer >= 1.65) {
            autoPilot.currentIdx += 1;
            autoPilot.dwellTimer = 0;
            autoPilot.pingedCurrent = false;
            if (autoPilot.currentIdx >= autoPilot.queue.length) {
              stopAutoPilot();
            }
          }
        }
      }
    } else if (rov.target) {
      const tx = rov.target.x - rov.x;
      const ty = rov.target.y - rov.y;
      const dist = Math.hypot(tx, ty);
      if (dist > 10) {
        rov.vx = (tx / dist) * rov.speed;
        rov.vy = (ty / dist) * rov.speed;
        if (Math.abs(tx) > 4) rov.facing = tx >= 0 ? 1 : -1;
      } else {
        if (rov.target.pingOnArrive) triggerSonarPing();
        rov.target = null;
        rov.vx = 0;
        rov.vy = 0;
      }
    } else {
      rov.vx *= 0.88;
      rov.vy *= 0.88;
    }

    rov.x += rov.vx * dt;
    rov.y += rov.vy * dt;

    // Clamp to world and seabed clearance
    rov.x = Math.max(40, Math.min(WORLD_W - 40, rov.x));
    const maxAllowedY = seabedY(rov.x) - 34;
    rov.y = Math.max(48, Math.min(maxAllowedY, rov.y));

    // Hydrodynamic pitch tilt
    const targetPitch = Math.max(-0.22, Math.min(0.22, rov.vy * 0.0008));
    rov.pitch += (targetPitch - rov.pitch) * Math.min(1, dt * 8);

    // Thruster bubble trail when moving
    const speedMag = Math.hypot(rov.vx, rov.vy);
    if (speedMag > 25) {
      bubbleTimer += dt;
      if (bubbleTimer > 0.055) {
        bubbleTimer = 0;
        spawnBubble();
      }
    }

    // Smooth camera tracking
    const desiredCamX = Math.max(0, Math.min(WORLD_W - VIEW_W, rov.x - VIEW_W * 0.38));
    cameraX += (desiredCamX - cameraX) * Math.min(1, dt * 5.5);

    // Update live HUD depth readout (100m -> 1000m across WORLD_W)
    const progressRatio = Math.max(0, Math.min(1, (rov.x - 160) / (2890 - 160)));
    const depthMeters = Math.round(100 + progressRatio * 900);
    const eraYear = depthMeters < 220 ? '2022' : depthMeters < 400 ? '2024' : depthMeters < 560 ? '2025' : '2026';

    if (depthValEl) depthValEl.textContent = depthMeters + 'm · ' + eraYear;
    if (coordsEl) coordsEl.textContent = 'DEPTH: ' + depthMeters + 'm // ERA: ' + eraYear;

    // Check headlight / proximity discovery
    LANDMARKS.forEach(function (b) {
      const lx = b.x;
      const ly = seabedY(b.x) - 55;
      if (Math.abs(rov.x - lx) < 118 && Math.abs(rov.y - ly) < 145) {
        unlockLandmark(b);
      }
    });

    // Update bubbles
    for (let i = bubbles.length - 1; i >= 0; i--) {
      const bb = bubbles[i];
      bb.x += bb.vx * dt;
      bb.y += bb.vy * dt;
      bb.alpha -= dt * 0.55;
      if (bb.alpha <= 0 || bb.y < 10) bubbles.splice(i, 1);
    }

    // Update marine snow
    for (let i = 0; i < snow.length; i++) {
      snow[i].y -= snow[i].speedY * dt;
      if (snow[i].y < 0) {
        snow[i].y = VIEW_H;
        snow[i].x = Math.random() * VIEW_W;
      }
    }

    // Update oil droplets
    for (let i = 0; i < oilDroplets.length; i++) {
      oilDroplets[i].offsetY += oilDroplets[i].speed * dt;
      if (oilDroplets[i].offsetY > 118) {
        oilDroplets[i].offsetY = 0;
        oilDroplets[i].dx = (Math.random() - 0.5) * 44;
      }
    }

    // Expand sonar pulses & unlock landmarks in range
    for (let i = pulses.length - 1; i >= 0; i--) {
      const p = pulses[i];
      p.radius += p.speed * dt;
      p.alpha = Math.max(0, 1 - p.radius / p.maxRadius);

      LANDMARKS.forEach(function (b) {
        const ly = seabedY(b.x) - 48;
        const d = Math.hypot(b.x - p.x, ly - p.y);
        if (d <= p.radius + 18 && d <= p.maxRadius * 0.95) {
          unlockLandmark(b);
        }
      });

      if (p.radius >= p.maxRadius) pulses.splice(i, 1);
    }
  }

  /* ------------------------------------------------------------------------
     8. RENDERING (PARALLAX OCEAN, LANDMARKS, UV PLUME & SIDE-VIEW ROV)
     ------------------------------------------------------------------------ */
  function drawParallaxLayer(parallax, baseY, amp1, amp2, fill) {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(0, VIEW_H);
    for (let sx = 0; sx <= VIEW_W; sx += 24) {
      const wx = sx + cameraX * parallax;
      const y = baseY + Math.sin(wx * 0.0038) * amp1 + Math.cos(wx * 0.0085) * amp2;
      ctx.lineTo(sx, y);
    }
    ctx.lineTo(VIEW_W, VIEW_H);
    ctx.closePath();
    ctx.fill();
  }

  function isPlumeIlluminated() {
    const px = plumeLandmark.x;
    const py = seabedY(px) - 55;
    const dist = Math.hypot(px - rov.x, py - rov.y);
    const inCone = (px - rov.x) * rov.facing > -20 && dist < 245;
    const inPulse = pulses.some(function (p) {
      return Math.hypot(px - p.x, py - p.y) < p.radius + 45;
    });
    return inCone || inPulse || unlockedSet.has(plumeLandmark.id);
  }

  function drawLandmark(b, sx, groundY, now) {
    const unlocked = unlockedSet.has(b.id);
    const selected = selectedId === b.id;
    const strokeAccent = unlocked ? '#38BDF8' : 'rgba(148, 163, 184, 0.55)';

    ctx.save();
    ctx.translate(sx, groundY);

    if (b.kind === 'buoy') {
      // Mooring line + telemetry buoy
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.4)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -48);
      ctx.stroke();

      ctx.fillStyle = '#111827';
      ctx.strokeStyle = strokeAccent;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(-16, -78, 32, 32, 8) : ctx.rect(-16, -78, 32, 32);
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, -78);
      ctx.lineTo(0, -98);
      ctx.stroke();

      ctx.fillStyle = unlocked ? '#38BDF8' : '#64748B';
      ctx.beginPath();
      ctx.arc(0, -101, 4.5 + Math.sin(now * 0.005) * 1.2, 0, Math.PI * 2);
      ctx.fill();
    } else if (b.kind === 'monolith') {
      // Algorithmic Data Monolith with binary tree etching
      ctx.fillStyle = '#111827';
      ctx.strokeStyle = strokeAccent;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-20, 0);
      ctx.lineTo(-14, -92);
      ctx.lineTo(14, -92);
      ctx.lineTo(20, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = unlocked ? '#38BDF8' : 'rgba(56, 189, 248, 0.3)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, -72);
      ctx.lineTo(-8, -50);
      ctx.moveTo(0, -72);
      ctx.lineTo(8, -50);
      ctx.moveTo(-8, -50);
      ctx.lineTo(-8, -28);
      ctx.moveTo(8, -50);
      ctx.lineTo(8, -28);
      ctx.stroke();
    } else if (b.kind === 'arch') {
      // SAF DeepDive Underwater Robotics Gate
      ctx.strokeStyle = strokeAccent;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-28, 0);
      ctx.lineTo(-28, -74);
      ctx.arc(0, -74, 28, Math.PI, 0, false);
      ctx.lineTo(28, 0);
      ctx.stroke();

      ctx.fillStyle = unlocked ? '#38BDF8' : '#64748B';
      ctx.beginPath();
      ctx.arc(-28, -68, 3.5, 0, Math.PI * 2);
      ctx.arc(28, -68, 3.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (b.kind === 'plume') {
      // Subsea Manifold + Fluorescent Oil-Spill Plume
      const lit = isPlumeIlluminated();
      ctx.fillStyle = '#111827';
      ctx.strokeStyle = strokeAccent;
      ctx.lineWidth = 2;
      ctx.fillRect(-24, -22, 48, 22);
      ctx.strokeRect(-24, -22, 48, 22);

      for (let i = 0; i < oilDroplets.length; i++) {
        const d = oilDroplets[i];
        const dy = -26 - d.offsetY;
        const alpha = Math.max(0.1, 1 - d.offsetY / 120);
        ctx.fillStyle = lit
          ? 'rgba(167, 139, 250, ' + (alpha * 0.85) + ')'
          : 'rgba(100, 116, 139, ' + (alpha * 0.45) + ')';
        ctx.beginPath();
        ctx.arc(d.dx, dy, d.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (lit) {
        // OpenCV fluorescence detection bounding box
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.78)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([5, 4]);
        ctx.strokeRect(-32, -138, 64, 108);
        ctx.setLineDash([]);
        ctx.font = '600 9px "JetBrains Mono", monospace';
        ctx.fillStyle = '#A78BFA';
        ctx.textAlign = 'center';
        ctx.fillText('UV-LED MASK', 0, -144);
      }
    } else if (b.kind === 'lab') {
      // Benthic PCB & Telemetry Pod
      ctx.fillStyle = '#111827';
      ctx.strokeStyle = strokeAccent;
      ctx.lineWidth = 2;
      ctx.fillRect(-26, -54, 52, 54);
      ctx.strokeRect(-26, -54, 52, 54);

      // IC chip & antenna
      ctx.strokeStyle = unlocked ? '#38BDF8' : 'rgba(148, 163, 184, 0.45)';
      ctx.lineWidth = 1.8;
      ctx.strokeRect(-11, -38, 22, 22);
      ctx.beginPath();
      ctx.moveTo(14, -54);
      ctx.lineTo(14, -84);
      ctx.stroke();

      ctx.fillStyle = unlocked ? '#38BDF8' : '#64748B';
      ctx.beginPath();
      ctx.arc(14, -86, 3.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (b.kind === 'base') {
      // Geodesic Subsea Command Dome (ADA & AREA)
      ctx.fillStyle = '#111827';
      ctx.strokeStyle = strokeAccent;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, 0, 42, Math.PI, 0, false);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Illuminated viewports
      ctx.fillStyle = unlocked ? '#38BDF8' : '#475569';
      ctx.fillRect(-20, -22, 10, 7);
      ctx.fillRect(-5, -22, 10, 7);
      ctx.fillRect(10, -22, 10, 7);

      // Comms mast
      ctx.strokeStyle = strokeAccent;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -42);
      ctx.lineTo(0, -76);
      ctx.stroke();
    }

    // Landmark Label Tag
    const labelY = b.kind === 'plume' ? -158 : b.kind === 'buoy' ? -116 : -106;
    ctx.font = '600 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = selected ? '#38BDF8' : unlocked ? '#F8FAFC' : '#94A3B8';
    ctx.fillText(b.year + ' · ' + b.depthLabel, 0, labelY);

    ctx.restore();
  }

  function drawROV(sx, sy) {
    ctx.save();
    ctx.translate(sx, sy);
    ctx.scale(rov.facing, 1);
    ctx.rotate(rov.pitch);

    // Volumetric UV-LED + Cyan Headlight Cone
    const cone = ctx.createLinearGradient(22, 0, 230, 0);
    cone.addColorStop(0, 'rgba(167, 139, 250, 0.28)');
    cone.addColorStop(0.45, 'rgba(56, 189, 248, 0.14)');
    cone.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = cone;
    ctx.beginPath();
    ctx.moveTo(22, -6);
    ctx.lineTo(235, -62);
    ctx.lineTo(235, 62);
    ctx.lineTo(22, 6);
    ctx.closePath();
    ctx.fill();

    // OpenSCAD Buoyancy Skid & Frame
    ctx.strokeStyle = '#64748B';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-22, 16);
    ctx.lineTo(20, 16);
    ctx.moveTo(-14, 10);
    ctx.lineTo(-16, 16);
    ctx.moveTo(12, 10);
    ctx.lineTo(14, 16);
    ctx.stroke();

    // Main ROV Hull
    ctx.fillStyle = '#111827';
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(-24, -12, 46, 24, 7);
    } else {
      ctx.rect(-24, -12, 46, 24);
    }
    ctx.fill();
    ctx.stroke();

    // Vertical Heave Thruster Shroud (top)
    ctx.fillStyle = '#162032';
    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 1.6;
    ctx.fillRect(-8, -18, 16, 6);
    ctx.strokeRect(-8, -18, 16, 6);

    // Rear Surge Thruster Shroud
    ctx.fillRect(-31, -8, 7, 16);
    ctx.strokeRect(-31, -8, 7, 16);

    // Front Camera Dome + UV-LED Emitter
    ctx.fillStyle = '#38BDF8';
    ctx.beginPath();
    ctx.arc(21, 1, 5.5, -Math.PI / 2, Math.PI / 2);
    ctx.fill();

    ctx.fillStyle = '#A78BFA';
    ctx.beginPath();
    ctx.arc(19, -7, 3, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function draw(now) {
    // Deep ocean depth gradient
    const sky = ctx.createLinearGradient(0, 0, 0, VIEW_H);
    sky.addColorStop(0, '#091426');
    sky.addColorStop(0.65, '#070E1B');
    sky.addColorStop(1, '#04070E');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    // Subtle horizontal depth contour lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.lineWidth = 1;
    ctx.font = '500 10px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(148, 163, 184, 0.35)';
    ctx.textAlign = 'left';
    for (let y = 80; y <= 280; y += 70) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(VIEW_W, y);
      ctx.stroke();
    }

    // Parallax mountain ridges
    drawParallaxLayer(0.24, 248, 28, 14, '#0B1526');
    drawParallaxLayer(0.52, 286, 22, 12, '#0D192D');

    // Marine snow particulates
    for (let i = 0; i < snow.length; i++) {
      const pt = snow[i];
      const sx = ((pt.x - cameraX * pt.parallax) % VIEW_W + VIEW_W) % VIEW_W;
      ctx.fillStyle = 'rgba(203, 213, 225, ' + pt.alpha + ')';
      ctx.beginPath();
      ctx.arc(sx, pt.y, pt.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Foreground Seabed Terrain
    ctx.fillStyle = '#0F1A2C';
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, VIEW_H);
    for (let sx = 0; sx <= VIEW_W; sx += 16) {
      ctx.lineTo(sx, seabedY(cameraX + sx));
    }
    ctx.lineTo(VIEW_W, VIEW_H);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    for (let sx = 0; sx <= VIEW_W; sx += 16) {
      const y = seabedY(cameraX + sx);
      if (sx === 0) ctx.moveTo(sx, y);
      else ctx.lineTo(sx, y);
    }
    ctx.stroke();

    // Landmarks along seabed
    LANDMARKS.forEach(function (b) {
      const sx = b.x - cameraX;
      if (sx > -120 && sx < VIEW_W + 120) {
        drawLandmark(b, sx, seabedY(b.x), now);
      }
    });

    // Click target reticle
    if (rov.target) {
      const tx = rov.target.x - cameraX;
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(tx, rov.target.y, 9 + Math.sin(now * 0.01) * 2.5, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Sonar UV-LED + Cyan pulses
    for (let i = 0; i < pulses.length; i++) {
      const p = pulses[i];
      const px = p.x - cameraX;
      ctx.strokeStyle = 'rgba(167, 139, 250, ' + (p.alpha * 0.85) + ')';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(px, p.y, p.radius, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(56, 189, 248, ' + (p.alpha * 0.7) + ')';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(px, p.y, Math.max(2, p.radius - 12), 0, Math.PI * 2);
      ctx.stroke();
    }

    // Thruster Bubbles
    for (let i = 0; i < bubbles.length; i++) {
      const bb = bubbles[i];
      const bx = bb.x - cameraX;
      ctx.strokeStyle = 'rgba(203, 213, 225, ' + bb.alpha + ')';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(bx, bb.y, bb.r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Side-view ROV
    drawROV(rov.x - cameraX, rov.y);
  }

  let lastTime = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    update(dt);
    draw(now);
    requestAnimationFrame(loop);
  }

  updateHudTelemetry();
  requestAnimationFrame(loop);
})();
