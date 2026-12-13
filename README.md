# SYNA


An interactive website that simulates synaesthesia, the "union of the senses", for people who don't experience it. Playing the on-screen piano (mouse or keyboard) turns each note into moving colour: circles or waves, depending on the mode. Built as my final year project for a BSc (Hons) Web Design and Development at the University of Roehampton.

**Pages:** Simulation (piano) · About · Resources · From: Synesthetes (quotes from my research form)

## Why I built it
People with synaesthesia often find it hard to explain what they experience. I researched the condition, collected responses from synaesthetes through a research form, and built a simulation to give non-synaesthetes a sense of what it can be like.

## Built with
HTML, CSS, JavaScript, the Web Audio API, HTML canvas and mo.js.

## How it works
- Each piano key plays a tone using the Web Audio API's oscillators.
- Each note also draws a colour animation on a canvas, in either a circle mode or a wave mode.
- A warning pop-up appears first because the animations can affect people with epilepsy.
- The quotes page uses real responses from participants in my research.

## Run it locally
Download the repository and open `index.html` in a browser. An internet connection is needed for the fonts and the mo.js library.

## What's mine and what's adapted
The full list of references is in my project report. In summary:
- **Circle mode:** uses the mo.js animation library (ShapeSwirl), configured for this project.
- **Wave mode:** adapted from public sine-wave examples, connected to the notes played.
- **Piano keyboard:** based on CodingNepal's "Build A Playable Piano" tutorial.
- **Sound:** built with the Web Audio API, following MDN's OscillatorNode documentation.
- **Mine:** the note-to-colour mapping, switching between modes, the warning pop-up, the quotes page, the About and Resources content, the design and the research. 

## Credits
- CodingNepal, "Build A Playable PIANO in HTML CSS & JavaScript" (YouTube, 2022)
- MDN Web Docs: OscillatorNode; Window.requestAnimationFrame()
- Quotes are from participants in my research form, who consented to their responses being used.
