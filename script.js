/* ============================================================
   GK KARTHIKEYA — CLOUD & DEVOPS PORTFOLIO
   Scroll-Reactive Cloud Background Engine + Interactivity
============================================================ */

/**
 * Edit this config object to plug in your live links & photo.
 * Leave values empty ("") to keep the built-in graceful fallbacks.
 */
const PORTFOLIO_CONFIG = {
  email: 'karthikeya0631@gmail.com',
  phone: '+91 93908 08092',
  profileImage: '', // e.g. 'assets/profile.jpg'
  socials: {
    github: '',   // e.g. 'https://github.com/your-username'
    linkedin: '', // e.g. 'https://linkedin.com/in/your-username'
  },
  projectLinks: {
    chatbot: { github: '', demo: '' },
    dr: { github: '', demo: '' },
    dogbreed: { github: '', demo: '' },
    voice: { github: '', demo: '' },
  },
};

/* ============================================================
   PROJECT DETAILS (Preserved accurately from existing source)
============================================================ */
const PROJECTS_DATA = {
  chatbot: {
    eyebrow: 'PROJECT 01 · NLP & CLOUD',
    title: 'AI Chatbot for Hospital Booking',
    overview:
      'Developed an AI-powered chatbot for hospital appointment booking and healthcare assistance.',
    sections: [
      {
        heading: 'Key Features',
        items: [
          'Appointment booking and scheduling.',
          'Symptom-based suggestions using NLP.',
          'Nearby hospital recommendations.',
          'Real-time slot availability management.',
          'Cloud-hosted backend integration.',
          'Intent classification and response automation.',
        ],
      },
    ],
    tech: ['Python', 'NLP', 'AWS Cloud Services', 'Chatbot Frameworks'],
  },
  dr: {
    eyebrow: 'PROJECT 02 · AWS + GOOGLE CLOUD',
    title: 'Multi-Cloud Disaster Recovery',
    overview:
      'Designed and implemented a Multi-Cloud Disaster Recovery architecture using AWS and Google Cloud.',
    sections: [
      {
        heading: 'Key Features',
        items: [
          'Automatic backup of AWS resources to GCP.',
          'Cross-cloud failover mechanism.',
          'Disaster recovery automation.',
          'High availability and fault tolerance.',
          'Near-zero RTO and RPO targets.',
          'Data redundancy across cloud providers.',
        ],
      },
    ],
    tech: ['AWS EC2', 'AWS S3', 'Google Cloud Storage', 'Compute Engine'],
  },
  dogbreed: {
    eyebrow: 'PROJECT 03 · SEP 2024 – NOV 2024',
    title: 'Dog Breed Classification System',
    overview:
      'Built and trained an AI-powered dog breed classification system using Amazon Rekognition.',
    sections: [
      {
        heading: 'Achievements',
        items: [
          'Achieved approximately 85% prediction accuracy.',
          'Improved performance by 20% through dataset optimization.',
          'Processed and analyzed multiple image datasets.',
          'Developed automated image preprocessing pipelines.',
          'Enabled real-time breed prediction using AWS services.',
          'Optimized model evaluation and prediction workflows.',
        ],
      },
    ],
    tech: ['AWS Rekognition', 'Python', 'Machine Learning', 'Image Processing'],
  },
  voice: {
    eyebrow: 'PROJECT 04 · AWS AI & VECTOR SEARCH',
    title: 'AI Voice-Powered Photo Search Engine',
    overview:
      "Managing large personal photo collections is time-consuming because traditional file systems rely on filenames and folder structures, making it nearly impossible to locate images by their visual content. Users have no intuitive way to search for photos using natural language queries such as 'beach sunset' or 'pictures with my dog'.",
    sections: [
      {
        heading: 'Solution Architecture',
        text: 'Developed an AI-powered semantic image search system that indexes local photo collections using Amazon Rekognition for image label extraction and Amazon Bedrock Titan Embeddings for converting visual descriptions into high-dimensional semantic vectors stored in a FAISS vector database. Users speak natural language queries transcribed by AWS Transcribe and matched against indexed image vectors through nearest-neighbor similarity search. Results are automatically organized into numbered output folders with confidence scores, query reports, and search history logs.',
      },
      {
        heading: 'AWS Services',
        items: [
          'Amazon Rekognition',
          'Amazon Bedrock Titan Embeddings',
          'AWS Transcribe',
          'AWS SDK (Boto3)',
        ],
      },
    ],
    tech: ['FAISS Vector Search', 'Pillow (PIL)', 'NumPy', 'SoundDevice', 'Python'],
  },
};

