const container = document.querySelector("#container"),  
    tile = document.querySelector(".tile");

for (let i = 0; i < 1599; i++) {
  container.appendChild(tile.cloneNode());
}

// const script = document.createElement("script");
// script.src = "https://kit.fontawesome.com/c6a4fbca11.js";
// document.body.appendChild(script);

function goToIndex() {
  document.body.classList.add('fade-out');
  
  setTimeout(function() {
    window.location.href = '../index.html';
  }, 2000);
}


// Array of random poems
const poems = [
  "I am lost, but I will find my way,\nThrough a world unknown, with hope I'll stay.\nThough paths may twist and winds may change,\nIn the end, I'll find my range.",
  "A page once found, now lost in time,\nThe words erased, but still they rhyme.\nIn every gap, a story hides,\nA journey waits on unseen tides.",
  "Dreams are whispers from the night,\nGuiding us with soft, fleeting light.\nThough the path ahead may not be clear,\nThe stars still shine, and dreams are near.",
  "Life is a journey we all must take,\nThrough trials, joy, and dreams we make.\nThough sometimes lost, we find our place,\nIn every step, we feel the grace.",
  "Work and toil, the endless grind,\nYet in the struggle, peace we find.\nFor every search that feels unsure,\nLeads to the truth, a path more pure.",
  "A link that vanished, lost in space,\nNo destination, no familiar trace.\nBut though the page has slipped away,\nAnother dawn brings a new day.",
  "I’ve come to this place, but I can’t stay,\nThe path before me fades away.\nYet even in this void I roam,\nI know I’ll find my way back home.",
  "A journey halted, a moment still,\nThe page I seek, it does not fill.\nBut in this pause, I learn to see,\nThat sometimes loss is where I'm free.",
  "Wandering in the digital maze,\nWhere links break, and paths may fade.\nThough the road ahead is unclear,\nIn every void, a new path appears.",
  "The page I sought has slipped away,\nBut in the silence, I’ll find my way.\nFor even when the search seems done,\nThe journey always has just begun."
];


function getRandomPoem() {
  const randomIndex = Math.floor(Math.random() * poems.length);
  return poems[randomIndex];
}

document.getElementById("poem").textContent = getRandomPoem();

let start = new Date().getTime();
const originPosition = { x: 0, y: 0 };

const last = {
  starTimestamp: start,
  starPosition: originPosition,
  mousePosition: originPosition
};

const config = {
  starAnimationDuration: 1500,
  minimumTimeBetweenStars: 250,
  minimumDistanceBetweenStars: 75,
  glowDuration: 75,
  maximumGlowPointSpacing: 10,
  colors: ["249 146 253", "252 254 255"],
  sizes: ["1.4rem", "1rem", "0.6rem"],
  animations: ["fall-1", "fall-2", "fall-3"]
};

let count = 0;

const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const selectRandom = items => items[rand(0, items.length - 1)];

const withUnit = (value, unit) => `${value}${unit}`;
const px = value => withUnit(value, "px");
const ms = value => withUnit(value, "ms");

const calcDistance = (a, b) => {
  const diffX = b.x - a.x,
        diffY = b.y - a.y;
  return Math.sqrt(Math.pow(diffX, 2) + Math.pow(diffY, 2));
}

const calcElapsedTime = (start, end) => end - start;

const appendElement = element => document.body.appendChild(element),
      removeElement = (element, delay) => setTimeout(() => document.body.removeChild(element), delay);

const createStar = position => {
  const star = document.createElement("span"),
        color = selectRandom(config.colors);
  
  star.className = "star fa-solid fa-sparkle";
  
  star.style.left = px(position.x);
  star.style.top = px(position.y);
  star.style.fontSize = selectRandom(config.sizes);
  star.style.color = `rgb(${color})`;
  star.style.textShadow = `0px 0px 1.5rem rgb(${color} / 0.5)`;
  star.style.animationName = config.animations[count++ % 3];
  star.style.animationDuration = ms(config.starAnimationDuration);
  
  appendElement(star);

  removeElement(star, config.starAnimationDuration);
}

const createGlowPoint = position => {
  const glow = document.createElement("div");
  glow.className = "glow-point";
  glow.style.left = px(position.x);
  glow.style.top = px(position.y);
  appendElement(glow);
  removeElement(glow, config.glowDuration);
}

const determinePointQuantity = distance => Math.max(
  Math.floor(distance / config.maximumGlowPointSpacing),
  1
);

const createGlow = (last, current) => {
  const distance = calcDistance(last, current),
        quantity = determinePointQuantity(distance);
  
  const dx = (current.x - last.x) / quantity,
        dy = (current.y - last.y) / quantity;
  
  Array.from(Array(quantity)).forEach((_, index) => { 
    const x = last.x + dx * index, 
          y = last.y + dy * index;
    createGlowPoint({ x, y });
  });
}

const updateLastStar = position => {
  last.starTimestamp = new Date().getTime();
  last.starPosition = position;
}

const updateLastMousePosition = position => last.mousePosition = position;

const adjustLastMousePosition = position => {
  if(last.mousePosition.x === 0 && last.mousePosition.y === 0) {
    last.mousePosition = position;
  }
};

const handleOnMove = e => {
  const mousePosition = { x: e.clientX, y: e.clientY }
  adjustLastMousePosition(mousePosition);
  
  const now = new Date().getTime(),
        hasMovedFarEnough = calcDistance(last.starPosition, mousePosition) >= config.minimumDistanceBetweenStars,
        hasBeenLongEnough = calcElapsedTime(last.starTimestamp, now) > config.minimumTimeBetweenStars;
  
  if(hasMovedFarEnough || hasBeenLongEnough) {
    createStar(mousePosition);
    updateLastStar(mousePosition);
  }
  
  createGlow(last.mousePosition, mousePosition);
  updateLastMousePosition(mousePosition);
}

window.onmousemove = e => handleOnMove(e);
window.ontouchmove = e => handleOnMove(e.touches[0]);
document.body.onmouseleave = () => updateLastMousePosition(originPosition);
