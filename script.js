const audioContext = new (window.AudioContext || window.webkitAudioContext)();

let activeOscillators = {};

const pianoKeys = document.querySelectorAll(".piano-keys .key"),
   keysCheckbox = document.querySelector(".keys-checkbox input");

let allKeys = [];
let currentVolume = 0.2;

const keyFrequencies = {
  'a': {freq: 261.63, pics: ['media/cyan/1.png', 'media/cyan/2.png','media/cyan/3.png','media/cyan/4.png','media/cyan/5.png','media/cyan/6.png']},
  'w': { freq: 277.18, pics: ['media/purple/2.png','media/purple/3.png','media/purple/4.png','media/purple/5.png','media/purple/6.png'] }, 
  's': { freq: 293.66, pics: [] },
  'e': { freq: 311.13, pics: [] },
  'd': { freq: 329.63, pics: [] },
  'f': { freq: 349.23, pics: [] },
  't': { freq: 369.99, pics: [] },
  'g': { freq: 392.00, pics: [] },
  'y': { freq: 415.30, pics: [] },
  'h': { freq: 440.00, pics: [] },
  'u': { freq: 466.16, pics: [] },
  'j': { freq: 493.88, pics: [] },
  'k': { freq: 523.25, pics: [] },
  'o': { freq: 554.37, pics: [] },
  'l': { freq: 587.33, pics: [] },
  'p': { freq: 622.25, pics: [] },
  ';': { freq: 659.26, pics: [] },
  "'": { freq: 698.46, pics: [] },
  '[': { freq: 739.99, pics: [] },
  '#': { freq: 783.99, pics: [] }
};

allKeys = Object.keys(keyFrequencies);


const startNote = (key) => {
  const data = keyFrequencies[key];
  if (!data || activeOscillators[key]) return; // already playing

  const randPic = data.pics[Math.floor(Math.random() * data.pics.length)];

  const visuals = document.getElementById('splash');
  visuals.style.backgroundImage = `url('${randPic}')`;
  visuals.style.opacity = "1";

  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.type = "sine";
  oscillator.frequency.value = data.freq;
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

  const visuals = document.getElementById('splash');

  visuals.style.opacity = "0";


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

keysCheckbox.addEventListener("click", showHideKeys);
const container = document.getElementById('container');
const canvas = document.getElementById('canvas1');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
const ctx = canvas.getContext('2d')

let audioSource;
let analyser;

// const cyanpics = [
//   'url(media/cyan/1.png)',
//   'url(media/cyan/2.png)',
//   'url(media/cyan/3.png)',
//   'url(media/cyan/4.png)',
//   'url(media/cyan/5.png)',
//   'url(media/cyan/6.png)'
// ]