/* ============================================================
   CLOUD ARCHITECTURE INSPECTOR DATA
============================================================ */
const ARCH_NODES = {
  user: {
    tag: 'LAYER 01 · INGRESS',
    title: 'User / Voice Input',
    desc: 'Requests enter the system via natural language prompts, hospital booking queries, image uploads, or spoken commands captured for transcription.',
    chips: [
      { label: 'Natural Language', cls: 'pill-cyan' },
      { label: 'Audio Input', cls: 'pill-blue' },
      { label: 'Image Datasets', cls: 'pill-purple' },
    ],
  },
  frontend: {
    tag: 'LAYER 02 · INTERFACE',
    title: 'Conversational & Media Interface',
    desc: 'Captures user intents or records audio locally with SoundDevice, preprocessing inputs and image files using Pillow (PIL) and NumPy before calling cloud services.',
    chips: [
      { label: 'Chatbot Interface', cls: 'pill-cyan' },
      { label: 'SoundDevice', cls: 'pill-teal' },
      { label: 'Pillow (PIL)', cls: 'pill-teal' },
    ],
  },
  api: {
    tag: 'LAYER 03 · ORCHESTRATION',
    title: 'Python, Boto3 & AWS Transcribe',
    desc: 'Python workflows orchestrated with AWS SDK (Boto3) route intents, trigger Lambda automation, and transcribe spoken queries through AWS Transcribe.',
    chips: [
      { label: 'Python', cls: 'pill-teal' },
      { label: 'AWS SDK (Boto3)', cls: 'pill-cyan' },
      { label: 'AWS Lambda', cls: 'pill-blue' },
      { label: 'AWS Transcribe', cls: 'pill-purple' },
    ],
  },
  compute: {
    tag: 'LAYER 04 · COMPUTE & AI',
    title: 'AWS EC2, Rekognition & Bedrock',
    desc: 'Core cloud workloads run on AWS EC2, while Amazon Rekognition extracts visual labels and breeds and Amazon Bedrock Titan generates semantic embeddings.',
    chips: [
      { label: 'AWS EC2', cls: 'pill-cyan' },
      { label: 'Amazon Rekognition', cls: 'pill-purple' },
      { label: 'Bedrock Titan', cls: 'pill-purple' },
      { label: 'Compute Engine', cls: 'pill-blue' },
    ],
  },
  data: {
    tag: 'LAYER 05 · SEMANTIC INDEX',
    title: 'FAISS Vector Database',
    desc: 'High-dimensional embeddings are indexed in FAISS for fast nearest-neighbor similarity search, returning ranked matches with confidence scores and query logs.',
    chips: [
      { label: 'FAISS Vector Search', cls: 'pill-cyan' },
      { label: 'NumPy', cls: 'pill-teal' },
      { label: 'Similarity Search', cls: 'pill-blue' },
    ],
  },
  storage: {
    tag: 'LAYER 06 · STORAGE & DR',
    title: 'AWS S3 ↔ Google Cloud Storage',
    desc: 'Objects, backups, and output reports persist in AWS S3 with automated cross-cloud replication and failover to Google Cloud Storage for near-zero RTO and RPO.',
    chips: [
      { label: 'AWS S3', cls: 'pill-cyan' },
      { label: 'Google Cloud Storage', cls: 'pill-blue' },
      { label: 'Cross-Cloud Failover', cls: 'pill-purple' },
    ],
  },
};

/* ============================================================
   UTILITIES
============================================================ */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

function lerpRGB(c1, c2, t) {
  return [
    Math.round(lerp(c1[0], c2[0], t)),
    Math.round(lerp(c1[1], c2[1], t)),
    Math.round(lerp(c1[2], c2[2], t)),
  ];
}

function rgbStr(c, alpha = 1) {
  return alpha >= 1 ? `rgb(${c[0]}, ${c[1]}, ${c[2]})` : `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${alpha})`;
}

/* ============================================================
   TOAST NOTIFICATION
============================================================ */
const toastEl = document.getElementById('toast');
let toastTimer = null;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3200);
}

/* ============================================================
   OPTIONAL PROFILE PHOTO & SOCIAL LINK HYDRATION
============================================================ */
if (PORTFOLIO_CONFIG.profileImage) {
  const frame = document.getElementById('avatarFrame');
  if (frame) {
    const img = document.createElement('img');
    img.src = PORTFOLIO_CONFIG.profileImage;
    img.alt = 'Gundra Kedara Karthikeya';
    img.addEventListener('load', () => {
      frame.innerHTML = '';
      frame.appendChild(img);
    });
  }
}

document.querySelectorAll('[data-social]').forEach((el) => {
  const key = el.getAttribute('data-social');
  const url = PORTFOLIO_CONFIG.socials[key];
  if (url) {
    el.setAttribute('href', url);
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener noreferrer');
  } else {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const label = key === 'github' ? 'GitHub' : 'LinkedIn';
      showToast(`Add your ${label} URL in script.js → PORTFOLIO_CONFIG.socials.${key}`);
    });
  }
});

document.querySelectorAll('[data-link-notice]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const card = btn.closest('[data-project]');
    const key = card?.dataset.project;
    const isDemo = btn.dataset.linkNotice.toLowerCase().includes('demo');
    const url = key ? PORTFOLIO_CONFIG.projectLinks[key]?.[isDemo ? 'demo' : 'github'] : '';
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      showToast(`${btn.dataset.linkNotice} link not set yet — update PORTFOLIO_CONFIG.projectLinks.${key || 'id'}.`);
    }
  });
});

/* ============================================================
   HERO TYPING ANIMATION
============================================================ */
const typedRoleEl = document.getElementById('typedRole');
const ROLES = [
  'Cloud Computing Enthusiast',
  'AWS Cloud Developer',
  'DevOps & IaC Builder',
  'AI & ML Student',
];

if (typedRoleEl && !prefersReducedMotion) {
  let roleIdx = 0;
  let charIdx = ROLES[0].length;
  let deleting = true;

  const tick = () => {
    const current = ROLES[roleIdx];
    if (deleting) {
      charIdx -= 1;
      typedRoleEl.textContent = current.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % ROLES.length;
        setTimeout(tick, 320);
        return;
      }
      setTimeout(tick, 34);
    } else {
      charIdx += 1;
      typedRoleEl.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(tick, 2200);
        return;
      }
      setTimeout(tick, 62);
    }
  };
  setTimeout(tick, 2000);
}

