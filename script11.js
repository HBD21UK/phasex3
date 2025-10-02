// Song list
const songs = [
  { name: "Song 1", src: "song1.mp3" },
  { name: "Song 2", src: "song2.mp3" },
  { name: "Song 3", src: "song3.mp3" },
];

let currentSongIndex = 0;
let isPlaying = false;

// DOM elements
const trackName = document.getElementById("track-name");
const playPauseBtn = document.getElementById("play-pause-btn");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

// Audio element
const audio = new Audio();

// Update track info
function updateTrackInfo() {
  trackName.textContent = `Track: ${songs[currentSongIndex].name}`;
  audio.src = songs[currentSongIndex].src;
}

// Play or pause the song
function togglePlayPause() {
  if (isPlaying) {
    audio.pause();
    playPauseBtn.textContent = "▶️";
  } else {
    audio.play();
    playPauseBtn.textContent = "⏸️";
  }
  isPlaying = !isPlaying;
}

// Play the previous song
function playPrevious() {
  currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
  updateTrackInfo();
  audio.play();
  isPlaying = true;
  playPauseBtn.textContent = "⏸️";
}

// Play the next song
function playNext() {
  currentSongIndex = (currentSongIndex + 1) % songs.length;
  updateTrackInfo();
  audio.play();
  isPlaying = true;
  playPauseBtn.textContent = "⏸️";
}

// Event listeners
playPauseBtn.addEventListener("click", togglePlayPause);
prevBtn.addEventListener("click", playPrevious);
nextBtn.addEventListener("click", playNext);

// Initialize player
updateTrackInfo();
