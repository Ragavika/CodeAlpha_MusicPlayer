// app.js
const audio = document.getElementById('audio');
const cover = document.getElementById('cover');
const titleEl = document.getElementById('title');
const artistEl = document.getElementById('artist');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const seek = document.getElementById('seek');
const currentEl = document.getElementById('current');
const durationEl = document.getElementById('duration');
const volumeEl = document.getElementById('volume');
const playlistEl = document.getElementById('playlist');

// Define your playlist
const tracks = [
  {
    title: 'Sunset Drive',
    artist: 'Nova',
    src: 'assets/audio/sunset-drive.mp3',
    cover: 'assets/covers/sunset.jpg'
  },
  {
    title: 'Ocean Breeze',
    artist: 'Amara',
    src: 'assets/audio/ocean-breeze.mp3',
    cover: 'assets/covers/ocean.jpg'
  },
  {
    title: 'City Lights',
    artist: 'Kairo',
    src: 'assets/audio/city-lights.mp3',
    cover: 'assets/covers/city.jpg'
  }
];

let index = 0;
let isPlaying = false;
let autoplay = true; // Bonus feature toggle

function formatTime(sec) {
  if (!Number.isFinite(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function loadTrack(i) {
  const t = tracks[i];
  index = i;
  audio.src = t.src;
  cover.src = t.cover;
  titleEl.textContent = t.title;
  artistEl.textContent = t.artist;
  highlightActive();
}

function play() {
  audio.play().then(() => {
    isPlaying = true;
    playBtn.textContent = '⏸️';
  }).catch(console.error);
}

function pause() {
  audio.pause();
  isPlaying = false;
  playBtn.textContent = '▶️';
}

function togglePlay() {
  isPlaying ? pause() : play();
}

function next() {
  const nextIndex = (index + 1) % tracks.length;
  loadTrack(nextIndex);
  play();
}

function prev() {
  const prevIndex = (index - 1 + tracks.length) % tracks.length;
  loadTrack(prevIndex);
  play();
}

function updateProgress() {
  const { currentTime, duration } = audio;
  seek.value = duration ? Math.floor((currentTime / duration) * 100) : 0;
  currentEl.textContent = formatTime(currentTime);
  durationEl.textContent = formatTime(duration);
}

function seekTo(percent) {
  if (!audio.duration) return;
  audio.currentTime = (percent / 100) * audio.duration;
}

function setVolume(v) {
  audio.volume = v; // 0.0 - 1.0
}

function buildPlaylist() {
  playlistEl.innerHTML = '';
  tracks.forEach((t, i) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span>${t.title} — ${t.artist}</span>
      <span>▶︎</span>
    `;
    li.addEventListener('click', () => {
      loadTrack(i);
      play();
    });
    playlistEl.appendChild(li);
  });
  highlightActive();
}

function highlightActive() {
  [...playlistEl.children].forEach((li, i) => {
    li.classList.toggle('active', i === index);
  });
}

// Event wiring
playBtn.addEventListener('click', togglePlay);
prevBtn.addEventListener('click', prev);
nextBtn.addEventListener('click', next);
seek.addEventListener('input', (e) => seekTo(Number(e.target.value)));
volumeEl.addEventListener('input', (e) => setVolume(Number(e.target.value)));

audio.addEventListener('timeupdate', updateProgress);
audio.addEventListener('loadedmetadata', updateProgress);
audio.addEventListener('ended', () => {
  if (autoplay) next();
  else pause();
});

// Init
setVolume(volumeEl.value);
buildPlaylist();
loadTrack(index);