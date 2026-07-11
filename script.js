/* ==========================================
   APOLOGY WEBSITE — script.js
   ========================================== */

// ---------- Helpers ----------
const $ = (id) => document.getElementById(id);
const rand = (min, max) => Math.random() * (max - min) + min;

// ---------- Populate from settings ----------
document.addEventListener("DOMContentLoaded", () => {
  $("heroTitle").textContent = settings.heroTitle;
  $("heroSubtitle").textContent = settings.heroSubtitle;
  $("openLetterBtn").textContent = settings.heroButton;
  $("askTitle").textContent = settings.askTitle;
  $("yesBtn").textContent = settings.yesButton;
  $("noBtn").textContent = settings.noButton;
  $("photo").src = settings.photo;
  $("letterTitle").textContent = settings.letterTitle;
  $("hugTitle").textContent = settings.hugTitle;
  $("hugText").textContent = settings.hugText;
  $("hugBtn").textContent = settings.hugButton;
  $("finalText").textContent = settings.finalText;

  // Music
  $("musicTitle").textContent = settings.music.title;
  $("musicArtist").textContent = settings.music.artist;
  $("musicCover").src = settings.music.cover;
  $("audio").src = settings.music.file;

  // Letter paragraphs
  const body = $("letterBody");
  body.innerHTML = "";
  settings.letter.forEach((p) => {
    const el = document.createElement("p");
    el.textContent = p;
    body.appendChild(el);
  });

  startLoading();
  spawnParticles();
  spawnFloatingHearts();
  initCursorEffects();
  bindUI();
});

// ---------- Loading Screen ----------
function startLoading() {
  const bar = $("progressBar");
  let p = 0;
  const t = setInterval(() => {
    p += Math.random() * 8 + 3;
    if (p >= 100) { p = 100; clearInterval(t); setTimeout(() => switchScreen("loadingScreen","screen1"), 500); }
    bar.style.width = p + "%";
  }, 120);
}

// ---------- Screen transitions ----------
function switchScreen(fromId, toId) {
  const from = $(fromId), to = $(toId);
  if (from) {
    from.classList.add("leaving");
    setTimeout(() => { from.classList.remove("active","leaving"); }, 900);
  }
  setTimeout(() => {
    to.classList.add("active");
  }, from ? 600 : 0);
}

// ---------- UI bindings ----------
function bindUI() {
  $("openLetterBtn").addEventListener("click", () => {
    burstHearts(20);
    // Autoplay music on first user gesture
    const audio = $("audio");
    audio.volume = 0.7;
    audio.play().then(() => {
      $("playBtn").textContent = "⏸";
    }).catch(() => {});
    switchScreen("screen1","screen2");
  });

  $("yesBtn").addEventListener("click", () => {
    romanticBurst();
    setTimeout(() => switchScreen("screen2","screen3"), 800);
    setTimeout(revealLetter, 2000);
    setTimeout(() => switchScreen("screen3","screen4"), 2000 + settings.endingDelay);
  });

  // NO button: playful shake instead of dodging
  initNoButton();

  // Music
  $("musicIcon").addEventListener("click", openMusic);
  $("closeMusic").addEventListener("click", closeMusic);
  $("musicOverlay").addEventListener("click", (e) => {
    if (e.target.id === "musicOverlay") closeMusic();
  });
  initMusicPlayer();

  // Hug button
  $("hugBtn").addEventListener("click", () => {
    burstHearts(50);
    setTimeout(() => switchScreen("screen4","screen5"), 700);
    setTimeout(() => burstHearts(80), 1000);
  });
}

// ---------- No button playful reaction ----------
function initNoButton() {
  const btn = $("noBtn");
  const teases = ["yakin? 🥺", "coba lagi 😚", "ndaa bisa wlee 🤭", "u kasyunk 👦🏿🌷", "mandi dulu... ❤️"];
  let i = 0;
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    btn.style.transition = "transform .4s cubic-bezier(.36,.07,.19,.97)";
    btn.style.transform = "translateX(-8px)";
    setTimeout(() => { btn.style.transform = "translateX(8px)"; }, 80);
    setTimeout(() => { btn.style.transform = "translateX(-6px)"; }, 160);
    setTimeout(() => { btn.style.transform = "translateX(0)"; }, 240);
    btn.textContent = teases[i % teases.length];
    i++;
    // Grow the Yes button subtly to nudge choice
    const yes = $("yesBtn");
    yes.style.transition = "transform .3s ease";
    yes.style.transform = `scale(${1 + Math.min(i,4)*0.05})`;
  });
}


// ---------- Letter reveal ----------
function revealLetter() {
  const ps = document.querySelectorAll("#letterBody p");
  ps.forEach((p,i) => setTimeout(() => p.classList.add("reveal"), i*900));
}

