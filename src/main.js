import { LoadScene } from "./scenes/LoadScene.js";
import { MenuScene } from "./scenes/MenuScene.js";
import { LevelScene } from "./scenes/LevelScene.js";
import { PauseScene } from "./scenes/PauseScene.js";
import { EndScene } from "./scenes/EndScene.js";

const config = {
  type: Phaser.AUTO,
  parent: "game",
  width: 960,
  height: 540,
  backgroundColor: "#81d8ed",
  pixelArt: true,
  antialias: false,
  physics: {
    default: "arcade",
    arcade: {
      gravity: { y: 1100 },
      debug: false,
    },
  },
  scale: {
    mode: Phaser.Scale.RESIZE,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    min: { width: 320, height: 180 },
    max: { width: 1920, height: 1080 },
  },
  scene: [LoadScene, MenuScene, LevelScene, PauseScene, EndScene],
};

new Phaser.Game(config);
