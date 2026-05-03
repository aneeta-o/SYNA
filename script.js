// START 
document.addEventListener('DOMContentLoaded', () => { 
// only loads nested content once the webpage is loaded to avoid lagging and other animation errors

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
  // since there are two modes to switch to, there needs to be a starting mode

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

  if (activeMode !== 'wave') {
    if (activeWaves.length > 0) activeWaves = [];
    return;
  }

  activeWaves.forEach((w, index) => {

    c.shadowColor = w.color;
    
    c.beginPath();
    c.moveTo(0, (canvas.height / 2) + Math.sin(w.increment) * w.amplitude);

    for (let i = 1; i < canvas.width; i++) {
      let yPos = (canvas.height / 2) + Math.sin(i * w.length + w.increment) * w.amplitude;
      c.lineTo(i, yPos);
    }

    let opacity = w.amplitude / 20; 
    c.globalAlpha = opacity; 
    c.strokeStyle = w.color;
    c.lineWidth = 4;
    c.lineCap = 'round';
    c.stroke();
    
    c.globalAlpha = 1.0; 


    // Physics Update
    w.increment += w.frequency;
    w.amplitude *= 0.96;
    if (w.amplitude < 0.5) activeWaves.splice(index, 1);
  });
}
  animateWave(); // Start the loop immediately

  // --- 3. UI & MODE LOGIC ---
  const pianoKeys = document.querySelectorAll(".piano-keys .key");
  const keysCheckbox = document.querySelector(".keys-checkbox input");
  const modeSwitch = document.getElementById('switchmode');

  modeSwitch.addEventListener('click', () => {
    activeMode = (activeMode === 'circles') ? 'wave' : 'circles';
    modeSwitch.classList.toggle('switched');
  });

  const keyFrequencies = {
    'a': { freq: 261.63, color: '#00FFFF' },
    'w': { freq: 277.18, color: '#400096' },
    's': { freq: 293.66, color: '#1BD62D' },
    'e': { freq: 311.13, color: '#8C6817' },
    'd': { freq: 329.63, color: '#F7B34D' },
    'f': { freq: 349.23, color: '#00960E' },
    't': { freq: 369.99, color: '#35FF48' },
    'g': { freq: 392.00, color: '#5D2C00' },
    'y': { freq: 415.30, color: '#8D4300' },
    'h': { freq: 440.00, color: '#FF0000' },
    'u': { freq: 466.16, color: '#FFB7C5' },
    'j': { freq: 493.88, color: '#1F2784' },
    'k': { freq: 523.25, color: '#00FFFF' },
    'o': { freq: 554.37, color: '#400096' },
    'l': { freq: 587.33, color: '#1BD62D' },
    'p': { freq: 622.25, color: '#8C6817' },
    ';': { freq: 659.26, color: '#F7B34D' },
    "'": { freq: 698.46, color: '#00960E' },
    '[': { freq: 739.99, color: '#35FF48' },
    '#': { freq: 783.99, color: '#5D2C00' }
  };

  const allKeys = Object.keys(keyFrequencies);

  // --- 4. START NOTE ---
  const startNote = (key) => {
    const data = keyFrequencies[key];
    if (!data || activeOscillators[key]) return;

    const keyElement = document.querySelector(`[data-key="${key}"]`);
    const rect = keyElement.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top;

    // Visual Trigger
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
      new mojs.ShapeSwirl({ ...SWIRL_OPTS }).play();
      new mojs.ShapeSwirl({ ...SWIRL_OPTS, direction: -1 }).play();
    } else {
      // Add a new wave to the global array
      activeWaves.push({
        amplitude: 310,
        color: data.color,
        increment: 0,
        frequency: 0.03 + Math.random() * 0.02,
        length: 0.005 + Math.random() * 0.01, // Varies the width of the wave
        isRemoveElements: true
      });
    }

    // Audio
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

    // Key UI
    if (keyElement) {
      keyElement.classList.add("active");
      keyElement.style.backgroundColor = data.color;
      keyElement.style.boxShadow = `0 0 20px ${data.color}`;
    }
  };

  // --- 5. STOP NOTE ---
  const stopNote = (key) => {
    const activeData = activeOscillators[key];
    if (!activeData) return;

    const { oscillator, gainNode } = activeData;
    const now = audioContext.currentTime;

    gainNode.gain.setValueAtTime(gainNode.gain.value, now);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    oscillator.stop(now + 0.1);
    delete activeOscillators[key];

    const pressedKey = document.querySelector(`[data-key="${key}"]`);
    if (pressedKey) {
      pressedKey.classList.remove("active");
      pressedKey.style.backgroundColor = "";
      pressedKey.style.boxShadow = "";
    }
  };

  // --- LISTENERS ---
  document.addEventListener("keydown", (e) => {
    if (!e.repeat && allKeys.includes(e.key)) startNote(e.key);
  });
  document.addEventListener("keyup", (e) => {
    if (allKeys.includes(e.key)) stopNote(e.key);
  });
  pianoKeys.forEach(key => {
    const k = key.dataset.key;
    key.addEventListener("mousedown", () => startNote(k));
    key.addEventListener("mouseup", () => stopNote(k));
  });

    const showHideKeys = () => {
    pianoKeys.forEach(key =>
      key.classList.toggle("hide", !keysCheckbox.checked)
    );
  };

  keysCheckbox.addEventListener("click", showHideKeys);
    if (modeSwitch) {
  modeSwitch.addEventListener('change', () => {
    activeMode = modeSwitch.checked ? 'wave' : 'circles';
    })
  };

});
