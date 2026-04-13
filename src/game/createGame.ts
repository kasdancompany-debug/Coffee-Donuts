import Phaser from 'phaser';
import { SceneBoot } from '../scenes/SceneBoot';
import { ScenePreload } from '../scenes/ScenePreload';
import { SceneCafeDay1 } from '../scenes/SceneCafeDay1';
import { SceneMemory } from '../scenes/SceneMemory';
import { SceneFoodMemory } from '../scenes/SceneFoodMemory';
import { SceneEndDay } from '../scenes/SceneEndDay';

export function createGame(parent: string | HTMLElement): Phaser.Game {
  const raw = typeof parent === 'string' ? document.querySelector(parent) : parent;
  if (!raw || !(raw instanceof HTMLElement)) {
    throw new Error(`Game parent not found: ${parent}`);
  }

  return new Phaser.Game({
    type: Phaser.AUTO,
    parent: raw,
    backgroundColor: '#2a211c',
    render: {
      antialias: true,
      pixelArt: false,
    },
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
      width: 800,
      height: 500,
      expandParent: false,
      resizeInterval: 50,
    },
    physics: {
      default: 'arcade',
      arcade: {
        gravity: { x: 0, y: 0 },
        debug: false,
      },
    },
    scene: [SceneBoot, ScenePreload, SceneCafeDay1, SceneMemory, SceneFoodMemory, SceneEndDay],
  });
}
