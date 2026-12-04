export function buildStandaloneHtml(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#08101f">
<meta name="color-scheme" content="dark">
<meta name="description" content="Silicon & Light: The Hardware Evolution Lab — From Trapping Electricity in Glass Bulbs to Satellites, CRT Tubes, GPUs, and Modern AI Data Centers.">
<title>Silicon &amp; Light: The Hardware Evolution Lab</title>
<style>
  :root {
    --bg: #08101f;
    --panel: #111827;
    --stage: #050b15;
    --border: #1e2d45;
    --cyan: #38bdf8;
    --amber: #fbbf24;
    --emerald: #34d399;
    --rose: #fb7185;
    --text: #eaf2ff;
    --muted: #9fb3cc;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    background: var(--bg);
    color: var(--text);
    line-height: 1.65;
  }
  header {
    border-bottom: 1px solid var(--border);
    padding: 1.5rem 1.25rem;
    text-align: center;
    background: #0a1222;
  }
  header h1 {
    font-size: clamp(1.35rem, 3vw, 1.95rem);
    color: #fff;
    margin-bottom: 0.35rem;
  }
  header p { color: var(--muted); font-size: 0.94rem; max-width: 760px; margin: 0 auto; }
  nav {
    display: flex;
    overflow-x: auto;
    gap: 0.5rem;
    padding: 0.75rem 1rem;
    background: #0c1425;
    border-bottom: 1px solid var(--border);
    scrollbar-width: none;
  }
  nav::-webkit-scrollbar { display: none; }
  .tabBtn {
    flex: 0 0 auto;
    white-space: nowrap;
    background: #142035;
    color: var(--muted);
    border: 1px solid var(--border);
    padding: 0.55rem 0.95rem;
    border-radius: 8px;
    cursor: pointer;
    font-size: 0.84rem;
    font-weight: 600;
  }
  .tabBtn.active {
    background: rgba(56, 189, 248, 0.16);
    border-color: var(--cyan);
    color: var(--cyan);
  }
  main { max-width: 1200px; margin: 1.5rem auto; padding: 0 1rem; }
  .tab { display: none; gap: 1.5rem; }
  .tab.active { display: grid; grid-template-columns: 1fr 1.2fr; }
  @media (max-width: 860px) { .tab.active { grid-template-columns: 1fr; } }
  .card {
    background: var(--panel);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 1.5rem;
  }
  .kicker { font-size: 0.78rem; color: var(--cyan); margin-bottom: 0.45rem; font-weight: 600; }
  .card h2 { font-size: 1.3rem; color: #fff; margin-bottom: 0.75rem; }
  .card p { color: #d3e1f4; font-size: 0.94rem; margin-bottom: 0.85rem; }
  .analogy {
    margin-top: 1rem;
    padding: 0.9rem 1rem;
    border-radius: 10px;
    border: 1px solid rgba(251, 191, 36, 0.28);
    background: rgba(251, 191, 36, 0.06);
    color: #fde68a;
    font-size: 0.89rem;
  }
  canvas {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 7 / 4;
    background: var(--stage);
    border: 1px solid var(--border);
    border-radius: 10px;
    touch-action: none;
  }
  .controls {
    margin-top: 1rem;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1rem;
    padding: 0.9rem;
    border-radius: 10px;
    border: 1px solid var(--border);
    background: #0b1322;
  }
  .slider-wrap { flex: 1; min-width: 175px; display: flex; flex-direction: column; gap: 0.35rem; font-size: 0.82rem; }
  .slider-head { display: flex; justify-content: space-between; color: #cbd5e1; }
  .mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-variant-numeric: tabular-nums; }
  input[type="range"] { width: 100%; accent-color: var(--cyan); cursor: pointer; }
  .btn {
    background: var(--cyan);
    color: #050b15;
    border: none;
    padding: 0.55rem 1rem;
    border-radius: 8px;
    font-weight: 700;
    font-size: 0.82rem;
    cursor: pointer;
    white-space: nowrap;
  }
  .btn-secondary {
    background: #172338;
    color: #e2e8f0;
    border: 1px solid #2b3f60;
  }
  .status {
    margin-top: 0.85rem;
    padding: 0.65rem 0.9rem;
    border-radius: 8px;
    border: 1px solid var(--border);
    background: #09111f;
    font-size: 0.82rem;
    color: var(--emerald);
  }
  .nda-card {
    margin-top: 1.25rem;
    padding: 1rem;
    border-radius: 12px;
    border: 1px solid rgba(251, 191, 36, 0.3);
    background: rgba(251, 191, 36, 0.05);
  }
  .nda-card h3 { color: var(--amber); font-size: 0.95rem; margin-bottom: 0.35rem; }
  footer { text-align: center; padding: 2rem 1rem; color: var(--muted); font-size: 0.82rem; }
</style>
</head>
<body>
<header>
  <h1>Silicon &amp; Light: The Hardware Evolution Lab</h1>
  <p>From Trapping Electricity in Early Glass Bulbs &amp; Mirrors to Satellites, CRT Tubes, GPUs, and AI Data Centers</p>
</header>

<nav aria-label="Hardware evolution chapters">
  <button type="button" class="tabBtn active" onclick="openTab(0)">1. Trapping Light</button>
  <button type="button" class="tabBtn" onclick="openTab(1)">2. Broadcast Chain</button>
  <button type="button" class="tabBtn" onclick="openTab(2)">3. CRT Picture Tube</button>
  <button type="button" class="tabBtn" onclick="openTab(3)">4. GPU Lichu-Lights</button>
  <button type="button" class="tabBtn" onclick="openTab(4)">5. EMI Graph Meter</button>
  <button type="button" class="tabBtn" onclick="openTab(5)">6. Data Center Engine</button>
</nav>

<main>
  <!-- TAB 1 -->
  <section class="tab active">
    <div class="card">
      <div class="kicker">Chapter 01 · Optics &amp; Energy</div>
      <h2>Trapping Electricity &amp; Reflecting Light</h2>
      <p>Humanity’s quest to project images began with seeing reflections in still water and polished mirrors, and trapping electricity inside vacuum glass bulbs.</p>
      <p>Over time, hot inefficient filaments evolved into solid-state micro-LEDs—producing brighter directional light at a fraction of the electrical power.</p>
      <div class="analogy"><strong>Core Insight:</strong> Upgrading from a filament bulb to a micro-LED is like replacing a roaring bonfire inside glass with millions of cold, instant light switches.</div>
    </div>
    <div class="card">
      <canvas id="lightCanvas"></canvas>
      <div class="controls">
        <div class="slider-wrap">
          <div class="slider-head"><span>Voltage / Efficiency</span><span id="effVal" class="mono">35%</span></div>
          <input id="efficiencySlider" type="range" min="0" max="100" value="35">
        </div>
        <div class="slider-wrap">
          <div class="slider-head"><span>Mirror Tilt Angle</span><span id="angVal" class="mono">+15°</span></div>
          <input id="mirrorSlider" type="range" min="-45" max="45" value="15">
        </div>
        <button type="button" class="btn btn-secondary" onclick="resetLight()">Reset</button>
      </div>
      <div id="lightStatus" class="status mono">ACTIVE — Drag emitter vertically or adjust mirror angle</div>
    </div>
  </section>

  <!-- TAB 2 -->
  <section class="tab">
    <div class="card">
      <div class="kicker">Chapter 02 · Wireless Radio Waves</div>
      <h2>TV Station to Living Room Broadcast</h2>
      <p>Broadcast engineers encoded moving pictures and audio onto invisible electromagnetic waves, beaming them up to an orbiting satellite and down to rooftop antennas.</p>
      <p>This wireless relay delivered synchronized sight and sound straight into millions of living room televisions simultaneously.</p>
      <div class="analogy"><strong>Engineering Marvel:</strong> Electromagnetic waves carried picture frames and audio waveforms across thousands of miles at the speed of light.</div>
    </div>
    <div class="card">
      <canvas id="broadcastCanvas"></canvas>
      <div class="controls">
        <button type="button" id="broadcastBtn" class="btn" onclick="startBroadcast()">Pause Broadcast</button>
        <div class="slider-wrap">
          <div class="slider-head"><span>Dish Signal Alignment</span><span id="sigVal" class="mono">88%</span></div>
          <input id="signalSlider" type="range" min="10" max="100" value="88">
        </div>
      </div>
      <div id="broadcastStatus" class="status mono">SIGNAL LOCKED — Synchronized Video &amp; Audio Active</div>
    </div>
  </section>

  <!-- TAB 3 -->
  <section class="tab">
    <div class="card">
      <div class="kicker">Chapter 03 · Raster Scanning</div>
      <h2>CRT Picture Tubes: The Disco Beam Behind Glass</h2>
      <p>Inside CRT TVs, an electron gun swept a single beam row-by-row across phosphor-coated glass—forcing engineers to invent the Frame Buffer (early VRAM).</p>
      <div class="analogy"><strong>Visual Analogy:</strong> A CRT works like a single ultra-fast disco light behind glass sweeping quickly enough that your eyes blend flashes into a solid image.</div>
    </div>
    <div class="card">
      <canvas id="crtCanvas"></canvas>
      <div class="controls">
        <div class="slider-wrap">
          <div class="slider-head"><span>Beam Sweep Speed</span><span id="beamVal" class="mono">12 Hz</span></div>
          <input id="beamSlider" type="range" min="1" max="60" value="12">
        </div>
        <label style="display:flex;align-items:center;gap:0.45rem;font-size:0.82rem;color:#cbd5e1;cursor:pointer;">
          <input type="checkbox" id="persist" checked>
          <span>Phosphor Persistence</span>
        </label>
      </div>
      <div id="crtStatus" class="status mono">RASTER SCAN — Increase to 60 Hz for smooth persistence of vision</div>
    </div>
  </section>

  <!-- TAB 4 -->
  <section class="tab">
    <div class="card">
      <div class="kicker">Chapter 04 · Parallel Silicon</div>
      <h2>Modern GPUs: Millions of Synchronized Lichu-Lights</h2>
      <p>When displays reached 4K resolution, sequential CPUs hit a bottleneck. Engineers built parallel GPUs (etched via ASML EUV lithography at TSMC) to illuminate millions of RGB pixels simultaneously.</p>
      <div class="analogy"><strong>Visual Analogy:</strong> Modern displays act like millions of synchronized LED fairy lights (Lichu-lights) switched in unison by parallel GPU cores.</div>
    </div>
    <div class="card">
      <canvas id="gpuCanvas"></canvas>
      <div class="controls">
        <button type="button" class="btn" onclick="startRace()">Render 4K Frame</button>
        <button type="button" class="btn btn-secondary" onclick="resetRace()">Reset</button>
        <span id="raceInfo" class="mono" style="font-size:0.82rem;color:#fbbf24;">CPU: 0 ms | GPU: 0 ms</span>
      </div>
      <div id="gpuStatus" class="status mono">READY — Click Render 4K Frame to compare sequential vs. parallel cores</div>
    </div>
  </section>

  <!-- TAB 5 -->
  <section class="tab">
    <div class="card">
      <div class="kicker">Chapter 05 · Hardware Validation</div>
      <h2>Electromagnetic (EMI) Graph Meter</h2>
      <p>High-speed GPU chips switching billions of times per second act like tiny radio antennas. Validation engineers sweep near-field probes over VRMs, VRAM, and Clock Crystals to keep frequency spikes below FCC/CE limits.</p>
      <div class="analogy"><strong>Radio Heritage:</strong> The same radio wave physics behind wireless broadcast lets engineers hunt invisible electrical noise before shipping hardware.</div>
    </div>
    <div class="card">
      <canvas id="emiCanvas"></canvas>
      <div class="controls">
        <div class="slider-wrap">
          <div class="slider-head"><span>Probe Scan (or hover/touch PCB)</span><span id="probeVal" class="mono">95 px</span></div>
          <input id="probeSlider" type="range" min="44" max="304" value="95">
        </div>
        <button type="button" id="shieldBtn" class="btn btn-secondary" onclick="toggleShield()">RF Shield: OFF</button>
      </div>
      <div id="emiStatus" class="status mono">PASS — Emissions below 60 dBuV FCC/CE limit</div>
    </div>
  </section>

  <!-- TAB 6 -->
  <section class="tab">
    <div class="card">
      <div class="kicker">Chapter 06 · Global Infrastructure</div>
      <h2>TV Stations to Modern AI Data Centers</h2>
      <p>One-way 1980s broadcast towers evolved into bidirectional, fiber-optic AI Data Centers where GPU racks act as personal studios for millions of users—paving the way for Hybrid Electro-Mechanical Computing.</p>
      <div class="nda-card">
        <h3>Private R&amp;D Hardware (NDA Protected — SelectUSA / RVO Ready)</h3>
        <p style="font-size:0.84rem;margin-bottom:0.65rem;">Core Hybrid Electro-Mechanical Data Center &amp; Advanced Materials research remains confidential under NDA for SelectUSA and RVO evaluations.</p>
        <button type="button" class="btn" style="background:#fbbf24;" onclick="copyNda()">Copy NDA Briefing Request</button>
        <span id="ndaMsg" class="mono" style="margin-left:0.6rem;font-size:0.78rem;color:#34d399;"></span>
      </div>
    </div>
    <div class="card">
      <canvas id="networkCanvas"></canvas>
      <div class="controls">
        <button type="button" class="btn btn-secondary" onclick="networkMode='tv'">1980s One-Way TV</button>
        <button type="button" class="btn" onclick="networkMode='ai'">Modern Two-Way AI Data Center</button>
      </div>
      <div id="networkStatus" class="status mono">ACTIVE — Modern Two-Way AI Data Center Fiber Fabric</div>
    </div>
  </section>
</main>

<footer>Silicon &amp; Light: The Hardware Evolution Lab · Self-Contained Interactive Edition</footer>

<script>
const DESIGN_W = 700;
const DESIGN_H = 400;
let activeTab = 0;

function openTab(idx) {
  activeTab = idx;
  const tabs = document.querySelectorAll('.tab');
  const btns = document.querySelectorAll('.tabBtn');
  tabs.forEach((t, i) => t.classList.toggle('active', i === idx));
  btns.forEach((b, i) => b.classList.toggle('active', i === idx));
}

function prepareCanvas(canvas) {
  if (!canvas) return null;
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return null;
  const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
  const tw = Math.round(rect.width * dpr);
  const th = Math.round(rect.height * dpr);
  if (canvas.width !== tw || canvas.height !== th) {
    canvas.width = tw;
    canvas.height = th;
  }
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.setTransform(canvas.width / DESIGN_W, 0, 0, canvas.height / DESIGN_H, 0, 0);
  return ctx;
}

function getPt(canvas, clientX, clientY) {
  const r = canvas.getBoundingClientRect();
  return {
    x: Math.max(0, Math.min(DESIGN_W, ((clientX - r.left) * DESIGN_W) / r.width)),
    y: Math.max(0, Math.min(DESIGN_H, ((clientY - r.top) * DESIGN_H) / r.height))
  };
}

function drawGrid(ctx) {
  ctx.save();
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.05)';
  ctx.lineWidth = 1;
  for (let x = 28; x < DESIGN_W; x += 28) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, DESIGN_H); ctx.stroke();
  }
  for (let y = 28; y < DESIGN_H; y += 28) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(DESIGN_W, y); ctx.stroke();
  }
  ctx.restore();
}

