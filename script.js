/* ============================================================
   ✏️ EDIT DI SINI: nama, pesan, dan doa
   ============================================================ */
const CONFIG = {
  nama: "Mas Damas",

  // Teks yang diketik otomatis di halaman utama
  pesanKetik: [
    "Hari ini adalah hari spesialmu! 🎉",
    "Semoga panjang umur dan sehat selalu 🙏",
    "Rezeki lancar, karier makin cemerlang 🚀",
    "Terima kasih sudah jadi orang baik 💛",
  ],

  // Kartu doa (klik untuk membalik)
  doa: [
    { emoji: "💪", judul: "Sehat Selalu", isi: "Semoga selalu diberi kesehatan, kekuatan, dan energi untuk menjalani hari-hari." },
    { emoji: "💰", judul: "Rezeki Lancar", isi: "Semoga rezeki mengalir deras, berkah, dan selalu cukup untuk keluarga tercinta." },
    { emoji: "🚀", judul: "Karier Naik", isi: "Semoga semua kerja kerasmu dibalas dengan pencapaian yang luar biasa." },
    { emoji: "❤️", judul: "Bahagia Bersama", isi: "Semoga keluarga dan orang-orang tersayang selalu hangat, rukun, dan penuh tawa." },
    { emoji: "🌟", judul: "Cita-cita Tercapai", isi: "Semoga semua mimpi dan harapanmu satu per satu jadi kenyataan." },
    { emoji: "😄", judul: "Tetap Happy", isi: "Semoga hidupmu selalu penuh senyum, kopi enak, dan kabar baik. Panjang umur!" },
  ],

  // Tulisan setelah lilin ditiup
  pesanTiup: "Semoga semua harapanmu terkabul! 🌠",
};

/* ============================================================
   Utilitas
   ============================================================ */
const $ = (s) => document.querySelector(s);
const rand = (a, b) => Math.random() * (b - a) + a;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const COLORS = ["#ff4fa3", "#ffd23f", "#3fe0ff", "#55f0a0", "#ff7a45", "#b388ff", "#ffffff"];

document.title = `Selamat Ulang Tahun ${CONFIG.nama} 🎉`;
$("#nama").textContent = CONFIG.nama;
$("#nama2").textContent = CONFIG.nama;

/* ============================================================
   Canvas: confetti + kembang api
   ============================================================ */
const cv = $("#fx");
const ctx = cv.getContext("2d");
let W, H;
let parts = [];

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight;
  cv.width = W * dpr; cv.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
addEventListener("resize", resize);
resize();

function confetti(x, y, n = 120, angle = -Math.PI / 2, spread = Math.PI * 2, power = 12) {
  for (let i = 0; i < n; i++) {
    const a = angle + rand(-spread / 2, spread / 2);
    const v = rand(power * 0.3, power);
    parts.push({
      t: "c", x, y,
      vx: Math.cos(a) * v, vy: Math.sin(a) * v,
      w: rand(6, 11), h: rand(4, 7),
      rot: rand(0, 6.28), vr: rand(-0.3, 0.3),
      color: pick(COLORS), life: 1, decay: rand(0.004, 0.009),
    });
  }
}

function firework(x, y) {
  const color = pick(COLORS);
  const n = 70;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const v = rand(2, 7);
    parts.push({
      t: "f", x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v,
      r: rand(1.5, 3), color, life: 1, decay: rand(0.012, 0.022),
    });
  }
}

function cannons() {
  confetti(0, H, 90, -Math.PI / 3, 0.8, 22);
  confetti(W, H, 90, (-2 * Math.PI) / 3, 0.8, 22);
}

function rain(ms = 4000) {
  const end = performance.now() + ms;
  (function drop() {
    confetti(rand(0, W), -10, 6, Math.PI / 2, 0.6, 4);
    if (performance.now() < end) setTimeout(drop, 60);
  })();
}

function fireworksShow(count = 10) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => firework(rand(W * 0.1, W * 0.9), rand(H * 0.1, H * 0.5)), i * 350);
  }
}

function loop() {
  ctx.clearRect(0, 0, W, H);
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i];
    p.x += p.vx; p.y += p.vy;
    if (p.t === "c") {
      p.vx *= 0.985; p.vy = p.vy * 0.985 + 0.22; p.rot += p.vr;
      p.life -= p.decay;
      ctx.save();
      ctx.globalAlpha = Math.max(p.life, 0);
      ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    } else {
      p.vx *= 0.97; p.vy = p.vy * 0.97 + 0.06;
      p.life -= p.decay;
      ctx.globalAlpha = Math.max(p.life, 0);
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.28); ctx.fill();
      ctx.shadowBlur = 0; ctx.globalAlpha = 1;
    }
    if (p.life <= 0 || p.y > H + 40) parts.splice(i, 1);
  }
  requestAnimationFrame(loop);
}
loop();

