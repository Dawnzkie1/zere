// Builds a layered peony on each stem (outer petals first, bud on top)
function makePeonies() {
  const rings = [
    // count, width, height, turn, base, middle, edge
    [8, 10, 11, 0,  '#d63384', '#f783b5', '#ffd1e6'],
    [8, 8.5, 9, 22, '#c2256f', '#f06aa6', '#ffc2dd'],
    [7, 7, 7,   8,  '#b51f66', '#ec5598', '#ffb3d4'],
    [6, 5.5, 5, 35, '#a61a5c', '#e64690', '#ffa8cd'],
    [5, 4, 3,   12, '#94144f', '#d93a82', '#ff9ac5'],
  ];

  document.querySelectorAll('.flower__leafs').forEach((head) => {
    const peony = document.createElement('div');
    peony.className = 'peony';

    rings.forEach(([count, w, h, turn, base, mid, edge]) => {
      for (let i = 0; i < count; i++) {
        const petal = document.createElement('div');
        petal.className = 'peony__petal';
        const angle = turn + (360 / count) * i;
        petal.style.cssText =
          `--w:${w}vmin;--h:${h}vmin;--a:${angle}deg;--base:${base};--mid:${mid};--edge:${edge}`;
        peony.appendChild(petal);
      }
    });

    head.prepend(peony);
  });
}

onload = () => {
  makePeonies();

  setTimeout(() => {
    document.body.classList.remove('not-loaded');

    const message = Array.from(
      'For Caramel, a virtual flowers to remind you that you are always appreciated, more than you know.\n— Zere'
    );
    const titleElement = document.getElementById('title');
    let index = 0;

    function appendTitle() {
      if (index < message.length) {
        titleElement.textContent += message[index];
        index++;
        setTimeout(appendTitle, 80);
      }
    }

    appendTitle();
  }, 1000);
};

// Background music: put your song next to index.html and name it music.mp3
const music = new Audio('music.mp3');
music.loop = true;
music.volume = 0.5;

const musicButton = document.createElement('button');
musicButton.type = 'button';
musicButton.className = 'music-button';
musicButton.textContent = '♪ Play music';
document.body.appendChild(musicButton);

musicButton.addEventListener('click', () => {
  if (music.paused) {
    music.play().catch(() => { musicButton.textContent = 'Can’t play music.mp3'; });
  } else {
    music.pause();
  }
});
music.addEventListener('play', () => { musicButton.textContent = '❚❚ Pause music'; });
music.addEventListener('pause', () => { musicButton.textContent = '♪ Play music'; });
