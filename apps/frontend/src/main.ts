import type { GameState } from "@shared/types";

const canvas = document.querySelector<HTMLCanvasElement>("#game");
if (!canvas) throw new Error("Canvas #game not found. Check index.html.");

const ctx = canvas.getContext("2d");
if (!ctx) throw new Error("2D context not available.");

const state: GameState = {
  id: "demo",
  players: ["a", "b"],
  currentPlayer: "a",
};

function render() {
  if (!ctx || !canvas) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Minimal sichtbarer Test:
  ctx.fillRect(20, 20, 120, 80);

  console.log("Rendering game state:", state);
  requestAnimationFrame(render);
}

render();
