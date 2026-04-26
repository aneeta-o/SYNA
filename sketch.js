var offset = 0;
var strum = 0; 
var targetStrum = 0;
var waveColor = '#ffffff00'; 
let osc;
let activeKeys = new Set(); 

const keyFrequencies = {
  'a': 261.63, 'w': 277.18, 's': 293.66, 'e': 311.13, 'd': 329.63, 
  'f': 349.23, 't': 369.99, 'g': 392.00, 'y': 415.30, 'h': 440.00, 
  'u': 466.16, 'j': 493.88, 'k': 523.25, 'o': 554.37, 'l': 587.33, 
  'p': 622.25, ';': 659.26, "'": 698.46, '[': 739.99, '#': 783.99
};

const keyColors = {
  'a': '#00FFFF', 'w': '#400096', 's': '#1BD62D', 'e': '#8C6817',
  'd': '#F7B34D', 'f': '#00960E', 't': '#35FF48', 'g': '#5D2C00',
  'y': '#8D4300', 'h': '#FF0000', 'u': '#FFB7C5', 'j': '#1F2784',
  'k': '#00FFFF', 'o': '#400096', 'l': '#1BD62D', 'p': '#8C6817',
  ';': '#F7B34D', "'": '#00960E', '[': '#35FF48', '#': '#5D2C00'
};

function setup() { 
  let waveCanvas = createCanvas(windowWidth, 500); // Fixed quotes
  waveCanvas.style('z-index', '10');
  waveCanvas.style('pointer-events', 'none');

  osc = new p5.Oscillator('sine');
  osc.amp(0); 
  osc.start();

  window.addEventListener('blur', () => {
    activeKeys.clear();
    targetStrum = 0;
    osc.amp(0, 0.1);
    selectAll('.key').forEach(k => {
      k.removeClass("active");
      k.style("background-color", "");
      k.style("box-shadow", "");
    });
  });
} 

function draw() { 
  clear(); 
  strum = lerp(strum, targetStrum, 0.1);
  
  if (activeKeys.size === 0) {
    strum *= 0.9; 
    if (strum < 0.1) strum = 0; 
  }

  if (strum > 0) {
    stroke(waveColor);
    strokeWeight(9);
    noFill();
    beginShape();
    for(var x = 0; x < width; x++){
      var angle = offset + x * 0.02;
      var y = (height / 2) + Math.sin(angle) * strum;
      vertex(x, y);
    }
    endShape();
    offset += 0.1;
  }
}

function keyPressed() {
  let currentKey = key.toLowerCase();
  
  if (keyColors[currentKey]) {
    activeKeys.add(currentKey); 
    waveColor = keyColors[currentKey];
    targetStrum = 200; 
    
    if (keyFrequencies[currentKey]) {
      osc.freq(keyFrequencies[currentKey]);
      osc.amp(0.3, 0.1);
    } // Added missing closing bracket here

    let keyElement = select(`[data-key="${currentKey}"]`);
    if (keyElement) {
      keyElement.addClass("active");
      keyElement.style("background-color", waveColor);
      keyElement.style("box-shadow", `0 0 20px ${waveColor}`);
    }
  }
  return false;
}

function keyReleased() {
  let currentKey = key.toLowerCase();
  
  if (activeKeys.has(currentKey)) {
    activeKeys.delete(currentKey);
    
    if (activeKeys.size === 0) {
      targetStrum = 0;
      osc.amp(0, 0.1);
    } else {
      let nextKey = [...activeKeys][activeKeys.size - 1];
      if (keyFrequencies[nextKey]) {
        osc.freq(keyFrequencies[nextKey]);
        waveColor = keyColors[nextKey];
      }
    }
    
    let keyElement = select(`[data-key="${currentKey}"]`);
    if (keyElement) {
      keyElement.removeClass("active");
      keyElement.style("background-color", "");
      keyElement.style("box-shadow", "");
    }
  } 
}
