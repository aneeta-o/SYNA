const audioContext = new (window.AudioContext || window.webkitAudioContext)();

let activeOscillators = {};

const pianoKeys = document.querySelectorAll(".piano-keys .key"),
   volumeSlider = document.querySelector(".volume-slider input"),
   keysCheckbox = document.querySelector(".keys-checkbox input");

let allKeys = [];
let currentVolume = 0.5; // default volume

const keyFrequencies = {
  'a': 261.63, // C4
  'w': 277.18, // C#4
  's': 293.66, // D4
  'e': 311.13, // D#4
  'd': 329.63, // E4
  'f': 349.23, // F4
  't': 369.99, // F#4
  'g': 392.00, // G4
  'y': 415.30, // G#4
  'h': 440.00, // A4
  'u': 466.16, // A#4
  'j': 493.88,  // B4
  'k': 523.25, // C3
  'o': 554.37,
  'l': 587.33,
  'p': 622.25,
  ';': 659.26
};
allKeys = Object.keys(keyFrequencies);


const startNote = (key) => {
  if (!keyFrequencies[key] || activeOscillators[key]) return; // already playing

  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.type = "sine";
  oscillator.frequency.value = keyFrequencies[key];
  gainNode.gain.value = currentVolume;

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  oscillator.start();

  activeOscillators[key] = { oscillator, gainNode };

  // Visual effect
  const pressedKey = document.querySelector(`[data-key="${key}"]`);
  if (pressedKey) pressedKey.classList.add("active");
};

const stopNote = (key) => {
  const data = activeOscillators[key];
  if (!data) return;

  const { oscillator, gainNode } = data;
  const now = audioContext.currentTime;

  // Simple fade out
  gainNode.gain.setValueAtTime(gainNode.gain.value, now);
  gainNode.gain.linearRampToValueAtTime(0, now + 0.1);

  oscillator.stop(now + 0.1);
  delete activeOscillators[key];

  // Remove visual effect
  const pressedKey = document.querySelector(`[data-key="${key}"]`);
  if (pressedKey) pressedKey.classList.remove("active");
};

// Mouse
pianoKeys.forEach(key => {
  const k = key.dataset.key;
  key.addEventListener("mousedown", () => startNote(k));
  key.addEventListener("mouseup", () => stopNote(k));
  key.addEventListener("mouseleave", () => stopNote(k)); // if mouse leaves key while held
});

// Keyboard
document.addEventListener("keydown", (e) => {
  if (!e.repeat && allKeys.includes(e.key)) {
    startNote(e.key);
  }
});

document.addEventListener("keyup", (e) => {
  if (allKeys.includes(e.key)) {
    stopNote(e.key);
  }
});
const showHideKeys = () => {
  pianoKeys.forEach(key =>
    key.classList.toggle("hide", !keysCheckbox.checked)
  );
};

const container = document.getElementById('container');
const canvas = document.getElementById('canvas1');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
const ctx = canvas.getContext('2d')

let audioSource;
let analyser;