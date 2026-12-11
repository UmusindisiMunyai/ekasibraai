
import './style.css';
import './neighbourhood/neighbourhood.css';

import { GameScene } from './game/GameScene';

const app = document.querySelector<HTMLDivElement>('#app');

if (!app) {
  throw new Error('Could not find the app container.');
}

// Create the main game interface.
app.innerHTML = `
  <main class="game">
    <header class="game-header">
      <div>
        <p class="game-label">A SOUTH AFRICAN ADVENTURE</p>
        <h1>EkaSiBraai</h1>
      </div>

      <p class="mission-label">MISSION 01 · BRAAI DAY</p>
    </header>

    <section
      id="game-world"
      class="game-world"
      aria-label="3D game neighbourhood"
    ></section>

    <footer class="game-footer">
      <span>SATURDAY · 10:30 AM</span>
      <span>THE BRAAI SUPPLIES RUN</span>
    </footer>
  </main>
`;

const gameWorld = document.querySelector<HTMLElement>(
  '#game-world'
);

if (!gameWorld) {
  throw new Error('Could not find the game world container.');
}

// Initialise the Three.js game scene.
new GameScene(gameWorld);
