/* =========================================================
   PERSONALISASI WEBSITE — UBAH BAGIAN INI SESUAI KEBUTUHAN
   Tanggal menggunakan format YYYY-MM-DDTHH:mm:ss.
   ========================================================= */
const birthdayConfig = {
  name: "Kia",
  birthday: "2026-12-28T00:00:00",
  heroSubtitle: "Semoga hari spesialmu dipenuhi hal-hal baik, tawa, dan kebahagiaan sederhana.",
  mainPhoto: "assets/images/main-photo.webp",
  music: "assets/audio/birthday-music.mp3",
  letter: `Happy Birthday, Kia! ♡

Semoga bertambahnya usia membawa banyak kebahagiaan, kesehatan, ketenangan, dan kesempatan baik untukmu.

Terima kasih sudah menjadi bagian dari beberapa cerita dan momen yang pernah hadir. Aku berharap semua hal yang sedang kamu perjuangkan bisa berjalan dengan baik, satu per satu.

Semoga kamu selalu dikelilingi orang-orang yang menyayangimu, punya banyak alasan untuk tersenyum, dan tidak pernah kehabisan semangat untuk mengejar hal-hal yang kamu impikan.

Nikmati hari spesialmu, ya. You deserve good things. Happy Birthday! ♡`,
  secretMessage: `A little wish for you, Kia:

May this new chapter bring you peace, genuine happiness, kind people, and beautiful surprises. Keep smiling and take care of yourself. ♡`,
  gallery: [
    { src: "assets/images/memory-1.webp", caption: "Those eyes hold a thousand little stories." },
    { src: "assets/images/memory-2.webp", caption: "A little smile that brightens the day." },
    { src: "assets/images/memory-3.webp", caption: "A lovely moment worth remembering." },
    { src: "assets/images/memory-4.webp", caption: "Simply you, and that's already lovely." },
    { src: "assets/images/memory-5.webp", caption: "Some moments deserve to be kept." },
    { src: "assets/images/memory-6.webp", caption: "Keep being your cheerful self." }
  ]
};

/* Helpers */
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
}

function initPersonalContent() {
  $("#heroName").textContent = birthdayConfig.name;
  $("#letterName").textContent = birthdayConfig.name;
  $("#heroSubtitle").textContent = birthdayConfig.heroSubtitle;
  $("#mainPhoto").src = birthdayConfig.mainPhoto;
  $("#birthdayMusic").src = birthdayConfig.music;

  const grid = $("#galleryGrid");
  grid.innerHTML = birthdayConfig.gallery.map((photo, index) => `
    <article class="polaroid reveal" style="--tilt:${index % 2 === 0 ? "-2deg" : "2deg"}"
      data-index="${index}" tabindex="0" role="button" aria-label="Lihat foto: ${escapeHTML(photo.caption)}">
      <img src="${escapeHTML(photo.src)}" alt="Kenangan ${index + 1}" loading="lazy"
        onerror="this.src='assets/images/photo-placeholder.svg'">
      <p>${escapeHTML(photo.caption)}</p>
    </article>
  `).join("");
}

/* Opening, musik baru dimulai setelah interaksi pengguna */
const opening = $("#opening");
const audio = $("#birthdayMusic");
const musicToggle = $("#musicToggle");
const musicLabel = $("#musicLabel");
let musicIsPlaying = false;

async function playMusic() {
  if (!audio.getAttribute("src") || audio.error) {
    setMusicStatus("Tambahkan file MP3", false);
    return false;
  }
  try {
    await audio.play();
    musicIsPlaying = true;
    setMusicStatus("Now playing", true);
    return true;
  } catch (error) {
    musicIsPlaying = false;
    setMusicStatus(error.name === "NotAllowedError" ? "Tekan play untuk musik" : "File MP3 tidak ditemukan", false);
    console.info("Audio belum dapat diputar:", error);
    return false;
  }
}
function setMusicStatus(status, playing) {
  musicIsPlaying = playing;
  musicToggle.classList.toggle("playing", playing);
  musicLabel.textContent = playing ? "Music on" : status;
  const player = $("#floatingPlayer");
  if (player) player.classList.toggle("playing", playing);
  const playerStatus = $("#playerStatus");
  if (playerStatus) playerStatus.textContent = status;
  const playButton = $("#floatingMusicToggle");
  if (playButton) { playButton.textContent = playing ? "Ⅱ" : "▶"; playButton.setAttribute("aria-label", playing ? "Jeda musik" : "Putar musik"); }
}
function pauseMusic() {
  audio.pause();
  setMusicStatus("Music paused", false);
}
$("#openSurprise").addEventListener("click", async () => {
  opening.classList.add("opening");
  burstConfetti(65);
  createFloatingHearts(18);
  await playMusic();
  window.setTimeout(() => {
    opening.classList.add("dismissed");
    document.body.classList.add("experience-started");
    $("#home").scrollIntoView({ behavior: "smooth" });
  }, 650);
});
musicToggle.addEventListener("click", () => musicIsPlaying ? pauseMusic() : playMusic());
$("#floatingMusicToggle").addEventListener("click", () => musicIsPlaying ? pauseMusic() : playMusic());
$("#musicVolume").addEventListener("input", event => { audio.volume = Number(event.target.value); });
audio.volume = 0.35;
audio.addEventListener("playing", () => setMusicStatus("Now playing", true));
audio.addEventListener("pause", () => { if (musicIsPlaying) setMusicStatus("Music paused", false); });
audio.addEventListener("error", () => setMusicStatus("Tambahkan MP3 ke assets/audio", false));