/* ============================================================
   SCROLL-REACTIVE MONOCHROME CLOUD ENGINE (7 CLOUD ZONES)
   Smoothly morphs luminance, parallax clouds, and live
   cloud-infrastructure canvas art as the user scrolls.
============================================================ */
const THEMES = {
  hero: {
    zone: 'EDGE',
    base: [5, 5, 6],
    orb1: [255, 255, 255],
    orb2: [161, 161, 170],
    orb3: [212, 212, 216],
    accentA: [255, 255, 255],
    accentB: [212, 212, 216],
    accentC: [161, 161, 170],
    o1Pos: [76, 10],
    o2Pos: [14, 82],
  },
  about: {
    zone: 'GRID',
    base: [10, 10, 12],
    orb1: [244, 244, 245],
    orb2: [113, 113, 122],
    orb3: [212, 212, 216],
    accentA: [255, 255, 255],
    accentB: [161, 161, 170],
    accentC: [113, 113, 122],
    o1Pos: [20, 22],
    o2Pos: [82, 74],
  },
  skills: {
    zone: 'MESH',
    base: [7, 7, 9],
    orb1: [228, 228, 231],
    orb2: [161, 161, 170],
    orb3: [255, 255, 255],
    accentA: [250, 250, 250],
    accentB: [212, 212, 216],
    accentC: [113, 113, 122],
    o1Pos: [78, 28],
    o2Pos: [22, 68],
  },
  architecture: {
    zone: 'FLOW',
    base: [12, 12, 14],
    orb1: [255, 255, 255],
    orb2: [212, 212, 216],
    orb3: [161, 161, 170],
    accentA: [255, 255, 255],
    accentB: [228, 228, 231],
    accentC: [161, 161, 170],
    o1Pos: [50, 12],
    o2Pos: [52, 88],
  },
  projects: {
    zone: 'CLUS',
    base: [6, 6, 8],
    orb1: [212, 212, 216],
    orb2: [255, 255, 255],
    orb3: [113, 113, 122],
    accentA: [255, 255, 255],
    accentB: [161, 161, 170],
    accentC: [228, 228, 231],
    o1Pos: [18, 16],
    o2Pos: [84, 80],
  },
  certs: {
    zone: 'VAULT',
    base: [11, 11, 13],
    orb1: [244, 244, 245],
    orb2: [161, 161, 170],
    orb3: [228, 228, 231],
    accentA: [255, 255, 255],
    accentB: [212, 212, 216],
    accentC: [161, 161, 170],
    o1Pos: [72, 18],
    o2Pos: [20, 82],
  },
  contact: {
    zone: 'LINK',
    base: [4, 4, 5],
    orb1: [255, 255, 255],
    orb2: [161, 161, 170],
    orb3: [228, 228, 231],
    accentA: [255, 255, 255],
    accentB: [212, 212, 216],
    accentC: [161, 161, 170],
    o1Pos: [50, 92],
    o2Pos: [16, 18],
  },
};

const sections = Array.from(document.querySelectorAll('section[data-theme]'));
const bgBase = document.getElementById('bgBase');
const cloudsBack = document.getElementById('cloudsBack');
const cloudsFront = document.getElementById('cloudsFront');
const orb1 = document.getElementById('orb1');
const orb2 = document.getElementById('orb2');
const orb3 = document.getElementById('orb3');
const scrollProgress = document.getElementById('scrollProgress');
const siteHeader = document.getElementById('siteHeader');
const navLinks = Array.from(document.querySelectorAll('.nav-link'));
const telemetryNodes = Array.from(document.querySelectorAll('.telemetry-node'));
const telemetryZone = document.getElementById('telemetryZone');
const telemetryPct = document.getElementById('telemetryPct');
const footerZone = document.getElementById('footerZone');

const canvas = document.getElementById('cloudCanvas');
const ctx = canvas ? canvas.getContext('2d') : null;

let viewW = window.innerWidth;
let viewH = window.innerHeight;
let dpr = Math.min(window.devicePixelRatio || 1, 2);

const pointer = { x: viewW * 0.5, y: viewH * 0.4, active: false };
let targetScrollPos = 0; // continuous index 0..(sections.length - 1)
let smoothScrollPos = 0;
let activeSectionIdx = 0;

// Seed particle pools for each background layer
const meshNodes = [];
const flowStreams = [];
const clusterDiamonds = [];
const edgeParticles = [];
const uplinkSparks = [];

function seedParticles() {
  meshNodes.length = 0;
  flowStreams.length = 0;
  clusterDiamonds.length = 0;
  edgeParticles.length = 0;
  uplinkSparks.length = 0;

  const isSmall = viewW < 768;
  const meshCount = isSmall ? 26 : 52;
  for (let i = 0; i < meshCount; i++) {
    meshNodes.push({
      x: Math.random() * viewW,
      y: Math.random() * viewH,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      r: 1.4 + Math.random() * 2.1,
      hue: Math.random() > 0.45 ? 0 : 1,
    });
  }

  const streamCount = isSmall ? 10 : 20;
  for (let i = 0; i < streamCount; i++) {
    flowStreams.push({
      y: (i + 0.5) * (viewH / streamCount) + (Math.random() - 0.5) * 20,
      x: Math.random() * viewW,
      speed: 0.9 + Math.random() * 2.1,
      len: 70 + Math.random() * 160,
      alpha: 0.14 + Math.random() * 0.28,
      curve: (Math.random() - 0.5) * 18,
    });
  }

  const clusterCount = isSmall ? 8 : 16;
  for (let i = 0; i < clusterCount; i++) {
    clusterDiamonds.push({
      x: Math.random() * viewW,
      y: Math.random() * viewH,
      size: 16 + Math.random() * 44,
      vy: -0.18 - Math.random() * 0.25,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.006,
      alpha: 0.08 + Math.random() * 0.14,
    });
  }

  const edgeCount = isSmall ? 24 : 46;
  for (let i = 0; i < edgeCount; i++) {
    edgeParticles.push({
      x: Math.random() * viewW,
      y: Math.random() * viewH,
      vy: -0.15 - Math.random() * 0.35,
      vx: (Math.random() - 0.5) * 0.15,
      r: 1 + Math.random() * 2.3,
      alpha: 0.18 + Math.random() * 0.45,
    });
  }

  const sparkCount = isSmall ? 18 : 34;
  for (let i = 0; i < sparkCount; i++) {
    uplinkSparks.push({
      x: Math.random() * viewW,
      y: viewH * (0.45 + Math.random() * 0.65),
      vy: -0.35 - Math.random() * 0.65,
      r: 1 + Math.random() * 1.9,
      alpha: 0.2 + Math.random() * 0.5,
    });
  }
}