/* ============================================================
   Balon melayang (klik untuk pecahkan)
   ============================================================ */
let balloonTimer = null;
function spawnBalloon() {
  const b = document.createElement("div");
  const size = rand(46, 80);
  const color = pick(COLORS.slice(0, 6));
  b.className = "balloon";
  b.style.cssText = `left:${rand(2, 94)}vw;width:${size}px;height:${size * 1.25}px;` +
    `background:radial-gradient(circle at 30% 30%, #fff8, ${color} 45%, ${color}cc);` +
    `animation-duration:${rand(9, 16)}s;`;
  b.addEventListener("click", () => {
    const r = b.getBoundingClientRect();
    confetti(r.left + r.width / 2, r.top + r.height / 2, 30, 0, Math.PI * 2, 6);
    b.remove();
  });
  b.addEventListener("animationend", () => b.remove());
  $("#balloons").appendChild(b);
}
function startBalloons() {
  for (let i = 0; i < 8; i++) setTimeout(spawnBalloon, i * 300);
  balloonTimer = setInterval(spawnBalloon, 1400);
}

/* ============================================================
   Musik (Happy Birthday via WebAudio, tanpa file mp3)
   ============================================================ */
const NOTE = { G4: 392, A4: 440, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99 };
const SONG = [
  ["G4", .75], ["G4", .25], ["A4", 1], ["G4", 1], ["C5", 1], ["B4", 2],
  ["G4", .75], ["G4", .25], ["A4", 1], ["G4", 1], ["D5", 1], ["C5", 2],
  ["G4", .75], ["G4", .25], ["G5", 1], ["E5", 1], ["C5", 1], ["B4", 1], ["A4", 2],
  ["F5", .75], ["F5", .25], ["E5", 1], ["C5", 1], ["D5", 1], ["C5", 2],
];
let audio = null, musicOn = true, musicTimer = null, playing = false;

function playSong() {
  if (!musicOn || playing) return;
  audio = audio || new (window.AudioContext || window.webkitAudioContext)();
  if (audio.state === "suspended") audio.resume();
  playing = true;
  const beat = 0.5;
  let t = audio.currentTime + 0.1;
  const master = audio.createGain();
  master.gain.value = 0.18;
  master.connect(audio.destination);
  SONG.forEach(([n, d]) => {
    const o = audio.createOscillator();
    const g = audio.createGain();
    o.type = "triangle";
    o.frequency.value = NOTE[n];
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(1, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.001, t + d * beat);
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + d * beat + 0.05);
    t += d * beat;
  });
  const total = (t - audio.currentTime) * 1000;
  musicTimer = setTimeout(() => { playing = false; if (musicOn) setTimeout(playSong, 1500); }, total);
}
function stopSong() {
  clearTimeout(musicTimer);
  playing = false;
  if (audio) { audio.close(); audio = null; }
}

$("#music-btn").addEventListener("click", () => {
  musicOn = !musicOn;
  $("#music-btn").textContent = `🎵 Musik: ${musicOn ? "ON" : "OFF"}`;
  musicOn ? playSong() : stopSong();
});

/* ============================================================
   Buka kado
   ============================================================ */
$("#gift-btn").addEventListener("click", () => {
  $("#gift-btn").classList.add("open");
  const r = $("#gift-btn").getBoundingClientRect();
  confetti(r.left + r.width / 2, r.top + 40, 160, -Math.PI / 2, 1.6, 16);
  playSong();
  setTimeout(() => {
    $("#gift-screen").classList.add("hidden");
    $("#main").classList.remove("hidden");
    window.scrollTo(0, 0);
    cannons();
    rain(3500);
    fireworksShow(6);
    startBalloons();
    typeLoop();
  }, 900);
});

/* ============================================================
   Efek mengetik
   ============================================================ */
async function typeLoop() {
  const el = $("#typed");
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  let i = 0;
  while (true) {
    const text = CONFIG.pesanKetik[i % CONFIG.pesanKetik.length];
    for (let c = 1; c <= text.length; c++) { el.textContent = text.slice(0, c); await sleep(55); }
    await sleep(1800);
    for (let c = text.length; c >= 0; c--) { el.textContent = text.slice(0, c); await sleep(25); }
    await sleep(300);
    i++;
  }
}

/* ============================================================
   Tiup lilin (tombol atau mic)
   ============================================================ */
let blown = false;
function blowOut() {
  if (blown) return;
  blown = true;
  const candles = [...document.querySelectorAll(".candle")];
  candles.forEach((c, i) => setTimeout(() => c.classList.add("out"), i * 150));
  setTimeout(() => {
    $("#blow-msg").textContent = CONFIG.pesanTiup;
    cannons();
    rain(4500);
    fireworksShow(12);
    $("#blow-btn").textContent = "🔁 Nyalakan Lagi";
  }, 800);
}
function relight() {
  blown = false;
  document.querySelectorAll(".candle").forEach((c) => c.classList.remove("out"));
  $("#blow-msg").textContent = "";
  $("#blow-btn").textContent = "💨 Tiup Lilin";
}
$("#blow-btn").addEventListener("click", () => (blown ? relight() : blowOut()));

