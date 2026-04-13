import { createGame } from './game/createGame';

function mountGame(): void {
  try {
    const game = createGame('#game-container');
    const refresh = (): void => {
      game.scale.refresh();
    };
    requestAnimationFrame(refresh);
    setTimeout(refresh, 50);
    setTimeout(refresh, 300);
    window.addEventListener('resize', refresh);
  } catch (err) {
    console.error('[Coffee & Donuts] Failed to start Phaser game', err);
    const host = document.querySelector('#game-container');
    if (host) {
      host.innerHTML =
        '<p style="color:#e8d4bf;font-family:Georgia,serif;padding:1rem;text-align:center;">Could not start the game. Open the browser console (F12) for details.</p>';
    }
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountGame);
} else {
  mountGame();
}