function resizeCanvas() {
  viewW = window.innerWidth;
  viewH = window.innerHeight;
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  if (canvas) {
    canvas.width = Math.floor(viewW * dpr);
    canvas.height = Math.floor(viewH * dpr);
    canvas.style.width = `${viewW}px`;
    canvas.style.height = `${viewH}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  seedParticles();
}

function computeScrollMetrics() {
  const scrollY = window.scrollY;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const progress = clamp(scrollY / maxScroll, 0, 1);

  if (scrollProgress) {
    scrollProgress.style.width = `${(progress * 100).toFixed(2)}%`;
  }
  if (telemetryPct) {
    telemetryPct.textContent = `${String(Math.round(progress * 100)).padStart(2, '0')}%`;
  }
  if (siteHeader) {
    siteHeader.classList.toggle('scrolled', scrollY > 24);
  }

  // Compute continuous section index based on viewport center
  const probe = scrollY + viewH * 0.45;
  let pos = 0;
  const centers = sections.map((sec) => sec.offsetTop + Math.min(sec.offsetHeight * 0.35, viewH * 0.4));

  if (probe <= centers[0]) {
    pos = 0;
  } else if (probe >= centers[centers.length - 1]) {
    pos = centers.length - 1;
  } else {
    for (let i = 0; i < centers.length - 1; i++) {
      if (probe >= centers[i] && probe <= centers[i + 1]) {
        pos = i + (probe - centers[i]) / Math.max(1, centers[i + 1] - centers[i]);
        break;
      }
    }
  }
  targetScrollPos = pos;

  const nearest = Math.round(pos);
  if (nearest !== activeSectionIdx || !telemetryZone.dataset.init) {
    activeSectionIdx = nearest;
    const sec = sections[nearest];
    const id = sec.id;
    const zone = sec.dataset.zone || 'EDGE';

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
    });
    telemetryNodes.forEach((node) => {
      node.classList.toggle('active', node.dataset.section === id);
    });
    if (telemetryZone) {
      telemetryZone.textContent = zone;
      telemetryZone.dataset.init = '1';
    }
    if (footerZone) {
      footerZone.textContent = zone;
    }
  }
}

/* Reusable crisp geometric cloud silhouette drawer */
function drawCloud(x, y, scale, strokeColor, fillColor, lineWidth = 1.2, dashed = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.beginPath();
  ctx.moveTo(-48, 22);
  ctx.lineTo(48, 22);
  ctx.bezierCurveTo(64, 22, 72, 10, 68, -4);
  ctx.bezierCurveTo(65, -15, 55, -21, 43, -20);
  ctx.bezierCurveTo(38, -39, 20, -50, 1, -46);
  ctx.bezierCurveTo(-14, -43, -25, -32, -28, -18);
  ctx.bezierCurveTo(-40, -21, -54, -12, -55, 2);
  ctx.bezierCurveTo(-56, 14, -56, 22, -48, 22);
  ctx.closePath();

  if (fillColor) {
    ctx.fillStyle = fillColor;
    ctx.fill();
  }
  if (strokeColor) {
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = lineWidth;
    if (dashed) ctx.setLineDash([5, 5]);
    ctx.stroke();
  }
  ctx.restore();
}

/* Layer drawing helpers (100% Monochrome Cloud Engineering) */
function drawHeroEdge(w, alpha, time) {
  if (alpha < 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha;

  // Sweeping atmospheric orbital arcs
  const cx = w * 0.5 + (pointer.x - viewW * 0.5) * 0.025;
  const cy = viewH * 1.15;
  for (let i = 0; i < 4; i++) {
    const radius = viewH * (0.68 + i * 0.16);
    ctx.beginPath();
    ctx.arc(cx, cy, radius, Math.PI * 1.08, Math.PI * 1.92);
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(255, 255, 255, 0.12)' : 'rgba(161, 161, 170, 0.09)';
    ctx.lineWidth = 1;
    ctx.setLineDash([8, 12]);
    ctx.lineDashOffset = -time * (14 + i * 6);
    ctx.stroke();
  }
  ctx.setLineDash([]);

  // Minimal floating hero wireframe clouds
  const drift = Math.sin(time * 0.35) * 18;
  drawCloud(viewW * 0.18 + drift, viewH * 0.24, 1.35, 'rgba(255,255,255,0.16)', 'rgba(255,255,255,0.025)', 1.1);
  drawCloud(viewW * 0.84 - drift * 0.8, viewH * 0.72, 1.15, 'rgba(255,255,255,0.13)', 'rgba(255,255,255,0.02)', 1, true);
  drawCloud(viewW * 0.56 + drift * 0.5, viewH * 0.88, 0.9, 'rgba(212,212,216,0.1)', null, 1);

  // Drifting mist particles
  edgeParticles.forEach((p) => {
    if (!prefersReducedMotion) {
      p.y += p.vy;
      p.x += p.vx;
      if (p.y < -10) {
        p.y = viewH + 10;
        p.x = Math.random() * viewW;
      }
    }
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha * 0.75})`;
    ctx.fill();
  });

  ctx.restore();
}

