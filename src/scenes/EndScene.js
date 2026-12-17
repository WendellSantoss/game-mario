import { gameState } from "../systems/GameState.js";
import { audio } from "../systems/Audio.js";

export class EndScene extends Phaser.Scene {
  constructor() {
    super("EndScene");
  }

  init(data) {
    this.won = data.won;
  }

  create() {
    const { width, height } = this.scale;
    this.cameras.main.setBackgroundColor(this.won ? "#55b957" : "#18233d");
    this.add.text(width / 2, height * 0.3, this.won ? "VOCÊ VENCEU!" : "FIM DE JOGO", {
      fontFamily: "Courier New",
      fontSize: `${Math.min(44, width * 0.07)}px`,
      color: "#fff3ce",
      fontStyle: "bold",
    }).setOrigin(0.5);
    this.add.text(width / 2, height * 0.44, `Pontuação: ${gameState.score}`, {
      fontFamily: "Courier New",
      fontSize: "20px",
      color: "#ffffff",
    }).setOrigin(0.5);
    const button = this.add.text(width / 2, height * 0.62, "VOLTAR AO MENU", {
      fontFamily: "Courier New",
      fontSize: "20px",
      color: "#18233d",
      backgroundColor: "#ffd34e",
      padding: { x: 18, y: 10 },
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });
    button.on("pointerdown", () => {
      audio.startMusic();
      this.scene.start("MenuScene");
    });
    this.input.keyboard.once("keydown-ENTER", () => button.emit("pointerdown"));
  }
}