/* === TAB 1: LIGHT === */
const lightCanvas = document.getElementById('lightCanvas');
let lightSourceY = 200;
let draggingLight = false;

function resetLight() {
  document.getElementById('efficiencySlider').value = '35';
  document.getElementById('mirrorSlider').value = '15';
  lightSourceY = 200;
}

if (lightCanvas) {
  lightCanvas.addEventListener('pointerdown', (e) => {
    const pt = getPt(lightCanvas, e.clientX, e.clientY);
    if (Math.abs(pt.x - 115) < 90) {
      draggingLight = true;
      lightCanvas.setPointerCapture(e.pointerId);
      lightSourceY = Math.round(Math.max(80, Math.min(320, pt.y)));
    }
  });
  lightCanvas.addEventListener('pointermove', (e) => {
    if (!draggingLight) return;
    lightSourceY = Math.round(Math.max(80, Math.min(320, getPt(lightCanvas, e.clientX, e.clientY).y)));
  });
  lightCanvas.addEventListener('pointerup', (e) => {
    draggingLight = false;
    if (lightCanvas.hasPointerCapture(e.pointerId)) lightCanvas.releasePointerCapture(e.pointerId);
  });
}

function drawLightLab() {
  const ctx = prepareCanvas(lightCanvas);
  if (!ctx) return;
  const eff = parseFloat(document.getElementById('efficiencySlider').value) || 0;
  const ang = parseFloat(document.getElementById('mirrorSlider').value) || 0;
  const led = eff >= 68;
  document.getElementById('effVal').textContent = eff + '% (' + (led ? 'Micro-LED' : 'Bulb') + ')';
  document.getElementById('angVal').textContent = (ang > 0 ? '+' : '') + ang + '°';

  ctx.clearRect(0, 0, DESIGN_W, DESIGN_H);
  drawGrid(ctx);

  const bx = 115, mx = 360, my = 200, sx = 615;
  ctx.fillStyle = '#0d1729';
  ctx.fillRect(40, 358, 620, 12);

  if (eff > 4) {
    const g = ctx.createRadialGradient(bx, lightSourceY, 6, bx, lightSourceY, 35 + eff);
    g.addColorStop(0, led ? 'rgba(56,189,248,0.85)' : 'rgba(251,191,36,0.9)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(bx, lightSourceY, 35 + eff, 0, Math.PI * 2);
    ctx.fill();
  }

  if (led) {
    ctx.fillStyle = '#0f2942';
    ctx.fillRect(bx - 22, lightSourceY - 22, 44, 44);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.strokeRect(bx - 22, lightSourceY - 22, 44, 44);
    ctx.fillStyle = '#7dd3fc';
    ctx.fillRect(bx - 8, lightSourceY - 8, 16, 16);
  } else {
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(bx, lightSourceY, 28, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#475569';
    ctx.fillRect(bx - 10, lightSourceY + 26, 20, 12);
  }

  ctx.save();
  ctx.translate(mx, my);
  ctx.rotate((ang * Math.PI) / 180);
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(-3, -65, 6, 130);
  ctx.restore();

  ctx.fillStyle = '#142238';
  ctx.fillRect(sx, 55, 14, 290);
  ctx.strokeStyle = '#334155';
  ctx.strokeRect(sx, 55, 14, 290);

  const inc = Math.atan2(my - lightSourceY, mx - bx);
  const mRad = (ang * Math.PI) / 180;
  const ref = mRad - (inc - mRad);
  const incDeg = Math.abs((inc * 180) / Math.PI - ang).toFixed(1);

  if (eff > 4) {
    ctx.strokeStyle = led ? '#38bdf8' : '#fbbf24';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(bx + 26, lightSourceY);
    ctx.lineTo(mx, my);
    const hitY = Math.cos(ref) > 0.05 ? my + Math.tan(ref) * (sx - mx) : my;
    const clampedHitY = Math.max(55, Math.min(345, hitY));
    ctx.lineTo(sx, clampedHitY);
    ctx.stroke();
  }

  document.getElementById('lightStatus').textContent =
    eff <= 4 ? 'STANDBY — Raise efficiency slider above 4%' : 'ACTIVE — θi = ' + incDeg + '° · θr = ' + incDeg + '°';
}

/* === TAB 2: BROADCAST === */
const broadcastCanvas = document.getElementById('broadcastCanvas');
let broadcastRunning = true;
let broadcastPos = 0;

function startBroadcast() {
  broadcastRunning = !broadcastRunning;
  document.getElementById('broadcastBtn').textContent = broadcastRunning ? 'Pause Broadcast' : 'Start Live Broadcast';
}

function drawBroadcast() {
  const ctx = prepareCanvas(broadcastCanvas);
  if (!ctx) return;
  const sig = parseFloat(document.getElementById('signalSlider').value) || 0;
  const locked = sig >= 45;
  document.getElementById('sigVal').textContent = sig + '%';
  const st = document.getElementById('broadcastStatus');
  st.textContent = !broadcastRunning ? 'PAUSED — Press Start Live Broadcast' : (locked ? 'SIGNAL LOCKED — Video + Audio Streaming' : 'WEAK SIGNAL — Align Dish >= 45%');
  st.style.color = !broadcastRunning ? '#94a3b8' : (locked ? '#34d399' : '#fb7185');

  if (broadcastRunning) broadcastPos = (broadcastPos + 0.008 + (sig / 100) * 0.005) % 1;

  ctx.clearRect(0, 0, DESIGN_W, DESIGN_H);
  drawGrid(ctx);

  // Station
  ctx.fillStyle = '#111c30';
  ctx.fillRect(45, 250, 95, 75);
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(75, 250); ctx.lineTo(92, 175); ctx.lineTo(110, 250); ctx.stroke();

  // Satellite
  ctx.fillStyle = '#fbbf24';
  ctx.fillRect(334, 64, 32, 22);
  ctx.fillStyle = '#0ea5e9';
  ctx.fillRect(292, 69, 34, 12);
  ctx.fillRect(374, 69, 34, 12);

  // Home TV
  ctx.strokeStyle = locked ? '#34d399' : '#fb7185';
  ctx.lineWidth = 2;
  ctx.strokeRect(520, 225, 130, 95);
  if (broadcastRunning && locked) {
    const cols = ['#38bdf8', '#34d399', '#fbbf24', '#fb7185'];
    cols.forEach((c, idx) => {
      ctx.fillStyle = c;
      ctx.fillRect(532 + idx * 17, 240, 14, 42);
    });
    for (let b = 0; b < 4; b++) {
      const h = 8 + Math.abs(Math.sin(broadcastPos * Math.PI * 8 + b)) * 24;
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(610 + b * 7, 282 - h, 4, h);
    }
  } else if (broadcastRunning) {
    for (let s = 0; s < 35; s++) {
      ctx.fillStyle = Math.random() > 0.5 ? '#94a3b8' : '#334155';
      ctx.fillRect(530 + Math.random() * 108, 238 + Math.random() * 58, 3, 3);
    }
  }

  ctx.fillStyle = '#cbd5e1';
  ctx.font = '12px sans-serif';
  ctx.fillText('TV Station', 62, 344);
  ctx.fillText('Orbiting Satellite', 306, 50);
  ctx.fillText('Home TV & Speaker', 532, 344);

  if (broadcastRunning) {
    for (let i = 0; i < 4; i++) {
      const p = (broadcastPos + i * 0.25) % 1;
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(92 + (350 - 92) * p, 175 + (85 - 175) * p, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = locked ? '#34d399' : '#fb7185';
      ctx.beginPath();
      ctx.arc(350 + (565 - 350) * p, 85 + (220 - 85) * p, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

/* === TAB 3: CRT === */
const crtCanvas = document.getElementById('crtCanvas');
let crtScan = 0;
const crtCells = new Float32Array(22 * 14);

function drawCRT() {
  const ctx = prepareCanvas(crtCanvas);
  if (!ctx) return;
  const hz = parseFloat(document.getElementById('beamSlider').value) || 12;
  const persistence = document.getElementById('persist').checked;
  document.getElementById('beamVal').textContent = hz + ' Hz';
  document.getElementById('crtStatus').textContent =
    hz >= 48 && persistence
      ? 'PERSISTENCE OF VISION — Smooth 60Hz picture via Frame Buffer'
      : 'LOW SWEEP / DECAY — Single sweeping disco beam visible';

  for (let i = 0; i < crtCells.length; i++) crtCells[i] *= persistence ? 0.94 : 0.62;
  const steps = Math.max(1, Math.round((hz / 60) * 26));
  for (let s = 0; s < steps; s++) {
    crtScan = (crtScan + 1) % crtCells.length;
    crtCells[crtScan] = 1;
  }

  ctx.clearRect(0, 0, DESIGN_W, DESIGN_H);
  drawGrid(ctx);
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2;
  ctx.strokeRect(215, 58, 440, 284);

  const cw = 408 / 22;
  const ch = 252 / 14;
  for (let r = 0; r < 14; r++) {
    for (let c = 0; c < 22; c++) {
      const a = crtCells[r * 22 + c];
      ctx.fillStyle = a > 0.04 ? 'hsla(' + ((c * 14 + r * 20) % 360) + ',85%,60%,' + a + ')' : '#0c1526';
      ctx.fillRect(231 + c * cw, 74 + r * ch, cw - 3, ch - 3);
    }
  }

  const cc = crtScan % 22;
  const cr = Math.floor(crtScan / 22);
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.85)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(75, 200);
  ctx.lineTo(231 + cc * cw + cw / 2, 74 + cr * ch + ch / 2);
  ctx.stroke();
}

/* === TAB 4: GPU RACE === */
const gpuCanvas = document.getElementById('gpuCanvas');
let raceStarted = false;
let cpuProgress = 0;
let gpuProgress = 0;
let raceStartTime = 0;
let cpuTimeMs = 0;
let gpuTimeMs = 0;

function startRace() {
  cpuProgress = 0;
  gpuProgress = 0;
  cpuTimeMs = 0;
  gpuTimeMs = 0;
  raceStartTime = performance.now();
  raceStarted = true;
}

function resetRace() {
  raceStarted = false;
  cpuProgress = 0;
  gpuProgress = 0;
  cpuTimeMs = 0;
  gpuTimeMs = 0;
  document.getElementById('raceInfo').textContent = 'CPU: 0 ms | GPU: 0 ms';
  document.getElementById('gpuStatus').textContent = 'READY — Click Render 4K Frame to compare CPU vs. GPU';
}

function drawGPURace() {
  const ctx = prepareCanvas(gpuCanvas);
  if (!ctx) return;

  if (raceStarted) {
    const now = performance.now();
    if (gpuProgress < 256) {
      gpuProgress = Math.min(256, gpuProgress + 88);
      if (gpuProgress >= 256 && !gpuTimeMs) gpuTimeMs = Math.max(12, Math.round(now - raceStartTime));
    }
    if (cpuProgress < 256) {
      cpuProgress = Math.min(256, cpuProgress + 1.15);
      if (cpuProgress >= 256 && !cpuTimeMs) cpuTimeMs = Math.round(now - raceStartTime);
    }
    const curCpu = cpuTimeMs || Math.round(now - raceStartTime);
    const curGpu = gpuTimeMs || Math.round(now - raceStartTime);
    document.getElementById('raceInfo').textContent = 'CPU: ' + curCpu + ' ms | GPU: ' + curGpu + ' ms';
    if (cpuProgress >= 256 && gpuProgress >= 256) {
      raceStarted = false;
      document.getElementById('gpuStatus').textContent = 'COMPLETE — GPU finished in ' + gpuTimeMs + ' ms vs. CPU ' + cpuTimeMs + ' ms';
    }
  }

  ctx.clearRect(0, 0, DESIGN_W, DESIGN_H);
  drawGrid(ctx);
  ctx.fillStyle = '#e2e8f0';
  ctx.font = 'bold 13px sans-serif';
  ctx.fillText('1 Sequential CPU Core', 95, 62);
  ctx.fillText('1,000 Parallel GPU Cores', 440, 62);

  for (let i = 0; i < 256; i++) {
    const gx = i % 16;
    const gy = Math.floor(i / 16);
    ctx.fillStyle = i < cpuProgress ? '#fbbf24' : '#162338';
    ctx.fillRect(64 + gx * 14, 84 + gy * 14, 12, 12);
    ctx.fillStyle = i < gpuProgress ? 'hsl(' + ((gx * 16 + gy * 12) % 360) + ',88%,60%)' : '#162338';
    ctx.fillRect(412 + gx * 14, 84 + gy * 14, 12, 12);
  }
}

/* === TAB 5: EMI === */
const emiCanvas = document.getElementById('emiCanvas');
let probeX = 95;
let probeY = 240;
let shieldOn = false;

function toggleShield() {
  shieldOn = !shieldOn;
  document.getElementById('shieldBtn').textContent = 'RF Shield: ' + (shieldOn ? 'ON' : 'OFF');
}

function updateProbe(clientX, clientY) {
  const pt = getPt(emiCanvas, clientX, clientY);
  if (pt.x >= 36 && pt.x <= 312) {
    probeX = pt.x;
    probeY = Math.max(54, Math.min(332, pt.y));
    document.getElementById('probeSlider').value = Math.round(probeX);
  }
}

if (emiCanvas) {
  emiCanvas.addEventListener('pointermove', (e) => updateProbe(e.clientX, e.clientY));
  emiCanvas.addEventListener('pointerdown', (e) => updateProbe(e.clientX, e.clientY));
}
document.getElementById('probeSlider').addEventListener('input', (e) => {
  probeX = parseFloat(e.target.value) || 95;
  probeY = 175;
});

function drawEMI() {
  const ctx = prepareCanvas(emiCanvas);
  if (!ctx) return;
  ctx.clearRect(0, 0, DESIGN_W, DESIGN_H);
  drawGrid(ctx);

  // PCB
  ctx.fillStyle = '#08261f';
  ctx.fillRect(36, 54, 276, 278);
  ctx.strokeStyle = '#10b981';
  ctx.strokeRect(36, 54, 276, 278);

  ctx.fillStyle = '#1e293b';
  ctx.fillRect(136, 120, 94, 94);
  ctx.fillStyle = '#312e81';
  ctx.fillRect(146, 244, 72, 32);
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(60, 88, 42, 175);

  ctx.fillStyle = '#e2e8f0';
  ctx.font = '10px monospace';
  ctx.fillText('GPU DIE', 158, 170);
  ctx.fillText('CLOCK', 162, 264);
  ctx.fillText('VRM', 70, 175);

  const dist = Math.hypot(probeX - 175, probeY - 175);
  const rawDb = 28 + 54 * Math.max(0, 1 - dist / 135);
  const db = Math.round(shieldOn ? Math.max(24, rawDb - 26) : rawDb);
  const fail = db > 60;

  document.getElementById('probeVal').textContent = db + ' dBuV';
  const emiEl = document.getElementById('emiStatus');
  emiEl.textContent = fail ? 'FAIL — Shielding Required (' + db + ' dBuV > 60 Limit)' : 'PASS — Compliant (' + db + ' dBuV <= 60 Limit)';
  emiEl.style.color = fail ? '#fb7185' : '#34d399';

  ctx.strokeStyle = fail ? '#fb7185' : '#fbbf24';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(probeX, probeY, 15, 0, Math.PI * 2);
  ctx.stroke();

  // Spectrum Analyzer
  ctx.strokeStyle = '#1e2d45';
  ctx.strokeRect(348, 64, 318, 264);
  ctx.strokeStyle = '#fb7185';
  ctx.setLineDash([6, 4]);
  ctx.beginPath();
  ctx.moveTo(348, 150);
  ctx.lineTo(666, 150);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#fb7185';
  ctx.fillText('FCC / CE Limit (60 dBuV)', 505, 142);

  ctx.strokeStyle = fail ? '#fb7185' : '#38bdf8';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i <= 80; i++) {
    const sx = 348 + (i / 80) * 318;
    const spike = Math.exp(-Math.pow(i - 42, 2) / 18) * (db - 22);
    const sy = 305 - spike * 2.8 + Math.sin(i * 0.6 + performance.now() * 0.005) * 4;
    if (i === 0) ctx.moveTo(sx, sy);
    else ctx.lineTo(sx, sy);
  }
  ctx.stroke();
}

/* === TAB 6: NETWORK === */
const networkCanvas = document.getElementById('networkCanvas');
let networkMode = 'ai';
let netClock = 0;

function drawNetwork() {
  const ctx = prepareCanvas(networkCanvas);
  if (!ctx) return;
  netClock = (netClock + 0.008) % 1;
  const isAi = networkMode === 'ai';
  document.getElementById('networkStatus').textContent = isAi
    ? 'ACTIVE — Modern Two-Way AI Data Center Fiber Fabric'
    : 'ACTIVE — 1980s One-Way TV Broadcast Tower';

  ctx.clearRect(0, 0, DESIGN_W, DESIGN_H);
  drawGrid(ctx);
  ctx.fillStyle = isAi ? '#0c192c' : '#111c30';
  ctx.fillRect(76, 108, 132, 184);
  ctx.strokeStyle = isAi ? '#38bdf8' : '#fbbf24';
  ctx.lineWidth = 2;
  ctx.strokeRect(76, 108, 132, 184);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 12px sans-serif';
  ctx.fillText(isAi ? 'AI DATA CENTER' : '1980s TV TOWER', 92, 205);

  [88, 200, 312].forEach((uy, i) => {
    ctx.strokeStyle = isAi ? '#38bdf8' : '#fbbf24';
    ctx.strokeRect(530, uy - 24, 120, 48);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '11px sans-serif';
    ctx.fillText(isAi ? 'User Stream #' + (i + 1) : 'Home TV #' + (i + 1), 548, uy + 4);
    ctx.beginPath();
    ctx.moveTo(208, 200);
    ctx.lineTo(530, uy);
    ctx.strokeStyle = '#1e2d45';
    ctx.stroke();

    const p = (netClock + i * 0.2) % 1;
    ctx.fillStyle = isAi ? '#38bdf8' : '#fbbf24';
    ctx.beginPath();
    ctx.arc(208 + 322 * p, 200 + (uy - 200) * p, 5, 0, Math.PI * 2);
    ctx.fill();

    if (isAi) {
      const p2 = (netClock + 0.5 + i * 0.2) % 1;
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(530 - 322 * p2, uy + (200 - uy) * p2, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  });
}

function copyNda() {
  const txt = 'Subject: NDA Briefing Request — Hybrid Electro-Mechanical Data Center & Materials R&D (SelectUSA / RVO)';
  if (navigator.clipboard) navigator.clipboard.writeText(txt);
  document.getElementById('ndaMsg').textContent = 'Copied briefing template';
}

/* === MASTER LOOP === */
function animate() {
  switch (activeTab) {
    case 0: drawLightLab(); break;
    case 1: drawBroadcast(); break;
    case 2: drawCRT(); break;
    case 3: drawGPURace(); break;
    case 4: drawEMI(); break;
    case 5: drawNetwork(); break;
  }
  requestAnimationFrame(animate);
}

window.addEventListener('load', () => {
  requestAnimationFrame(animate);
});
</script>
</body>
</html>
`;
}

export function downloadStandaloneHtml(): void {
  const html = buildStandaloneHtml();
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'index.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
