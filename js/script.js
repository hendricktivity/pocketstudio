// 1. TOP READING PROGRESS BAR
window.addEventListener('scroll', () => {
  const bar = document.getElementById('readingProgress');
  if (!bar) return;
  const scrollTop = document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const pct = height > 0 ? (scrollTop / height) * 100 : 0;
  bar.style.width = `${pct}%`;
});

// 2. MOBILE HAMBURGER MENU
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
}

// 3. MOUSE SPOTLIGHT EFFECT ON CARDS
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  });
});

// 4. SCROLL REVEAL
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// 5. INTERACTIVE #1: PRO STUDIO CONSOLE (index.html)
const appData = {
  camera: {
    stage: "STAGE 01 • CAPTURE",
    title: "Native Smartphone Camera",
    desc: "Start with clean composition before opening any editor. Turn on the 3x3 Rule of Thirds grid, wipe your lens, and press-and-hold your subject to lock AE/AF so exposure stays steady.",
    tags: ["3x3 Grid ON", "AE/AF Lock", "1x Optical Lens", "Natural Light"],
    img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80",
    caption: "VIEWFINDER ACTIVE • 4K 60FPS • AE/AF LOCKED"
  },
  lightroom: {
    stage: "STAGE 02 • PHOTO RETOUCH",
    title: "Lightroom Mobile & Snapseed",
    desc: "Recover bright skies by pulling down Highlights, lift moody details with Shadows, and sculpt signature tones using Color Mix (HSL) hue and luminance sliders.",
    tags: ["Highlights -40", "Shadows +25", "HSL Color Mix", "Tone Curve"],
    img: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=900&q=80",
    caption: "LIGHTROOM ENGINE • HSL COLOR MIX ACTIVE"
  },
  capcut: {
    stage: "STAGE 03 • VIDEO EDITING",
    title: "CapCut Mobile Editor",
    desc: "Eliminate dead air on the timeline, animate silky zoom-ins with diamond Keyframes, sync cuts to audio beats, and export crisp vertical reels at 1080p 60fps.",
    tags: ["Timeline Split", "Keyframe Zoom", "Beat Sync", "1080p • 60FPS"],
    img: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=900&q=80",
    caption: "CAPCUT TIMELINE • KEYFRAME INTERPOLATION ON"
  }
};

const appBtns = document.querySelectorAll('.app-btn');
appBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    appBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const data = appData[btn.dataset.app];
    if (!data) return;
    document.getElementById('appStage').textContent = data.stage;
    document.getElementById('appTitle').textContent = data.title;
    document.getElementById('appDesc').textContent = data.desc;
    document.getElementById('appTags').innerHTML = data.tags.map(t => `<span class="console-tag">${t}</span>`).join('');
    const preview = document.getElementById('consolePreview');
    if (preview) {
      preview.style.backgroundImage = `url('${data.img}')`;
      preview.querySelector('span').textContent = data.caption;
    }
  });
});

// 6. INTERACTIVE #2: LIVE CAMERA VIEWFINDER LAB (page1-capture.html)
const toggleGridBtn = document.getElementById('toggleGridBtn');
const thirdsOverlay = document.getElementById('thirdsOverlay');
if (toggleGridBtn && thirdsOverlay) {
  toggleGridBtn.addEventListener('click', () => {
    thirdsOverlay.classList.toggle('show');
    toggleGridBtn.classList.toggle('active-toggle');
    const on = thirdsOverlay.classList.contains('show');
    toggleGridBtn.textContent = on ? "Grid 3x3: ON ✓" : "Toggle 3x3 Grid";
  });
}

const toggleCrossBtn = document.getElementById('toggleCrossBtn');
const crossOverlay = document.getElementById('crossOverlay');
if (toggleCrossBtn && crossOverlay) {
  toggleCrossBtn.addEventListener('click', () => {
    crossOverlay.classList.toggle('show');
    toggleCrossBtn.classList.toggle('active-toggle');
    const on = crossOverlay.classList.contains('show');
    toggleCrossBtn.textContent = on ? "Focus Ring: ON ✓" : "Toggle Focus Ring";
  });
}

const evSlider = document.getElementById('evSlider');
const evValue = document.getElementById('evValue');
const camLabImg = document.getElementById('camLabImg');
if (evSlider && evValue && camLabImg) {
  evSlider.addEventListener('input', e => {
    const val = parseFloat(e.target.value);
    const brightness = 1 + val * 0.28;
    camLabImg.style.filter = `brightness(${brightness})`;
    evValue.textContent = `${val > 0 ? '+' : ''}${val.toFixed(1)} EV`;
  });
}

