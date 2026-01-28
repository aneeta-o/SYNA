const pianoKeys = document.querySelectorAll(".piano-keys .key"),
   volumeSlider = document.querySelector(".volume-slider input"),
   keysCheckbox = document.querySelector(".keys-checkbox input");

let allKeys = [];
let currentVolume = 0.5; // default volume

const playTune = (key) => {
  // create a NEW Audio instance each time
  const audio = new Audio(`keyaudio/${key}.ogg`);
  audio.volume = currentVolume;
  audio.play();

  const clickedKey = document.querySelector(`[data-key="${key}"]`);
  clickedKey.classList.add("active");
  setTimeout(() => {
    clickedKey.classList.remove("active");
  }, 150);
};

pianoKeys.forEach(key => {
  allKeys.push(key.dataset.key);
  key.addEventListener("click", () => playTune(key.dataset.key));
});

const handleVolume = (z) => {
  currentVolume = z.target.value; // store volume for new Audio objects
};

const showHideKeys = () => {
  pianoKeys.forEach(key => key.classList.toggle("hide"));
};

const pressedKey = (z) => {
  if (allKeys.includes(z.key)) playTune(z.key);
};

keysCheckbox.addEventListener("click", showHideKeys);
volumeSlider.addEventListener("input", handleVolume);
document.addEventListener("keydown", pressedKey);