function drawAboutBlueprint(alpha, time) {
  if (alpha < 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha;

  const step = 64;
  const offsetY = -(window.scrollY * 0.14) % step;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.065)';
  ctx.lineWidth = 1;

  for (let x = 0; x <= viewW; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, viewH);
    ctx.stroke();
  }
  for (let y = offsetY; y <= viewH; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(viewW, y);
    ctx.stroke();
  }

  // Availability Zone cloud hub with pulsing radar rings
  const rx = viewW * 0.78;
  const ry = viewH * 0.52;
  for (let i = 0; i < 3; i++) {
    const r = ((time * 36 + i * 110) % 330) + 40;
    const ringAlpha = (1 - r / 370) * 0.24;
    ctx.beginPath();
    ctx.arc(rx, ry, r, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(255, 255, 255, ${ringAlpha})`;
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }
  drawCloud(rx, ry + 4, 1.05, 'rgba(255,255,255,0.28)', 'rgba(255,255,255,0.04)', 1.2);
  drawCloud(viewW * 0.16, viewH * 0.74, 1.25, 'rgba(255,255,255,0.14)', null, 1, true);

  // Connecting dashed blueprint lines between clouds
  ctx.beginPath();
  ctx.setLineDash([4, 6]);
  ctx.moveTo(viewW * 0.16 + 52, viewH * 0.74);
  ctx.lineTo(rx - 52, ry + 4);
  ctx.strokeStyle = 'rgba(255,255,255,0.1)';
  ctx.stroke();
  ctx.setLineDash([]);

  // Glowing intersection crosshairs
  ctx.fillStyle = 'rgba(255, 255, 255, 0.34)';
  for (let x = step; x < viewW; x += step * 2) {
    for (let y = offsetY + step; y < viewH; y += step * 2) {
      ctx.fillRect(x - 1.5, y - 1.5, 3, 3);
    }
  }

  ctx.restore();
}

function drawSkillsMesh(alpha, time) {
  if (alpha < 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha;

  const maxDist = viewW < 768 ? 115 : 155;
  for (let i = 0; i < meshNodes.length; i++) {
    const n = meshNodes[i];
    if (!prefersReducedMotion) {
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > viewW) n.vx *= -1;
      if (n.y < 0 || n.y > viewH) n.vy *= -1;
    }

    for (let j = i + 1; j < meshNodes.length; j++) {
      const m = meshNodes[j];
      const dx = n.x - m.x;
      const dy = n.y - m.y;
      const d = Math.hypot(dx, dy);
      if (d < maxDist) {
        const lineA = (1 - d / maxDist) * 0.24;
        ctx.beginPath();
        ctx.moveTo(n.x, n.y);
        ctx.lineTo(m.x, m.y);
        ctx.strokeStyle = n.hue === 0 ? `rgba(255, 255, 255, ${lineA})` : `rgba(161, 161, 170, ${lineA})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    if (pointer.active) {
      const pd = Math.hypot(n.x - pointer.x, n.y - pointer.y);
      if (pd < 190) {
        ctx.beginPath();
        ctx.moveTo(n.x, n.y);
        ctx.lineTo(pointer.x, pointer.y);
        ctx.strokeStyle = `rgba(255, 255, 255, ${(1 - pd / 190) * 0.42})`;
        ctx.stroke();
      }
    }

    // Draw mini cloud silhouettes on every 7th node for unmistakable cloud-mesh motif
    if (i % 7 === 0) {
      drawCloud(n.x, n.y + 2, 0.34, 'rgba(255,255,255,0.45)', 'rgba(255,255,255,0.08)', 2.4);
    } else {
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = n.hue === 0 ? 'rgba(255, 255, 255, 0.72)' : 'rgba(161, 161, 170, 0.68)';
      ctx.fill();
    }
  }

  // Subtle central drifting cloud halo
  drawCloud(viewW * 0.5 + Math.sin(time * 0.3) * 24, viewH * 0.5, 2.2, 'rgba(255,255,255,0.07)', null, 0.7, true);

  ctx.restore();
}

