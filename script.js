const audioContext = new (window.AudioContext || window.webkitAudioContext)();

let activeOscillators = {};

const pianoKeys = document.querySelectorAll(".piano-keys .key"),
   keysCheckbox = document.querySelector(".keys-checkbox input");

let allKeys = [];
let currentVolume = 0.2;

const keyFrequencies = {
  'a': {freq: 261.63, pics: ['media/cyan/1.png', 'media/cyan/2.png','media/cyan/3.png','media/cyan/4.png','media/cyan/5.png','media/cyan/6.png']},
  'w': { freq: 277.18, pics: ['media/purple/2.png','media/purple/3.png','media/purple/4.png','media/purple/5.png','media/purple/6.png'] }, 
  's': { freq: 293.66, pics: ['media/lightgreen/1.png', 'media/lightgreen/2.png','media/lightgreen/3.png','media/lightgreen/4.png','media/lightgreen/5.png','media/lightgreen/6.png'] },
  'e': { freq: 311.13, pics: ['media/darkbrownyellow/1.png', 'media/darkbrownyellow/2.png','media/darkbrownyellow/3.png','media/darkbrownyellow/4.png','media/darkbrownyellow/5.png','media/darkbrownyellow6.png'] },
  'd': { freq: 329.63, pics: ['media/yelloworange/1.png', 'media/yelloworange/2.png','media/yelloworange/3.png','media/yelloworange/4.png','media/yelloworange/5.png','media/yelloworange/6.png'] },
  'f': { freq: 349.23, pics: ['media/darkgreen/1.png', 'media/darkgreen/2.png','media/darkgreen/3.png','media/darkgreen/4.png','media/darkgreen/5.png','media/darkgreen/6.png'] },
  't': { freq: 369.99, pics: ['media/lightergreen/1.png', 'media/lightergreen/2.png','media/lightergreen/3.png','media/lightergreen/4.png','media/lightergreen/5.png','media/lightergreen/6.png'] },
  'g': { freq: 392.00, pics: ['media/brown/1.png', 'media/brown/2.png','media/brown/3.png','media/brown/4.png','media/brown/5.png','media/brown/6.png'] },
  'y': { freq: 415.30, pics: ['media/lighterbrown/1.png', 'media/lighterbrown/2.png','media/lighterbrown/3.png','media/lighterbrown/4.png','media/lighterbrown/5.png','media/lighterbrown/6.png'] },
  'h': { freq: 440.00, pics: ['media/red/1.png', 'media/red/2.png','media/red/3.png','media/red/4.png','media/red/5.png','media/red/6.png'] },
  'u': { freq: 466.16, pics: ['media/blossompink/1.png', 'media/blossompink/2.png','media/blossompink/3.png','media/blossompink/4.png','media/blossompink/5.png','media/blossompink/6.png'] },
  'j': { freq: 493.88, pics: ['media/navyblue/1.png', 'media/navyblue/2.png','media/navyblue/3.png','media/navyblue/4.png','media/navyblue/5.png','media/navyblue/6.png'] },
  'k': { freq: 523.25, pics: ['media/cyan/1.png', 'media/cyan/2.png','media/cyan/3.png','media/cyan/4.png','media/cyan/5.png','media/cyan/6.png'] },
  'o': { freq: 554.37, pics: ['media/purple/2.png','media/purple/3.png','media/purple/4.png','media/purple/5.png','media/purple/6.png'] },
  'l': { freq: 587.33, pics: ['media/lightgreen/1.png', 'media/lightgreen/2.png','media/lightgreen/3.png','media/lightgreen/4.png','media/lightgreen/5.png','media/lightgreen/6.png'] },
  'p': { freq: 622.25, pics: ['media/darkbrownyellow/1.png', 'media/darkbrownyellow/2.png','media/darkbrownyellow/3.png','media/darkbrownyellow/4.png','media/darkbrownyellow/5.png','media/darkbrownyellow6.png'] },
  ';': { freq: 659.26, pics: ['media/yelloworange/1.png', 'media/yelloworange/2.png','media/yelloworange/3.png','media/yelloworange/4.png','media/yelloworange/5.png','media/yelloworange/6.png'] },
  "'": { freq: 698.46, pics: ['media/darkgreen/1.png', 'media/darkgreen/2.png','media/darkgreen/3.png','media/darkgreen/4.png','media/darkgreen/5.png','media/darkgreen/6.png'] },
  '[': { freq: 739.99, pics: ['media/lightergreen/1.png', 'media/lightergreen/2.png','media/lightergreen/3.png','media/lightergreen/4.png','media/lightergreen/5.png','media/lightergreen/6.png'] },
  '#': { freq: 783.99, pics: ['media/brown/1.png', 'media/brown/2.png','media/brown/3.png','media/brown/4.png','media/brown/5.png','media/brown/6.png'] }
};

allKeys = Object.keys(keyFrequencies);


const startNote = (key) => {
  const data = keyFrequencies[key];
  if (!data || activeOscillators[key]) return; // already playing

  const splash = document.createElement('div');
  splash.className = 'splashpic';
  const container = document.getElementById('splashcontainer');
    if (container) {
    container.appendChild(splash);
    setTimeout(() => splash.classList.add('visible'), 10);
  }


  const randPic = data.pics[Math.floor(Math.random() * data.pics.length)];
  splash.style.backgroundImage = `url('${randPic}')`;

  const x = Math.random() * (window.innerWidth - 800); 
  const y = Math.random() * (window.innerHeight - 1000);
  splash.style.left = `${x}px`;
  splash.style.top = `${y}px`;




  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.type = "sine";
  oscillator.frequency.value = data.freq;
  gainNode.gain.value = currentVolume;

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  oscillator.start();

  activeOscillators[key] = { oscillator, gainNode , splashElement: splash };

  // Visual effect
  const pressedKey = document.querySelector(`[data-key="${key}"]`);
  if (pressedKey) pressedKey.classList.add("active");


};

const stopNote = (key) => {
  const data = activeOscillators[key];
  if (!data) return;

  const { oscillator, gainNode, splashElement } = data;
  const now = audioContext.currentTime;

    if (splashElement) {
    splashElement.classList.remove('visible');
    setTimeout(() => splashElement.remove(), 200);
  }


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