/* Floating decorations */
function createFloatingHearts(amount = 8) {
  const container = $("#decorations");
  const symbols = ["♡", "♥", "✧", "✿", "⋆"];
  for (let i = 0; i < amount; i++) {
    const item = document.createElement("span");
    item.className = "floaty";
    item.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    item.style.left = `${Math.random() * 100}%`;
    item.style.fontSize = `${12 + Math.random() * 19}px`;
    item.style.animationDuration = `${5 + Math.random() * 5}s`;
    item.style.animationDelay = `${Math.random() * 1.5}s`;
    container.appendChild(item);
    item.addEventListener("animationend", () => item.remove());
  }
}
window.setInterval(() => {
  if (!document.hidden && document.body.classList.contains("experience-started")) createFloatingHearts(2);
}, 2600);

function burstConfetti(amount = 45) {
  const colors = ["#f3a9c8", "#d5b9f2", "#ffd6a8", "#a9dff0", "#f7c9dc"];
  for (let i = 0; i < amount; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.cssText = `
      position:fixed;z-index:60;top:-15px;left:${Math.random() * 100}vw;
      width:${5 + Math.random() * 6}px;height:${8 + Math.random() * 8}px;
      border-radius:${Math.random() > .5 ? "50%" : "2px"};
      background:${colors[Math.floor(Math.random() * colors.length)]};
      pointer-events:none;animation:confettiFall ${2 + Math.random() * 2.5}s linear forwards;
    `;
    document.body.appendChild(piece);
    piece.addEventListener("animationend", () => piece.remove());
  }
}
const confettiStyle = document.createElement("style");
confettiStyle.textContent = "@keyframes confettiFall{to{transform:translateY(110vh) rotate(760deg);opacity:0}}";
document.head.appendChild(confettiStyle);

/* Countdown: jika tahun yang diisi sudah lewat, tampilkan status selesai. */
function updateCountdown() {
  const target = new Date(birthdayConfig.birthday).getTime();
  const now = Date.now();
  if (Number.isNaN(target)) {
    $("#countdownMessage").textContent = "Atur tanggal ulang tahun di script.js ♡";
    return;
  }
  if (target <= now) {
    $("#countdownGrid").hidden = true;
    const sameDay = new Date(target).toDateString() === new Date(now).toDateString();
    $("#countdownMessage").textContent = sameDay
      ? "It's your special day! Happy Birthday! ♡"
      : "Your special day has been celebrated. Keep the happiness close! ♡";
    return;
  }
  $("#countdownGrid").hidden = false;
  const secondsLeft = Math.floor((target - now) / 1000);
  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft % 86400) / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;
  $("#days").textContent = String(days).padStart(2, "0");
  $("#hours").textContent = String(hours).padStart(2, "0");
  $("#minutes").textContent = String(minutes).padStart(2, "0");
  $("#seconds").textContent = String(seconds).padStart(2, "0");
  $("#countdownMessage").textContent = "A little more time until your special day ♡";
}
updateCountdown();
window.setInterval(updateCountdown, 1000);

/* Scroll reveal */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
function observeRevealElements() {
  $$(".reveal").forEach(element => revealObserver.observe(element));
}
observeRevealElements();

/* Gallery lightbox */
let activePhotoIndex = 0;
const lightbox = $("#lightbox");
function showPhoto(index) {
  const photos = birthdayConfig.gallery;
  activePhotoIndex = (index + photos.length) % photos.length;
  const photo = photos[activePhotoIndex];
  $("#lightboxImage").src = photo.src;
  $("#lightboxImage").alt = `Kenangan ${activePhotoIndex + 1}`;
  $("#lightboxCaption").textContent = photo.caption;
  lightbox.hidden = false;
  $("#lightboxClose").focus();
}
function closeLightbox() {
  lightbox.hidden = true;
}
$("#galleryGrid").addEventListener("click", event => {
  const card = event.target.closest(".polaroid");
  if (card) showPhoto(Number(card.dataset.index));
});
$("#galleryGrid").addEventListener("keydown", event => {
  const card = event.target.closest(".polaroid");
  if (card && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    showPhoto(Number(card.dataset.index));
  }
});
$("#lightboxClose").addEventListener("click", closeLightbox);
$("#lightboxPrev").addEventListener("click", () => showPhoto(activePhotoIndex - 1));
$("#lightboxNext").addEventListener("click", () => showPhoto(activePhotoIndex + 1));
lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", event => {
  if (lightbox.hidden) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") showPhoto(activePhotoIndex - 1);
  if (event.key === "ArrowRight") showPhoto(activePhotoIndex + 1);
});

