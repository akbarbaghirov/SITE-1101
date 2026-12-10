/* ==========================================================================
   INTERACTIVE SUBSEA ROV SONAR & TELEMETRY MISSION
   about.html — Pure HTML5 <canvas> + Vanilla ES6+ JS
   ========================================================================== */

(function () {
  'use strict';

  const canvas = document.getElementById('rov-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');

  /* ------------------------------------------------------------------------
     1. SIX TELEMETRY BEACONS (CAREER & TECHNICAL MILESTONES)
     ------------------------------------------------------------------------ */
  const BEACONS = [
    {
      id: 'b1',
      code: 'BEACON 01',
      year: '2022',
      title: 'VEX IQ World Stage (USA)',
      moduleId: 'mod-vex',
      moduleName: 'Pixhawk Core',
      xRatio: 0.17,
      yRatio: 0.25,
      summary:
        'National 2nd Place & Official Global Finalist representing Azerbaijan at the VEX IQ World Championship in the United States; earned the SAF 2022 Excellence Award.',
      highlights: 'USA World Finalist · National 2nd Place · SAF 2022 Excellence Award'
    },
    {
      id: 'b2',
      code: 'BEACON 02',
      year: '2024–2026',
      title: 'Algorithmic Foundations & RFO',
      moduleId: 'mod-algo',
      moduleName: 'STM32 Co-Processor',
      xRatio: 0.50,
      yRatio: 0.20,
      summary:
        'Bronze Medalist & Finalist at the Republic Subject Olympiads (RFO) in Informatics; competitive programming in C++ (1549 Codeforces rating, 93rd global Div. 2 finish) and mentoring younger students for the Azercell Cup.',
      highlights: 'RFO Bronze Medal · Codeforces 1549 · 93rd Global Div. 2 · Azercell Cup Mentor'
    },
    {
      id: 'b3',
      code: 'BEACON 03',
      year: '2025',
      title: 'STEAM Azerbaijan Festival (SAF)',
      moduleId: 'mod-saf',
      moduleName: 'OpenCV Vision',
      xRatio: 0.83,
      yRatio: 0.26,
      summary:
        "1st Place in Steam'ool Olympiad & Best Team Award in DeepDive underwater robotics category; AKTA Cyber Summer School 2025 graduate.",
      highlights: "SAF 2025 Steam'ool 1st · DeepDive Best Team · AKTA Cyber Graduate"
    },
    {
      id: 'b4',
      code: 'BEACON 04',
      year: '2026',
      title: '"Sabahın Alimləri" & AROVC National Champion',
      moduleId: 'mod-rov',
      moduleName: 'UV-LED Array',
      xRatio: 0.20,
      yRatio: 0.74,
      summary:
        '1st Place in Robotics & AI at XV "Sabahın Alimləri" National Competition and 1st Place National Champion at Azerbaijan ROV Challenge (AROVC) with a custom subsea oil-spill detection ROV using UV-LED fluorescence masking and OpenCV.',
      highlights: 'Sabahın Alimləri 1st · AROVC 2026 Champion · UV-LED + OpenCV Masking'
    },
    {
      id: 'b5',
      code: 'BEACON 05',
      year: '2025–2026',
      title: 'Embedded Hardware, PCBs & Java Systems',
      moduleId: 'mod-pcb',
      moduleName: 'KiCad ESC',
      xRatio: 0.52,
      yRatio: 0.78,
      summary:
        'Register-level STM32F103C8T6 (Blue Pill), ESP32/ESP8266 custom MAVLink flight controllers, Milk-V Duo S vision tracking, KiCad 9 custom PCB design (dev boards & 20A 3-phase ESCs), OpenSCAD 3D printing, and Java Minecraft technical modding.',
      highlights: 'STM32 Bare-Metal · KiCad 9 20A ESC · Milk-V Duo S · Java Modding'
    },
    {
      id: 'b6',
      code: 'BEACON 06',
      year: '2026–Present',
      title: 'ADA University & AREA Technical Team',
      moduleId: 'mod-area',
      moduleName: 'AREA Ops Module',
      xRatio: 0.82,
      yRatio: 0.72,
      summary:
        '1st-Year B.S. Computer Engineering student at ADA University (ICPC Semi-Finalist team ADA U 6) & Technical Team Member at Azerbaijan Robotics Engineering Academy (AREA) managing web platforms, electronics procurement, and robotics operations.',
      highlights: 'ADA University B.S. CE · ICPC ADA U 6 · AREA Technical Operations'
    }
  ];

  /* ------------------------------------------------------------------------
     2. DOM REFERENCES
     ------------------------------------------------------------------------ */
  const xpValEl = document.getElementById('hud-xp-val');
  const xpBarEl = document.getElementById('hud-xp-bar');
  const beaconCountEl = document.getElementById('hud-beacons-val');
  const coordsEl = document.getElementById('hud-coords');
  const pingBtn = document.getElementById('btn-ping-sonar');
  const unlockAllBtn = document.getElementById('btn-unlock-all');
  const resetBtn = document.getElementById('btn-reset-mission');

  const activePanel = document.getElementById('active-beacon-panel');
  const activeCode = document.getElementById('active-beacon-code');
  const activeTitle = document.getElementById('active-beacon-title');
  const activeDesc = document.getElementById('active-beacon-desc');
  const activeMeta = document.getElementById('active-beacon-meta');
  const beaconGrid = document.getElementById('beacon-cards-grid');

  /* ------------------------------------------------------------------------
     3. SIMULATION STATE
     ------------------------------------------------------------------------ */
  const LOGICAL_W = 800;
  const LOGICAL_H = 500;
  canvas.width = LOGICAL_W;
  canvas.height = LOGICAL_H;

  const rov = {
    x: LOGICAL_W * 0.5,
    y: LOGICAL_H * 0.5,
    vx: 0,
    vy: 0,
    angle: -Math.PI / 2,
    speed: 225,
    target: null
  };

  const keys = Object.create(null);
  const pulses = [];
  const particles = [];
  const unlockedSet = new Set();
  let selectedBeaconId = null;
  let pilotControlsActive = false;

  // Ambient marine particulates for depth perception
  for (let i = 0; i < 42; i++) {
    particles.push({
      x: Math.random() * LOGICAL_W,
      y: Math.random() * LOGICAL_H,
      r: 0.8 + Math.random() * 1.8,
      drift: 6 + Math.random() * 12,
      alpha: 0.14 + Math.random() * 0.25
    });
  }

  /* ------------------------------------------------------------------------
     4. UI RENDERING HELPERS
     ------------------------------------------------------------------------ */
  function renderBeaconCards() {
    if (!beaconGrid) return;
    beaconGrid.innerHTML = '';

    BEACONS.forEach(function (b) {
      const isUnlocked = unlockedSet.has(b.id);
      const isSelected = selectedBeaconId === b.id;

      const card = document.createElement('article');
      card.className =
        'beacon-card ' +
        (isUnlocked ? 'unlocked' : 'locked') +
        (isSelected ? ' selected' : '');

      const head = document.createElement('div');
      head.className = 'beacon-card-head';

      const badge = document.createElement('span');
      badge.className = 'badge ' + (isUnlocked ? 'badge-emerald' : '');
      badge.textContent = b.code + ' [' + b.year + ']';

      const modTag = document.createElement('span');
      modTag.className = 'mono';
      modTag.style.fontSize = '0.7rem';
      modTag.style.color = isUnlocked ? '#06B6D4' : '#64748B';
      modTag.textContent = isUnlocked ? '+ ' + b.moduleName : 'SIGNAL ENCRYPTED';

      head.appendChild(badge);
      head.appendChild(modTag);

      const title = document.createElement('h3');
      title.textContent = isUnlocked ? b.title : 'Submerged Telemetry Beacon';

      const desc = document.createElement('p');
      desc.textContent = isUnlocked
        ? b.summary
        : 'Pilot the ROV near this sector coordinate and press SPACE or "PING UV-LED SONAR" to decrypt milestone data.';

      card.appendChild(head);
      card.appendChild(title);
      card.appendChild(desc);

      if (isUnlocked) {
        card.style.cursor = 'pointer';
        card.setAttribute('tabindex', '0');
        card.addEventListener('click', function () {
          selectBeacon(b.id);
        });
        card.addEventListener('keydown', function (evt) {
          if (evt.key === 'Enter' || evt.key === ' ') {
            evt.preventDefault();
            selectBeacon(b.id);
          }
        });
      }

      beaconGrid.appendChild(card);
    });
  }

  function updateHudTelemetry() {
    const count = unlockedSet.size;
    const xp = count * 150;
    const maxXp = BEACONS.length * 150;
    const pct = Math.round((xp / maxXp) * 100);

    if (xpValEl) xpValEl.textContent = xp + ' / ' + maxXp + ' XP';
    if (xpBarEl) xpBarEl.style.width = pct + '%';
    if (beaconCountEl) beaconCountEl.textContent = count + ' / ' + BEACONS.length + ' LOCKED';

    BEACONS.forEach(function (b) {
      const unlocked = unlockedSet.has(b.id);
      const chip = document.querySelector('[data-module-chip="' + b.moduleId + '"]');
      const svgPart = document.getElementById(b.moduleId);
      if (chip) chip.classList.toggle('installed', unlocked);
      if (svgPart) svgPart.classList.toggle('installed', unlocked);
    });

    renderBeaconCards();
  }

  function selectBeacon(beaconId) {
    const b = BEACONS.find(function (item) { return item.id === beaconId; });
    if (!b || !activePanel) return;

    selectedBeaconId = beaconId;
    activePanel.classList.add('unlocked');
    activeCode.textContent = b.code + ' [' + b.year + '] // MODULE INSTALLED: ' + b.moduleName.toUpperCase();
    activeTitle.textContent = b.title;
    activeDesc.textContent = b.summary;
    activeMeta.textContent = b.highlights;
    renderBeaconCards();
  }

  function unlockBeacon(beacon) {
    const newlyUnlocked = !unlockedSet.has(beacon.id);
    if (newlyUnlocked) {
      unlockedSet.add(beacon.id);
      updateHudTelemetry();
    }
    selectBeacon(beacon.id);
  }

  /* ------------------------------------------------------------------------
     5. SONAR PING & FAIL-SAFE UNLOCK ALL
     ------------------------------------------------------------------------ */
  function triggerSonarPing() {
    pulses.push({
      x: rov.x,
      y: rov.y,
      radius: 14,
      maxRadius: 235,
      speed: 290,
      alpha: 0.95
    });
  }

  function unlockAllTelemetry() {
    BEACONS.forEach(function (b) {
      unlockedSet.add(b.id);
    });
    triggerSonarPing();
    updateHudTelemetry();
    selectBeacon('b4'); // Spotlight flagship AROVC / Sabahin Alimleri beacon
  }

  function resetMission() {
    unlockedSet.clear();
    selectedBeaconId = null;
    pulses.length = 0;
    rov.x = LOGICAL_W * 0.5;
    rov.y = LOGICAL_H * 0.5;
    rov.target = null;
    rov.angle = -Math.PI / 2;

    if (activePanel) {
      activePanel.classList.remove('unlocked');
      activeCode.textContent = 'AWAITING SONAR LOCK // 0 OF 6 BEACONS SCANNED';
      activeTitle.textContent = 'Pilot ROV & Emit UV-LED Sonar Pulse';
      activeDesc.textContent =
        'Steer with WASD / Arrow Keys or click anywhere in the subsea grid. Trigger SPACE or PING UV-LED SONAR near glowing markers to install hardware modules and unlock career dossiers.';
      activeMeta.textContent = 'TIP: Use "UNLOCK ALL TELEMETRY" above for instant full-dossier grading.';
    }
    updateHudTelemetry();
  }

  if (pingBtn) {
    pingBtn.addEventListener('click', function () {
      triggerSonarPing();
    });
  }

  if (unlockAllBtn) {
    unlockAllBtn.addEventListener('click', unlockAllTelemetry);
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', resetMission);
  }

  /* ------------------------------------------------------------------------
     6. INPUT HANDLERS (WASD, ARROWS, SPACE, CANVAS CLICK, TOUCH D-PAD)
     ------------------------------------------------------------------------ */
  function isTypingInField(evt) {
    const tag = evt.target && evt.target.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
  }

  window.addEventListener('keydown', function (evt) {
    if (isTypingInField(evt)) return;
    const k = evt.key.toLowerCase();

    if (['w', 'a', 's', 'd'].indexOf(k) !== -1) {
      keys[k] = true;
      rov.target = null;
    }

    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright'].indexOf(k) !== -1) {
      if (pilotControlsActive || document.activeElement === canvas) {
        evt.preventDefault();
        keys[k] = true;
        rov.target = null;
      }
    }

    if (evt.code === 'Space') {
      if (pilotControlsActive || document.activeElement === canvas) {
        evt.preventDefault();
        triggerSonarPing();
      }
    }
  });

  window.addEventListener('keyup', function (evt) {
    const k = evt.key.toLowerCase();
    keys[k] = false;
  });

  canvas.addEventListener('pointerdown', function (evt) {
    pilotControlsActive = true;
    canvas.focus();
    const rect = canvas.getBoundingClientRect();
    const scaleX = LOGICAL_W / rect.width;
    const scaleY = LOGICAL_H / rect.height;
    const tx = (evt.clientX - rect.left) * scaleX;
    const ty = (evt.clientY - rect.top) * scaleY;

    rov.target = { x: tx, y: ty };

    // If user clicks directly near a beacon, also emit a sonar ping on arrival/click
    BEACONS.forEach(function (b) {
      const bx = b.xRatio * LOGICAL_W;
      const by = b.yRatio * LOGICAL_H;
      if (Math.hypot(tx - bx, ty - by) < 34) {
        if (Math.hypot(rov.x - bx, rov.y - by) < 175) {
          triggerSonarPing();
        }
      }
    });
  });

  // Touch / Mouse D-Pad buttons
  const dpadMap = {
    up: 'w',
    down: 's',
    left: 'a',
    right: 'd'
  };

  document.querySelectorAll('[data-dpad]').forEach(function (btn) {
    const dir = btn.getAttribute('data-dpad');
    const mapped = dpadMap[dir];
    if (!mapped) return;

    const press = function (e) {
      e.preventDefault();
      pilotControlsActive = true;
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
     7. PHYSICS & RENDER LOOP (60 FPS)
     ------------------------------------------------------------------------ */
  let lastTime = performance.now();

  function update(dt) {
    let dx = 0;
    let dy = 0;

    if (keys['w'] || keys['arrowup']) dy -= 1;
    if (keys['s'] || keys['arrowdown']) dy += 1;
    if (keys['a'] || keys['arrowleft']) dx -= 1;
    if (keys['d'] || keys['arrowright']) dx += 1;

    if (dx !== 0 || dy !== 0) {
      const len = Math.hypot(dx, dy);
      dx /= len;
      dy /= len;
      rov.vx = dx * rov.speed;
      rov.vy = dy * rov.speed;
      rov.x += rov.vx * dt;
      rov.y += rov.vy * dt;
      rov.angle = Math.atan2(dy, dx);
    } else if (rov.target) {
      const tx = rov.target.x - rov.x;
      const ty = rov.target.y - rov.y;
      const dist = Math.hypot(tx, ty);
      if (dist > 8) {
        rov.vx = (tx / dist) * rov.speed;
        rov.vy = (ty / dist) * rov.speed;
        rov.x += rov.vx * dt;
        rov.y += rov.vy * dt;
        rov.angle = Math.atan2(ty, tx);
      } else {
        rov.target = null;
        rov.vx = 0;
        rov.vy = 0;
      }
    } else {
      rov.vx *= 0.85;
      rov.vy *= 0.85;
    }

    // Clamp ROV within subsea sector bounds
    rov.x = Math.max(28, Math.min(LOGICAL_W - 28, rov.x));
    rov.y = Math.max(28, Math.min(LOGICAL_H - 28, rov.y));

    if (coordsEl) {
      const depth = (14.2 + (rov.y / LOGICAL_H) * 18.5).toFixed(1);
      coordsEl.textContent =
        'X:' + String(Math.round(rov.x)).padStart(3, '0') +
        ' Y:' + String(Math.round(rov.y)).padStart(3, '0') +
        ' // DEPTH:' + depth + 'm';
    }

    // Drift ambient particles
    for (let i = 0; i < particles.length; i++) {
      particles[i].y -= particles[i].drift * dt;
      if (particles[i].y < 0) {
        particles[i].y = LOGICAL_H;
        particles[i].x = Math.random() * LOGICAL_W;
      }
    }

    // Expand sonar pulses & check beacon intersections
    for (let i = pulses.length - 1; i >= 0; i--) {
      const p = pulses[i];
      p.radius += p.speed * dt;
      p.alpha = Math.max(0, 1 - p.radius / p.maxRadius);

      BEACONS.forEach(function (b) {
        const bx = b.xRatio * LOGICAL_W;
        const by = b.yRatio * LOGICAL_H;
        const d = Math.hypot(bx - p.x, by - p.y);
        if (Math.abs(d - p.radius) < 22 || d < p.radius) {
          if (d <= p.maxRadius * 0.88) {
            unlockBeacon(b);
          }
        }
      });

      if (p.radius >= p.maxRadius) {
        pulses.splice(i, 1);
      }
    }
  }

  function draw(now) {
    // Abyssal background gradient
    const bg = ctx.createRadialGradient(rov.x, rov.y, 20, LOGICAL_W * 0.5, LOGICAL_H * 0.5, LOGICAL_W * 0.72);
    bg.addColorStop(0, '#0C1A2E');
    bg.addColorStop(1, '#050811');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

    // Coordinate Grid
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
    ctx.lineWidth = 1;
    const step = 40;
    ctx.beginPath();
    for (let x = 0; x <= LOGICAL_W; x += step) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, LOGICAL_H);
    }
    for (let y = 0; y <= LOGICAL_H; y += step) {
      ctx.moveTo(0, y);
      ctx.lineTo(LOGICAL_W, y);
    }
    ctx.stroke();

    // Ambient suspended subsea particles
    for (let i = 0; i < particles.length; i++) {
      const pt = particles[i];
      ctx.fillStyle = 'rgba(148, 163, 184, ' + pt.alpha + ')';
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Surface MAVLink Tether from top center to ROV
    ctx.strokeStyle = 'rgba(16, 185, 129, 0.32)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(LOGICAL_W * 0.5, 0);
    ctx.quadraticCurveTo(LOGICAL_W * 0.5, rov.y * 0.5, rov.x, rov.y);
    ctx.stroke();
    ctx.setLineDash([]);

    // Click navigation target marker
    if (rov.target) {
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.6)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(rov.target.x, rov.target.y, 10 + Math.sin(now * 0.01) * 3, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Sonar UV-Violet + Cyan Waves
    for (let i = 0; i < pulses.length; i++) {
      const p = pulses[i];
      ctx.strokeStyle = 'rgba(139, 92, 246, ' + (p.alpha * 0.9) + ')';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(6, 182, 212, ' + (p.alpha * 0.75) + ')';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(2, p.radius - 10), 0, Math.PI * 2);
      ctx.stroke();
    }

    // Draw Submerged Beacons
    BEACONS.forEach(function (b) {
      const bx = b.xRatio * LOGICAL_W;
      const by = b.yRatio * LOGICAL_H;
      const unlocked = unlockedSet.has(b.id);
      const selected = selectedBeaconId === b.id;
      const pulseR = 14 + Math.sin(now * 0.004 + bx) * 3;

      // Outer halo
      ctx.strokeStyle = unlocked
        ? (selected ? 'rgba(139, 92, 246, 0.85)' : 'rgba(16, 185, 129, 0.6)')
        : 'rgba(6, 182, 212, 0.45)';
      ctx.lineWidth = unlocked ? 2 : 1.5;
      ctx.beginPath();
      ctx.arc(bx, by, pulseR, 0, Math.PI * 2);
      ctx.stroke();

      // Core node
      ctx.fillStyle = unlocked ? '#10B981' : '#06B6D4';
      ctx.beginPath();
      ctx.arc(bx, by, 6, 0, Math.PI * 2);
      ctx.fill();

      // Label
      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = unlocked ? '#F8FAFC' : '#94A3B8';
      ctx.fillText(unlocked ? b.code + ': ' + b.year : b.code + ' [SCAN]', bx, by - 22);
    });

    // Draw Top-Down 3-Thruster ROV
    ctx.save();
    ctx.translate(rov.x, rov.y);
    ctx.rotate(rov.angle);

    // UV-LED Headlight Cone
    const cone = ctx.createLinearGradient(12, 0, 140, 0);
    cone.addColorStop(0, 'rgba(139, 92, 246, 0.34)');
    cone.addColorStop(1, 'rgba(6, 182, 212, 0)');
    ctx.fillStyle = cone;
    ctx.beginPath();
    ctx.moveTo(14, -7);
    ctx.lineTo(145, -48);
    ctx.lineTo(145, 48);
    ctx.lineTo(14, 7);
    ctx.closePath();
    ctx.fill();

    // Main Hydrodynamic Chassis
    ctx.fillStyle = '#0F172A';
    ctx.strokeStyle = '#06B6D4';
    ctx.lineWidth = 2;
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(-16, -13, 32, 26, 6);
    } else {
      ctx.rect(-16, -13, 32, 26);
    }
    ctx.fill();
    ctx.stroke();

    // Rear Surge Thrusters (Port & Starboard)
    ctx.fillStyle = '#1E293B';
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 1.5;
    ctx.fillRect(-21, -12, 6, 8);
    ctx.strokeRect(-21, -12, 6, 8);
    ctx.fillRect(-21, 4, 6, 8);
    ctx.strokeRect(-21, 4, 6, 8);

    // Center Vertical Heave Thruster Ring
    ctx.strokeStyle = '#10B981';
    ctx.beginPath();
    ctx.arc(-2, 0, 5.5, 0, Math.PI * 2);
    ctx.stroke();

    // Front UV-LED & OpenCV Camera Dome
    ctx.fillStyle = '#8B5CF6';
    ctx.beginPath();
    ctx.arc(14, 0, 4.5, -Math.PI / 2, Math.PI / 2);
    ctx.fill();

    ctx.restore();
  }

  function loop(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    update(dt);
    draw(now);
    requestAnimationFrame(loop);
  }

  // Initialize
  updateHudTelemetry();
  requestAnimationFrame(loop);
})();