// ---------- Particles & floating hearts ----------
function spawnParticles() {
  const layer = $("particles");
  for (let i=0;i<25;i++){
    const s = document.createElement("div");
    s.className = "particle";
    s.style.left = rand(0,100) + "vw";
    s.style.bottom = "-20px";
    s.style.animationDuration = rand(12,25) + "s";
    s.style.animationDelay = rand(0,10) + "s";
    s.style.width = s.style.height = rand(3,8) + "px";
    layer.appendChild(s);
  }
}
function spawnFloatingHearts() {
  const layer = $("floatingHearts");
  const icons = ["❤","💗","💖","🌸","✨"];
  for (let i=0;i<15;i++){
    const h = document.createElement("div");
    h.className = "p-heart";
    h.textContent = icons[Math.floor(Math.random()*icons.length)];
    h.style.left = rand(0,100) + "vw";
    h.style.bottom = "-30px";
    h.style.fontSize = rand(14,28) + "px";
    h.style.animationDuration = rand(15,30) + "s";
    h.style.animationDelay = rand(0,15) + "s";
    layer.appendChild(h);
  }
}

function burstHearts(n=30){
  const layer = $("floatingHearts");
  const icons = ["❤","💗","💖","🌸","✨"];
  for (let i=0;i<n;i++){
    const h = document.createElement("div");
    h.className = "p-heart";
    h.textContent = icons[Math.floor(Math.random()*icons.length)];
    h.style.left = rand(0,100) + "vw";
    h.style.bottom = "-30px";
    h.style.fontSize = rand(16,34) + "px";
    h.style.animationDuration = rand(6,12) + "s";
    layer.appendChild(h);
    setTimeout(()=>h.remove(), 13000);
  }
}
function romanticBurst(){
  burstHearts(60);
  document.body.style.transition = "filter 1s ease";
  document.body.style.filter = "brightness(1.08) saturate(1.15)";
  setTimeout(()=>document.body.style.filter="", 2000);
}

// ---------- Cursor effects ----------
function initCursorEffects(){
  const layer = $("cursorLayer");
  let last = 0;
  document.addEventListener("mousemove", (e)=>{
    const now = performance.now();
    if (now - last < 40) return;
    last = now;
    const s = document.createElement("div");
    s.className = "sparkle";
    s.textContent = "✦";
    s.style.left = e.clientX + "px";
    s.style.top = e.clientY + "px";
    layer.appendChild(s);
    setTimeout(()=>s.remove(), 800);
  });
  document.addEventListener("click", (e)=>{
    const h = document.createElement("div");
    h.className = "click-heart";
    h.textContent = "❤";
    h.style.left = e.clientX + "px";
    h.style.top = e.clientY + "px";
    layer.appendChild(h);
    setTimeout(()=>h.remove(), 1000);
  });
}

// ---------- Music Player ----------
function openMusic(){
  const ov = $("musicOverlay");
  ov.classList.remove("closing");
  ov.classList.add("active");
}
function closeMusic(){
  const ov = $("musicOverlay");
  ov.classList.add("closing");
  setTimeout(()=>{ ov.classList.remove("active","closing"); }, 300);
}
function initMusicPlayer(){
  const audio = $("audio");
  const play = $("playBtn");
  const prog = $("progFill");
  const track = $("progTrack");
  const cur = $("curTime");
  const dur = $("durTime");
  const vol = $("volume");

  audio.volume = 0.8;

  const fmt = (s)=>{
    if (isNaN(s)) return "0:00";
    const m = Math.floor(s/60), ss = Math.floor(s%60).toString().padStart(2,"0");
    return `${m}:${ss}`;
  };

  play.addEventListener("click", ()=>{
    if (audio.paused){ audio.play().catch(()=>{}); play.textContent="⏸"; }
    else { audio.pause(); play.textContent="▶"; }
  });
  $("prevBtn").addEventListener("click", ()=>{ audio.currentTime = 0; });
  $("nextBtn").addEventListener("click", ()=>{ audio.currentTime = audio.duration || 0; });

  audio.addEventListener("loadedmetadata", ()=>{ dur.textContent = fmt(audio.duration); });
  audio.addEventListener("timeupdate", ()=>{
    const p = (audio.currentTime / (audio.duration||1)) * 100;
    prog.style.width = p + "%";
    cur.textContent = fmt(audio.currentTime);
  });
  audio.addEventListener("ended", ()=>{ play.textContent = "▶"; });

  track.addEventListener("click", (e)=>{
    const r = track.getBoundingClientRect();
    const pct = (e.clientX - r.left) / r.width;
    audio.currentTime = pct * (audio.duration||0);
  });

  vol.addEventListener("input", (e)=>{ audio.volume = parseFloat(e.target.value); });
}