function drawArchitectureFlow(alpha) {
  if (alpha < 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha;

  flowStreams.forEach((s, idx) => {
    if (!prefersReducedMotion) {
      s.x += s.speed;
      if (s.x - s.len > viewW) {
        s.x = -s.len - Math.random() * 120;
      }
    }

    // Subtle full-width VPC lane guide + periodic cloud relay nodes
    if (idx % 2 === 0) {
      ctx.beginPath();
      ctx.moveTo(0, s.y);
      ctx.lineTo(viewW, s.y);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.055)';
      ctx.lineWidth = 1;
      ctx.stroke();

      if (idx % 4 === 0) {
        const cx = ((idx * 190 + 120) % Math.max(260, viewW - 120)) + 60;
        drawCloud(cx, s.y + 4, 0.48, 'rgba(255,255,255,0.22)', 'rgba(10,10,12,0.65)', 1.8);
      }
    }

    const grad = ctx.createLinearGradient(s.x - s.len, s.y, s.x, s.y);
    grad.addColorStop(0, 'rgba(255, 255, 255, 0)');
    grad.addColorStop(0.7, `rgba(212, 212, 216, ${s.alpha})`);
    grad.addColorStop(1, `rgba(255, 255, 255, ${Math.min(1, s.alpha * 2.1)})`);

    ctx.beginPath();
    ctx.moveTo(s.x - s.len, s.y);
    ctx.lineTo(s.x, s.y);
    ctx.strokeStyle = grad;
    ctx.lineWidth = idx % 4 === 0 ? 2 : 1.2;
    ctx.stroke();

    // Packet head
    ctx.beginPath();
    ctx.arc(s.x, s.y, 2, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, s.alpha * 2.2)})`;
    ctx.fill();
  });

  ctx.restore();
}

function drawProjectsCluster(alpha, time) {
  if (alpha < 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha;

  // Multi-cloud paired cluster nodes with curved replication arcs
  const pairs = [
    [viewW * 0.14, viewH * 0.25, viewW * 0.34, viewH * 0.18],
    [viewW * 0.66, viewH * 0.22, viewW * 0.88, viewH * 0.32],
    [viewW * 0.12, viewH * 0.78, viewW * 0.36, viewH * 0.84],
    [viewW * 0.68, viewH * 0.74, viewW * 0.9, viewH * 0.82],
  ];

  pairs.forEach(([x1, y1, x2, y2], idx) => {
    const bob = Math.sin(time * 0.55 + idx * 1.4) * 9;
    const my = Math.min(y1, y2) - 42 + bob;
    const mx = (x1 + x2) * 0.5;

    ctx.beginPath();
    ctx.moveTo(x1, y1 + bob);
    ctx.quadraticCurveTo(mx, my, x2, y2 - bob);
    ctx.setLineDash([5, 6]);
    ctx.lineDashOffset = -time * 22;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 1.1;
    ctx.stroke();
    ctx.setLineDash([]);

    // Moving white sync pulse along quadratic bezier curve
    const t = (time * 0.38 + idx * 0.27) % 1;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2;
    const py = (1 - t) * (1 - t) * (y1 + bob) + 2 * (1 - t) * t * my + t * t * (y2 - bob);
    ctx.beginPath();
    ctx.arc(px, py, 3, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.fill();

    drawCloud(x1, y1 + bob, 0.7, 'rgba(255,255,255,0.22)', 'rgba(255,255,255,0.03)', 1.3);
    drawCloud(x2, y2 - bob, 0.62, 'rgba(161,161,170,0.24)', 'rgba(255,255,255,0.025)', 1.3, true);
  });

  // Subtle floating mini-clouds drifting upward
  clusterDiamonds.forEach((d, idx) => {
    if (!prefersReducedMotion) {
      d.y += d.vy;
      if (d.y < -60) {
        d.y = viewH + 60;
        d.x = Math.random() * viewW;
      }
    }
    drawCloud(
      d.x,
      d.y,
      (d.size / 64),
      `rgba(255,255,255,${d.alpha * 0.9})`,
      idx % 3 === 0 ? `rgba(255,255,255,${d.alpha * 0.16})` : null,
      1.3
    );
  });

  ctx.restore();
}

function drawCertsVault(alpha, time) {
  if (alpha < 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha;

  const size = viewW < 768 ? 46 : 58;
  const h = Math.sqrt(3) * size;
  const horiz = size * 1.5;
  const waveRadius = ((time * 120) % Math.max(viewW, viewH)) * 1.1;
  const cx = viewW * 0.5;
  const cy = viewH * 0.5;

  ctx.lineWidth = 1;
  for (let col = -1; col < viewW / horiz + 2; col++) {
    for (let row = -1; row < viewH / h + 2; row++) {
      const x = col * horiz;
      const y = row * h + (col % 2 === 0 ? 0 : h / 2);
      const dist = Math.hypot(x - cx, y - cy);
      const waveBoost = Math.max(0, 1 - Math.abs(dist - waveRadius) / 90);
      const strokeA = 0.045 + waveBoost * 0.2;

      ctx.beginPath();
      for (let s = 0; s < 6; s++) {
        const ang = (Math.PI / 3) * s;
        const px = x + size * 0.86 * Math.cos(ang);
        const py = y + size * 0.86 * Math.sin(ang);
        if (s === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.strokeStyle = `rgba(255, 255, 255, ${strokeA})`;
      ctx.stroke();
    }
  }

  // Subtle floating verified cloud silhouettes
  drawCloud(viewW * 0.22, viewH * 0.3 + Math.sin(time * 0.4) * 10, 1.1, 'rgba(255,255,255,0.16)', 'rgba(255,255,255,0.025)', 1.1);
  drawCloud(viewW * 0.8, viewH * 0.72 - Math.sin(time * 0.35) * 10, 1.25, 'rgba(255,255,255,0.14)', null, 1, true);

  ctx.restore();
}

function drawContactHorizon(alpha, time) {
  if (alpha < 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha;

  // Luminous monochrome planetary uplink horizon arc
  const cx = viewW * 0.5;
  const r = Math.max(viewW * 0.95, 920);
  const cy = viewH + r - Math.min(viewH * 0.18, 150);

  const glow = ctx.createRadialGradient(cx, cy, r - 6, cx, cy, r + 120);
  glow.addColorStop(0, 'rgba(255, 255, 255, 0.26)');
  glow.addColorStop(0.45, 'rgba(161, 161, 170, 0.1)');
  glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, cy, r + 120, Math.PI, 0);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(cx, cy, r, Math.PI * 1.15, Math.PI * 1.85);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Layered cloudscape drifting calmly along the horizon
  const drift = Math.sin(time * 0.25) * 26;
  drawCloud(viewW * 0.18 + drift, viewH - 60, 1.8, 'rgba(255,255,255,0.16)', 'rgba(255,255,255,0.035)', 0.9);
  drawCloud(viewW * 0.52 - drift * 0.6, viewH - 36, 2.2, 'rgba(255,255,255,0.2)', 'rgba(255,255,255,0.045)', 0.8);
  drawCloud(viewW * 0.84 + drift * 0.7, viewH - 64, 1.7, 'rgba(255,255,255,0.14)', 'rgba(255,255,255,0.03)', 0.9);

  // Soft beacon pulse above horizon
  const pulseR = ((time * 42) % 240) + 20;
  ctx.beginPath();
  ctx.arc(cx, viewH - 70, pulseR, Math.PI, 0);
  ctx.strokeStyle = `rgba(255, 255, 255, ${(1 - pulseR / 260) * 0.22})`;
  ctx.lineWidth = 1;
  ctx.stroke();

  // Rising white uplink sparks
  uplinkSparks.forEach((sp) => {
    if (!prefersReducedMotion) {
      sp.y += sp.vy;
      if (sp.y < viewH * 0.15) {
        sp.y = viewH + 10;
        sp.x = Math.random() * viewW;
      }
    }
    ctx.beginPath();
    ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${sp.alpha * 0.8})`;
    ctx.fill();
  });

  ctx.restore();
}

