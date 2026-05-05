// START 
document.addEventListener('DOMContentLoaded', () => { 
// only loads the nested content once the webpage is loaded to avoid lagging and other animation errors that came up

  const modal = document.getElementById('modal'); 
  const btn = document.getElementById('btnclose');

  if (btn && modal) { // <--- The "Shield"
    btn.addEventListener("click", function() { 
      modal.classList.add("modal-fade");
      setTimeout(() => {
        modal.style.display = "none";
        modal.classList.remove("modal-fade");
      }, 2000);
    });

    window.onclick = function(event) {
      if (event.target == modal) {
        modal.classList.add("modal-fade");
        setTimeout(() => {
          modal.style.display = "none";
          modal.classList.remove("modal-fade");
        }, 2000);
      }
    };
  }

  // modal pop-up for the sensitivity warning

  const audioContext = new (window.AudioContext || window.webkitAudioContext)();
  // allows audio to be processed on the page

  let activeOscillators = {};
  // declaring empty key value pair as no key has been pressed  
 
  const canvas = document.querySelector('#canvas1');
  const c = canvas.getContext('2d');
  // creating canvas space for visuals

  let activeWaves = []; 
  // empty array as no visuals need to show up yet

  let activeMode = 'circles';
  // starts the sim on the circle mode

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  window.addEventListener('resize', resize);
  resize();
  // keeps the canvas in the same position even if the page size is changed. 


function animateWave() {
  requestAnimationFrame(animateWave);
  // tells the browser to start an animation


  c.globalCompositeOperation = 'destination-out';
  // creates a trail effect on the lines so the animations look less choppy and instant 

  c.fillStyle = 'rgba(255, 255, 255, 0.2)'; 
  c.fillRect(0, 0, canvas.width, canvas.height);
  // the canvas is a rectangle starting from 0,0 and fills the width and height of the canvas. the top line makes it transparent 
  
  c.globalCompositeOperation = 'source-over';
  // new animations are created over the existing ones for the overlap effect that makes more than one wave visible 

  if (activeMode !== 'wave') {
    if (activeWaves.length > 0) activeWaves = [];
    return;
  }
  // checks if the switch mode button is set to 'wave'. if the array activeWaves is bigger than zero, the array empties

  activeWaves.forEach((w, index) => {

    c.shadowColor = w.color;
    
    c.beginPath();
    c.moveTo(0, (canvas.height / 2) + Math.sin(w.increment) * w.amplitude);
  // sets the starting point for each different wave

    for (let i = 1; i < canvas.width; i++) {
      let yPos = (canvas.height / 2) + Math.sin(i * w.length + w.increment) * w.amplitude;
      c.lineTo(i, yPos);
    }
  // this draws the wave. i is the x-position of the wave pixels and goes ccross the screen with i++
  // the yPos calculates a y-axis position for the wave pixels on the x-axis, like plotting a point on a graph

    let opacity = w.amplitude / 20; 
    c.globalAlpha = opacity; 
    c.strokeStyle = w.color;
    c.lineWidth = 4;
    c.lineCap = 'round';
    c.stroke();
    
    c.globalAlpha = 1.0; 
  // sets the look of the waves


    w.increment += w.frequency;
  // this moves the wave sideways so its more dynamic

    w.amplitude *= 0.96;
    if (w.amplitude < 0.5) activeWaves.splice(index, 1);
  });
  // makes the wave to fade out into a straight line instead of just disappearing 
}
  animateWave();

 
  const pianoKeys = document.querySelectorAll(".piano-keys .key");
  const keysCheckbox = document.querySelector(".keys-checkbox input");
  const modeSwitch = document.getElementById('switchmode');

  modeSwitch.addEventListener('click', () => {
    activeMode = (activeMode === 'circles') ? 'wave' : 'circles';
    modeSwitch.classList.toggle('switched');
  });

  const keyFrequencies = {
    'a': { freq: 261.63, color: '#00FFFF' }, // C3
    'w': { freq: 277.18, color: '#400096' }, // C#3
    's': { freq: 293.66, color: '#1BD62D' }, // D3
    'e': { freq: 311.13, color: '#8C6817' }, // D#3 / Eb3
    'd': { freq: 329.63, color: '#F7B34D' }, // E3
    'f': { freq: 349.23, color: '#00960E' }, // F3
    't': { freq: 369.99, color: '#35FF48' }, // F#3 / Gb3
    'g': { freq: 392.00, color: '#5D2C00' }, // G3
    'y': { freq: 415.30, color: '#8D4300' }, // Ab3
    'h': { freq: 440.00, color: '#FF0000' }, // A3
    'u': { freq: 466.16, color: '#FFB7C5' }, // Bb3
    'j': { freq: 493.88, color: '#1F2784' }, // B3
    'k': { freq: 523.25, color: '#00FFFF' }, // C4
    'o': { freq: 554.37, color: '#400096' }, // C#4
    'l': { freq: 587.33, color: '#1BD62D' }, // D4
    'p': { freq: 622.25, color: '#8C6817' }, // D#4 / Eb4
    ';': { freq: 659.26, color: '#F7B34D' }, // E4
    "'": { freq: 698.46, color: '#00960E' }, // F4
    '[': { freq: 739.99, color: '#35FF48' }, // F#4 / Gb4
    '#': { freq: 783.99, color: '#5D2C00' } // G4
  };
  // key value pairs with the note and its corresponiding colour

  const allKeys = Object.keys(keyFrequencies);


  const startNote = (key) => {
    const data = keyFrequencies[key];
    if (!data || activeOscillators[key]) return;
  // checks if the key pressed is in the list and doesnt allow the sound to play in quick succession while holding the key down

    const keyElement = document.querySelector(`[data-key="${key}"]`);
    const rect = keyElement.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top;

    if (activeMode === 'circles') {
    const SWIRL_OPTS = {
    parent: '#splashcontainer',
    left: 0, top: 0,
    fill:           data.color,
    duration:       'rand(1000, 1200)',
    radius:         'rand(20, 30)',
    pathScale:      'rand(.5, 2)',
    swirlFrequency: 'rand(2,4)',
    swirlSize: 'rand(7,16)',
      x: x, 
      y: { [y]: y - 190 }, 
    isRemoveElements: true
      };
  // controls the style of the circles
  // mo.js package

      new mojs.ShapeSwirl({ ...SWIRL_OPTS }).play();
      new mojs.ShapeSwirl({ ...SWIRL_OPTS, direction: -1 }).play();
    } else {

      activeWaves.push({
        amplitude: 310,
        color: data.color,
        increment: 0,
        frequency: 0.03 + Math.random() * 0.02,
        length: 0.005 + Math.random() * 0.01, 
        isRemoveElements: true
      });
    } 
  // if activeMode isn't circle, the wave mode activates

    if (audioContext.state === 'suspended') audioContext.resume();

    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = data.freq;
    gainNode.gain.value = 0.2;
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    oscillator.start();
    activeOscillators[key] = { oscillator, gainNode };
  // sets the audio for the piano

    if (keyElement) {
      keyElement.classList.add("active");
      keyElement.style.backgroundColor = data.color;
      keyElement.style.boxShadow = `0 0 20px ${data.color}`;
    }
  };
  // changes the colour of the keys when pressed to match the value in the keyFrequencies list

  const stopNote = (key) => {
    const activeData = activeOscillators[key];
    if (!activeData) return;
    // stops the audio if the key is no longer being pressed

    const { oscillator, gainNode } = activeData;
    const now = audioContext.currentTime;

    gainNode.gain.setValueAtTime(gainNode.gain.value, now);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    oscillator.stop(now + 0.1);
    delete activeOscillators[key];
  // when the key is no longer being pressed this allows for smoother transition so there isn't an abrupt cut off

    const pressedKey = document.querySelector(`[data-key="${key}"]`);
    if (pressedKey) {
      pressedKey.classList.remove("active");
      pressedKey.style.backgroundColor = "";
      pressedKey.style.boxShadow = "";
    }
  };
  // changes the key colour back to black or white

  document.addEventListener("keydown", (e) => {
    if (!e.repeat && allKeys.includes(e.key)) startNote(e.key);
  });

  document.addEventListener("keyup", (e) => {
    if (allKeys.includes(e.key)) stopNote(e.key);
  });
  // keyboard listeners

  pianoKeys.forEach(key => {
    const k = key.dataset.key;
    key.addEventListener("mousedown", () => startNote(k));
    key.addEventListener("mouseup", () => stopNote(k));
  });
  // mouse listeners

    const showHideKeys = () => {
    pianoKeys.forEach(key =>
      key.classList.toggle("hide", !keysCheckbox.checked)
    );
  };
  // the piano has the corresponding keyboard letters on them which can be toggled on and off

  keysCheckbox.addEventListener("click", showHideKeys);
    if (modeSwitch) {
  modeSwitch.addEventListener('change', () => {
    activeMode = modeSwitch.checked ? 'wave' : 'circles';
    })
  };
  // changes the visual mode when the button is pressed

});
// END