$("#mic-btn").addEventListener("click", async () => {
  if (blown) relight();
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const ac = new (window.AudioContext || window.webkitAudioContext)();
    const src = ac.createMediaStreamSource(stream);
    const an = ac.createAnalyser();
    an.fftSize = 512;
    src.connect(an);
    const data = new Uint8Array(an.fftSize);
    $("#blow-msg").textContent = "Tiup ke mic sekarang... 🌬️";
    let strong = 0;
    (function check() {
      an.getByteTimeDomainData(data);
      let sum = 0;
      for (const v of data) { const n = (v - 128) / 128; sum += n * n; }
      const rms = Math.sqrt(sum / data.length);
      strong = rms > 0.25 ? strong + 1 : Math.max(0, strong - 1);
      if (strong > 6) {
        stream.getTracks().forEach((t) => t.stop());
        ac.close();
        blowOut();
      } else if (!blown) requestAnimationFrame(check);
    })();
  } catch {
    $("#blow-msg").textContent = "Mic tidak bisa diakses. Pakai tombol Tiup Lilin ya 🙂";
  }
});

/* ============================================================
   Kartu doa
   ============================================================ */
const GRADS = [
  ["#ff4fa3", "#ff7a45"], ["#3fe0ff", "#4f7bff"], ["#55f0a0", "#1fb5a0"],
  ["#ffd23f", "#ff9f1c"], ["#b388ff", "#7c4dff"], ["#ff6b6b", "#ee0979"],
];
CONFIG.doa.forEach((d, i) => {
  const [c1, c2] = GRADS[i % GRADS.length];
  const el = document.createElement("div");
  el.className = "card";
  el.innerHTML = `
    <div class="card-in">
      <div class="face front" style="--c1:${c1};--c2:${c2}">
        <span class="emo">${d.emoji}</span><b>${d.judul}</b>
      </div>
      <div class="face back"><p></p></div>
    </div>`;
  el.querySelector(".back p").textContent = d.isi;
  el.addEventListener("click", () => {
    el.classList.toggle("flip");
    const r = el.getBoundingClientRect();
    if (el.classList.contains("flip")) confetti(r.left + r.width / 2, r.top + r.height / 2, 40, 0, Math.PI * 2, 7);
  });
  $("#cards").appendChild(el);
});

/* ============================================================
   Dinding ucapan (disimpan di localStorage browser)
   ============================================================ */
const KEY = "ultah-tomi-ucapan";
const NOTE_COLORS = ["#ffd23f", "#ff9ecb", "#8cf0ff", "#a8ffcf", "#d7b8ff"];
let wishes = [];
try { wishes = JSON.parse(localStorage.getItem(KEY)) || []; } catch { wishes = []; }

function renderWall() {
  const box = $("#wall-list");
  box.innerHTML = "";
  if (!wishes.length) {
    box.innerHTML = '<p style="grid-column:1/-1;opacity:.7">Belum ada ucapan. Jadi yang pertama! ✨</p>';
    return;
  }
  wishes.slice().reverse().forEach((w, i) => {
    const n = document.createElement("div");
    n.className = "note";
    n.style.setProperty("--n", NOTE_COLORS[i % NOTE_COLORS.length]);
    n.style.setProperty("--r", `${(i % 2 ? 1 : -1) * rand(0.5, 2.5)}deg`);
    const p = document.createElement("p"); p.textContent = w.text;
    const s = document.createElement("small"); s.textContent = `— ${w.name}`;
    n.append(p, s);
    box.appendChild(n);
  });
}
$("#wish-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("#w-name").value.trim();
  const text = $("#w-text").value.trim();
  if (!name || !text) return;
  wishes.push({ name, text });
  try { localStorage.setItem(KEY, JSON.stringify(wishes)); } catch {}
  e.target.reset();
  renderWall();
  confetti(W / 2, H / 2, 100, -Math.PI / 2, 2, 12);
});
renderWall();

/* ============================================================
   Tombol pesta lagi + klik di mana saja = confetti kecil
   ============================================================ */
$("#party-btn").addEventListener("click", () => {
  cannons(); rain(4000); fireworksShow(10);
  if (musicOn && !playing) playSong();
});
document.addEventListener("pointerdown", (e) => {
  if (e.target.closest("button, a, input, textarea, .card, .balloon")) return;
  confetti(e.clientX, e.clientY, 25, 0, Math.PI * 2, 6);
});