function updateBackgroundTheme(pos) {
  const keys = sections.map((s) => s.dataset.theme || 'hero');
  const i0 = clamp(Math.floor(pos), 0, keys.length - 1);
  const i1 = clamp(i0 + 1, 0, keys.length - 1);
  const frac = pos - i0;

  const t0 = THEMES[keys[i0]] || THEMES.hero;
  const t1 = THEMES[keys[i1]] || THEMES.hero;

  const base = lerpRGB(t0.base, t1.base, frac);
  const c1 = lerpRGB(t0.orb1, t1.orb1, frac);
  const c2 = lerpRGB(t0.orb2, t1.orb2, frac);
  const c3 = lerpRGB(t0.orb3, t1.orb3, frac);
  const aA = lerpRGB(t0.accentA, t1.accentA, frac);
  const aB = lerpRGB(t0.accentB, t1.accentB, frac);
  const aC = lerpRGB(t0.accentC, t1.accentC, frac);

  const root = document.documentElement.style;
  root.setProperty('--accent-a', rgbStr(aA));
  root.setProperty('--accent-b', rgbStr(aB));
  root.setProperty('--accent-c', rgbStr(aC));

  if (bgBase) {
    bgBase.style.background = `radial-gradient(circle at ${lerp(t0.o1Pos[0], t1.o1Pos[0], frac)}% ${lerp(t0.o1Pos[1], t1.o1Pos[1], frac)}%, ${rgbStr(c1, 0.11)}, ${rgbStr(base)} 58%)`;
  }
  if (orb1) {
    orb1.style.background = `radial-gradient(circle, ${rgbStr(c1, 0.28)}, transparent 68%)`;
    orb1.style.transform = `translate3d(${(lerp(t0.o1Pos[0], t1.o1Pos[0], frac) - 70) * 0.5}vw, ${(lerp(t0.o1Pos[1], t1.o1Pos[1], frac) - 20) * 0.45}vh, 0)`;
  }
  if (orb2) {
    orb2.style.background = `radial-gradient(circle, ${rgbStr(c2, 0.24)}, transparent 68%)`;
    orb2.style.transform = `translate3d(${(lerp(t0.o2Pos[0], t1.o2Pos[0], frac) - 20) * 0.45}vw, ${(lerp(t0.o2Pos[1], t1.o2Pos[1], frac) - 80) * 0.38}vh, 0)`;
  }
  if (orb3) {
    orb3.style.background = `radial-gradient(circle, ${rgbStr(c3, 0.2)}, transparent 70%)`;
  }

  // Smooth vertical & subtle horizontal parallax on SVG cloud silhouette layers
  if (cloudsBack) {
    cloudsBack.style.transform = `translate3d(${Math.sin(pos * 1.1) * 18}px, ${-pos * 28}px, 0)`;
    cloudsBack.style.opacity = String(0.62 + Math.cos(pos * 1.5) * 0.16);
  }
  if (cloudsFront) {
    cloudsFront.style.transform = `translate3d(${-Math.sin(pos * 0.9) * 28}px, ${-pos * 46}px, 0)`;
    cloudsFront.style.opacity = String(0.55 + Math.sin(pos * 1.2) * 0.18);
  }
}

let startTime = performance.now();
function renderFrame(now) {
  const time = (now - startTime) * 0.001;
  smoothScrollPos = lerp(smoothScrollPos, targetScrollPos, prefersReducedMotion ? 1 : 0.08);
  updateBackgroundTheme(smoothScrollPos);

  if (ctx) {
    ctx.clearRect(0, 0, viewW, viewH);

    const weight = (index) => clamp(1 - Math.abs(smoothScrollPos - index), 0, 1);

    drawHeroEdge(viewW, weight(0), time);
    drawAboutBlueprint(weight(1), time);
    drawSkillsMesh(weight(2), time);
    drawArchitectureFlow(weight(3));
    drawProjectsCluster(weight(4), time);
    drawCertsVault(weight(5), time);
    drawContactHorizon(weight(6), time);
  }

  if (!prefersReducedMotion) {
    requestAnimationFrame(renderFrame);
  }
}

resizeCanvas();
computeScrollMetrics();
renderFrame(performance.now());

window.addEventListener('resize', () => {
  resizeCanvas();
  computeScrollMetrics();
  if (prefersReducedMotion) renderFrame(performance.now());
});

window.addEventListener('scroll', () => {
  computeScrollMetrics();
  if (prefersReducedMotion) renderFrame(performance.now());
}, { passive: true });

/* ============================================================
   DESKTOP AMBIENT CURSOR
============================================================ */
const cursorDot = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');
const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (canHover && cursorDot && cursorRing && !prefersReducedMotion) {
  let rx = pointer.x;
  let ry = pointer.y;

  document.addEventListener('mousemove', (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
    document.body.classList.add('has-pointer');
    cursorDot.style.transform = `translate3d(${pointer.x - 3}px, ${pointer.y - 3}px, 0)`;
  }, { passive: true });

  document.addEventListener('mouseleave', () => {
    pointer.active = false;
    document.body.classList.remove('has-pointer');
  });

  const animateCursor = () => {
    rx += (pointer.x - rx) * 0.16;
    ry += (pointer.y - ry) * 0.16;
    const half = cursorRing.classList.contains('active') ? 26 : 17;
    cursorRing.style.transform = `translate3d(${rx - half}px, ${ry - half}px, 0)`;
    requestAnimationFrame(animateCursor);
  };
  requestAnimationFrame(animateCursor);

  document.querySelectorAll('a, button, .arch-node, .project-card, .cert-card, .skill-card').forEach((el) => {
    el.addEventListener('mouseenter', () => cursorRing.classList.add('active'));
    el.addEventListener('mouseleave', () => cursorRing.classList.remove('active'));
  });
}

/* ============================================================
   MOBILE NAV MENU
============================================================ */
const navToggle = document.getElementById('navToggle');
const navLinksWrap = document.getElementById('navLinks');

if (navToggle && navLinksWrap) {
  const closeNav = () => {
    navToggle.classList.remove('open');
    navLinksWrap.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  };

  navToggle.addEventListener('click', () => {
    const isOpen = navLinksWrap.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinksWrap.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeNav));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeNav();
  });
}