/* Typewriter effect for the letter and secret note */
let typingTimer = null;
function typeText(element, text, speed = 22) {
  if (typingTimer) clearInterval(typingTimer);
  element.textContent = "";
  element.classList.add("type-caret");
  let index = 0;
  typingTimer = window.setInterval(() => {
    element.textContent += text.charAt(index++);
    if (index >= text.length) {
      clearInterval(typingTimer); typingTimer = null;
      element.classList.remove("type-caret");
    }
  }, speed);
}

/* Digital letter */
$("#openLetter").addEventListener("click", () => {
  $(".letter-stage").classList.add("is-open");
  $("#letterPaper").classList.add("open");
  typeText($("#letterText"), birthdayConfig.letter, 17);
  burstConfetti(18);
});
$("#closeLetter").addEventListener("click", () => {
  $("#letterPaper").classList.remove("open");
  $(".letter-stage").classList.remove("is-open");
});

/* Birthday candle */
let candleIsOut = false;
$("#blowCandle").addEventListener("click", () => {
  if (candleIsOut) return;
  candleIsOut = true;
  $("#flame").classList.add("off");
  $("#smoke").classList.remove("show");
  void $("#smoke").offsetWidth;
  $("#smoke").classList.add("show");
  $("#wishMessage").textContent = "May all your wishes come true! ♡";
  $("#blowCandle").hidden = true;
  $("#lightCandle").hidden = false;
  burstConfetti(75);
  createFloatingHearts(20);
});
$("#lightCandle").addEventListener("click", () => {
  candleIsOut = false;
  $("#flame").classList.remove("off");
  $("#smoke").classList.remove("show");
  $("#wishMessage").textContent = "Make a wish and blow the candle! ♡";
  $("#blowCandle").hidden = false;
  $("#lightCandle").hidden = true;
});

/* Secret message */
$("#unlockSecret").addEventListener("click", () => {
  const message = $("#secretMessage");
  $(".secret-card").classList.add("unlocked");
  message.hidden = false;
  typeText(message, birthdayConfig.secretMessage, 24);
  $("#giftBoxButton").classList.add("opened");
  $("#unlockSecret").textContent = "A secret just for you ♡";
  $("#unlockSecret").disabled = true;
  burstConfetti(35);
});

/* Gift box can be opened directly or with the secret-message button */
$("#giftBoxButton").addEventListener("click", () => {
  $("#giftBoxButton").classList.add("opened");
  burstConfetti(28);
  window.setTimeout(() => $("#unlockSecret").click(), 450);
});
$("#celebrateAgain").addEventListener("click", () => {
  $("#final").classList.add("celebrating");
  burstConfetti(115); createFloatingHearts(24);
  window.setTimeout(() => $("#final").classList.remove("celebrating"), 2200);
});

/* Replay */
$("#replay").addEventListener("click", () => {
  pauseMusic();
  audio.currentTime = 0;
  opening.classList.remove("dismissed", "opening");
  $("#letterPaper").classList.remove("open");
  $(".letter-stage").classList.remove("is-open");
  $(".secret-card").classList.remove("unlocked");
  $("#secretMessage").hidden = true;
  $("#giftBoxButton").classList.remove("opened");
  if (typingTimer) { clearInterval(typingTimer); typingTimer = null; }
  $("#unlockSecret").disabled = false;
  $("#unlockSecret").textContent = "Unlock Your Secret Message ♡";
  candleIsOut = false;
  $("#flame").classList.remove("off");
  $("#smoke").classList.remove("show");
  $("#wishMessage").textContent = "Make a wish and blow the candle! ♡";
  $("#blowCandle").hidden = false;
  $("#lightCandle").hidden = true;
  $("#home").scrollIntoView({ behavior: "smooth" });
});

/* Init */
initPersonalContent();
observeRevealElements();
window.addEventListener("load", () => window.setTimeout(() => $("#loadingScreen").classList.add("done"), 350));
window.setTimeout(() => $("#loadingScreen").classList.add("done"), 2500);
setMusicStatus("Tambahkan MP3 ke assets/audio", false);
