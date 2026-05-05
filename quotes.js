document.addEventListener('DOMContentLoaded', () => {  
  
  const quotes = [
    "I have a reaction to a piece of music, which depends on its speed, character, mood, instruments - it's a multitude of sounds and the way they work together that brings a colorful movie",

    "Sometimes it's like a lava lamp that varies in colors and shapes and speed and sometimes music creates a very unique and intricate work of art in front of my eyes. It usually changes in style depending on a genre of music",

    "It is always fascinating and beautiful and I wish it would be sharable",

    "[Colours] flow like water and can blend together",

    "Smells have colors, tastes sometimes too. I cook a lot and always add ingredients to make it taste good but also colorful, but harmonious. I will never put carrots and tomatoes next to each other but will add carrots into tomato sauce :)", 

    "If the genre carries a typical sound, rock being louder and more fast paced, for example, the texture of the colors will appear sharper and more distracting. Sometimes the colors will be more saturated as well",

    "Slower, sadder, songs tend to be more diluted in colour compared to faster, happier songs",

    "A song is not flat sad color. It's a complex painting, and there are many colors in it as well as variety of lines and textures",
    
    "I get to watch the most amazing movies in front of my eyes. I am never bored. Granted, the movies are not non stop…",

    "Most of us who have it didn't even know the way we experienced reality was different",

    "It's very had to talk about our experiences or how we are affected by it because it will almost always make us come off as trying to make ourselves out to be superior,  have special powers or are special and more important and even sometimes, come across as being pathological liars, and even crazy or delusional.." 
  ];
  // particpant quotes from the research form

  const quoteColours = [
     '#00FFFF','#1BD62D' ,'#8C6817','#F7B34D' ,'#00960E' ,'#35FF48','#8D4300',
     '#FF0000','#FFB7C5'
  ];

  const quoteDiv = document.getElementById('quotes');

  quotes.forEach ((words, index) => {
    const div = document.createElement ('div');
    div.className = "fallingquotes";
    div.innerText = words;
  // divs containing the quotes from the array

    const randomColour = quoteColours[Math.floor(Math.random() * quoteColours.length)];
    div.style.color = randomColour;
    // each quote is a random colour

    const randomX = Math.floor(Math.random() * 80);
    const delay = index * 2;
    div.style.left = `${randomX}%`;
    div.style.animationDelay = `${delay}s`;
  // the quotes fall from a random position on the x-axis and are staggered

    quoteDiv.appendChild(div)
  // quotes are added to the divs that were created  
});
});