/* ============================================================
   SCROLL REVEAL & SKILL BAR ANIMATIONS
============================================================ */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const card = entry.target;
        const pct = card.dataset.pct || '0';
        const fill = card.querySelector('.skill-fill');
        if (fill) {
          requestAnimationFrame(() => {
            fill.style.width = `${pct}%`;
          });
        }
        skillObserver.unobserve(card);
      }
    });
  },
  { threshold: 0.25 }
);
document.querySelectorAll('.skill-card').forEach((card) => skillObserver.observe(card));

/* ============================================================
   INTERACTIVE CLOUD ARCHITECTURE INSPECTOR
============================================================ */
const archTag = document.getElementById('archTag');
const archTitle = document.getElementById('archTitle');
const archDesc = document.getElementById('archDesc');
const archChips = document.getElementById('archChips');
const archButtons = Array.from(document.querySelectorAll('.arch-node'));

archButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const info = ARCH_NODES[btn.dataset.node];
    if (!info) return;

    archButtons.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });

    if (archTag) archTag.textContent = info.tag;
    if (archTitle) archTitle.textContent = info.title;
    if (archDesc) archDesc.textContent = info.desc;
    if (archChips) {
      archChips.innerHTML = info.chips
        .map((c) => `<span class="tech-pill ${c.cls}">${c.label}</span>`)
        .join('');
    }
  });
});

/* ============================================================
   MODAL (PROJECTS & CERTIFICATES)
============================================================ */
const modal = document.getElementById('modal');
const modalEyebrow = document.getElementById('modalEyebrow');
const modalTitle = document.getElementById('modalTitle');
const modalContent = document.getElementById('modalContent');
const modalClose = document.getElementById('modalClose');

function openModalShell(eyebrow, title) {
  if (!modal) return;
  modalEyebrow.textContent = eyebrow;
  modalTitle.textContent = title;
  modal.hidden = false;
  requestAnimationFrame(() => modal.classList.add('open'));
  document.body.style.overflow = 'hidden';
  modalClose?.focus();
}

function closeModal() {
  if (!modal || modal.hidden) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
  setTimeout(() => {
    modal.hidden = true;
    modalContent.innerHTML = '';
  }, 300);
}

function openProjectModal(key) {
  const data = PROJECTS_DATA[key];
  if (!data) return;

  const sectionsHtml = data.sections
    .map((sec) => {
      if (sec.text) {
        return `
          <div class="modal-section-block">
            <h4>${sec.heading}</h4>
            <p>${sec.text}</p>
          </div>`;
      }
      return `
        <div class="modal-section-block">
          <h4>${sec.heading}</h4>
          <ul class="modal-list">${sec.items.map((item) => `<li>${item}</li>`).join('')}</ul>
        </div>`;
    })
    .join('');

  const techHtml = data.tech
    .map((t) => `<span class="tech-pill pill-cyan">${t}</span>`)
    .join('');

  modalContent.innerHTML = `
    <div class="modal-section-block">
      <h4>Overview</h4>
      <p>${data.overview}</p>
    </div>
    ${sectionsHtml}
    <div class="modal-section-block">
      <h4>Technologies &amp; Libraries</h4>
      <div class="pill-wrap">${techHtml}</div>
    </div>
  `;

  openModalShell(data.eyebrow, data.title);
}

function openCertModal(file, title) {
  const wrapper = document.createElement('div');
  wrapper.className = 'iframe-loader';
  wrapper.innerHTML = `
    <div class="modal-loading-text">
      <span class="loading-dot"></span>
      <span class="loading-dot"></span>
      <span class="loading-dot"></span>
      <span>Loading PDF</span>
    </div>
    <iframe src="${file}" title="${title}"></iframe>
  `;
  const iframe = wrapper.querySelector('iframe');
  iframe.addEventListener('load', () => wrapper.classList.add('loaded'));

  const note = document.createElement('p');
  note.className = 'form-note';
  note.style.marginTop = '12px';
  note.innerHTML = `Having trouble viewing inline? <a href="${file}" target="_blank" rel="noopener noreferrer" style="color: var(--cyan);">Open ${file} in a new tab →</a>`;

  modalContent.innerHTML = '';
  modalContent.appendChild(wrapper);
  modalContent.appendChild(note);

  openModalShell('VERIFIED CREDENTIAL', title);
}

document.querySelectorAll('[data-open-project]').forEach((btn) => {
  btn.addEventListener('click', () => openProjectModal(btn.dataset.openProject));
});

document.querySelectorAll('[data-cert]').forEach((btn) => {
  btn.addEventListener('click', () => openCertModal(btn.dataset.cert, btn.dataset.certTitle || 'Certificate'));
});

modalClose?.addEventListener('click', closeModal);
modal?.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

/* ============================================================
   COPY BUTTONS & CONTACT FORM
============================================================ */
document.querySelectorAll('[data-copy]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const text = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(text);
      const orig = btn.textContent;
      btn.textContent = 'Copied!';
      showToast(`Copied ${text}`);
      setTimeout(() => { btn.textContent = orig; }, 1600);
    } catch {
      showToast(`Copy manually: ${text}`);
    }
  });
});

const contactForm = document.getElementById('contactForm');
contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('senderName').value.trim();
  const email = document.getElementById('senderEmail').value.trim();
  const subject = document.getElementById('senderSubject').value.trim() || `Portfolio Inquiry from ${name}`;
  const message = document.getElementById('senderMessage').value.trim();

  if (!name || !email || !message) {
    showToast('Please fill in your name, email, and message.');
    return;
  }

  const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
  const mailtoUrl = `mailto:${PORTFOLIO_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = mailtoUrl;
  showToast('Opening your email client with your message ready!');
  contactForm.reset();
});