// 7. INTERACTIVE #3A: BEFORE & AFTER SLIDER (page2-lightroom.html)
const compareRange = document.getElementById('compareRange');
const afterImg = document.getElementById('afterImg');
const sliderLine = document.getElementById('sliderLine');
const sliderHandle = document.getElementById('sliderHandle');
if (compareRange && afterImg && sliderLine) {
  compareRange.addEventListener('input', e => {
    const val = e.target.value;
    afterImg.style.clipPath = `inset(0 0 0 ${val}%)`;
    sliderLine.style.left = `${val}%`;
    if (sliderHandle) sliderHandle.style.left = `${val}%`;
  });
}

// 8. INTERACTIVE #3B: LIVE LIGHTROOM MINI-SIMULATOR (page2-lightroom.html)
const lrExp = document.getElementById('lrExp');
const lrCon = document.getElementById('lrCon');
const lrSat = document.getElementById('lrSat');
const lrWarm = document.getElementById('lrWarm');
const lrPreviewImg = document.getElementById('lrPreviewImg');
const lrResetBtn = document.getElementById('lrResetBtn');

function updateLightroomPreview() {
  if (!lrPreviewImg) return;
  const exp = lrExp.value;
  const con = lrCon.value;
  const sat = lrSat.value;
  const warm = lrWarm.value;
  document.getElementById('valExp').textContent = `${exp}%`;
  document.getElementById('valCon').textContent = `${con}%`;
  document.getElementById('valSat').textContent = `${sat}%`;
  document.getElementById('valWarm').textContent = `${warm}%`;
  lrPreviewImg.style.filter = `brightness(${exp}%) contrast(${con}%) saturate(${sat}%) sepia(${warm}%)`;
}

[lrExp, lrCon, lrSat, lrWarm].forEach(el => {
  if (el) el.addEventListener('input', updateLightroomPreview);
});

if (lrResetBtn) {
  lrResetBtn.addEventListener('click', () => {
    lrExp.value = 100; lrCon.value = 100; lrSat.value = 100; lrWarm.value = 0;
    updateLightroomPreview();
  });
}

// 9. INTERACTIVE #4A: CAPCUT EXPORT RECOMMENDER (page3-capcut.html)
const exportPresets = {
  tiktok: { res: "1080p HD", fps: "60 FPS", ratio: "9:16 Vertical", tip: "TikTok compresses 4K heavily—1080p at 60fps stays sharpest." },
  reels: { res: "1080p HD", fps: "30 / 60 FPS", ratio: "9:16 Vertical", tip: "Enable 'Upload at Highest Quality' in Instagram settings." },
  youtube: { res: "4K UHD", fps: "60 FPS", ratio: "16:9 Landscape", tip: "4K triggers YouTube's higher-bitrate VP9 codec for crisp detail." }
};

document.querySelectorAll('.export-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.export-btn').forEach(b => b.classList.remove('active-toggle'));
    btn.classList.add('active-toggle');
    const p = exportPresets[btn.dataset.platform];
    if (!p) return;
    document.getElementById('expRes').textContent = p.res;
    document.getElementById('expFps').textContent = p.fps;
    document.getElementById('expRatio').textContent = p.ratio;
    document.getElementById('expTip').textContent = p.tip;
  });
});

// 10. INTERACTIVE #4B: 5-QUESTION POP QUIZ (page3-capcut.html)
const quizForm = document.getElementById('quizForm');
const quizResult = document.getElementById('quizResult');
if (quizForm && quizResult) {
  quizForm.addEventListener('submit', e => {
    e.preventDefault();
    const answers = { q1: 'a', q2: 'b', q3: 'c', q4: 'a', q5: 'b' };
    let score = 0;
    for (let key in answers) {
      const chosen = quizForm.querySelector(`input[name="${key}"]:checked`);
      if (chosen && chosen.value === answers[key]) score++;
    }
    const percent = (score / 5) * 100;
    quizResult.style.display = 'block';
    quizResult.textContent = `Final Score: ${score} / 5 (${percent}%) — ${
      score >= 4 ? "Outstanding! You've mastered the PocketStudio workflow!" : "Good effort! Review the modules above and try again."
    }`;
  });
}

// 11. INFOGRAPHIC TAB SWITCHER (page1-capture.html - Nordia)
const infoTabs = document.querySelectorAll('.info-tab');
const nordiaInfoImg = document.getElementById('nordiaInfoImg');
const infoFileLabel = document.getElementById('infoFileLabel');

if (infoTabs.length && nordiaInfoImg) {
  infoTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      infoTabs.forEach(t => t.classList.remove('active-toggle'));
      tab.classList.add('active-toggle');
      nordiaInfoImg.src = tab.dataset.src;
      if (infoFileLabel) infoFileLabel.textContent = tab.dataset.label;
    });
  });
}