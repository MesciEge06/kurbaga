import { Game } from './game.js';

let game = null;
let lastTime = 0;

function init() {
  if (game) return;
  game = new Game();
  requestAnimationFrame(gameLoop);
}

function gameLoop(time) {
  const timeInSeconds = time * 0.001;
  const delta = Math.min(timeInSeconds - lastTime, 0.1);
  lastTime = timeInSeconds;

  if (game) {
    game.update(timeInSeconds, delta);
  }

  requestAnimationFrame(gameLoop);
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
