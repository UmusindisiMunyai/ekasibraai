
import './style.css';
import './neighbourhood/neighbourhood.css';
import { NeighbourhoodScene } from './neighbourhood/NeighbourhoodScene';

const app = document.querySelector<HTMLDivElement>('#app');

if (!app) {
  throw new Error('Could not find the app container.');
}

app.innerHTML = `
  <main class="game">
    <header class="game-header">
      <div>
        <p class="game-label">A SOUTH AFRICAN ADVENTURE</p>
        <h1>EkaSiBraai</h1>
      </div>
      <p class="mission-label">MISSION 01 · BRAAI DAY</p>
    </header>

    <section class="game-world" aria-label="Game neighbourhood">
      <canvas id="game-canvas" aria-label="Neighbourhood game scene">
        Your browser does not support HTML Canvas.
      </canvas>
    </section>

    <footer class="game-footer">
      <span>SATURDAY · 10:30 AM</span>
      <span>THE BRAAI SUPPLIES RUN</span>
    </footer>
  </main>
`;
const canvas = document.querySelector<HTMLCanvasElement>('#game-canvas');

if (!canvas) {
  throw new Error('Could not find the game canvas.');
}

const neighbourhood = new NeighbourhoodScene(canvas);

neighbourhood.loadBackground(
  '/images/backgrounds/neighbourhood-background.png'
).catch((error: unknown) => {
  console.error('Background loading failed:', error);
});