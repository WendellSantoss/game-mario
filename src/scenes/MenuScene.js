import { gameState } from "../systems/GameState.js";
import { audio } from "../systems/Audio.js";

export class MenuScene extends Phaser.Scene {
  constructor() {
    super("MenuScene");
  }

  create() {
    const { width, height } = this.scale;
    this.cameras.main.setBackgroundColor("#81d8ed");
    this.add.rectangle(width / 2, height * 0.78, width, height * 0.44, 0x55b957);
    this.add.rectangle(width / 2, height * 0.93, width, height * 0.14, 0x98613d);
    this.add.text(width / 2, height * 0.28, "REINO PIXEL", {
      fontFamily: "Courier New",
      fontSize: `${Math.min(54, width * 0.075)}px`,
      color: "#fff3ce",
      stroke: "#473456",
      strokeThickness: 8,
      fontStyle: "bold",
    }).setOrigin(0.5);
    this.add.text(width / 2, height * 0.43, "Uma aventura de plataforma", {
      fontFamily: "Courier New",
      fontSize: `${Math.min(20, width * 0.035)}px`,
      color: "#18233d",
    }).setOrigin(0.5);

    const button = this.add.text(width / 2, height * 0.62, "▶  JOGAR", {
      fontFamily: "Courier New",
      fontSize: "24px",
      color: "#18233d",
      backgroundColor: "#ffd34e",
      padding: { x: 22, y: 12 },
      fontStyle: "bold",
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });
    button.on("pointerover", () => button.setScale(1.06));
    button.on("pointerout", () => button.setScale(1));
    button.on("pointerdown", () => {
      audio.startMusic();
      gameState.reset();
      this.scene.start("LevelScene");
    });
    this.input.keyboard.once("keydown-ENTER", () => button.emit("pointerdown"));
  }
}
