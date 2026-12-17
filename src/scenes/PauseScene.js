export class PauseScene extends Phaser.Scene {
  constructor() {
    super("PauseScene");
  }

  create() {
    const { width, height } = this.scale;
    this.add.rectangle(width / 2, height / 2, width, height, 0x10182b, 0.75);
    this.add.text(width / 2, height * 0.4, "PAUSADO", {
      fontFamily: "Courier New",
      fontSize: "40px",
      color: "#fff3ce",
      fontStyle: "bold",
    }).setOrigin(0.5);
    const resume = this.add.text(width / 2, height * 0.56, "CONTINUAR", {
      fontFamily: "Courier New",
      fontSize: "22px",
      color: "#18233d",
      backgroundColor: "#ffd34e",
      padding: { x: 18, y: 10 },
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });
    resume.on("pointerdown", () => {
      this.scene.resume("LevelScene");
      this.scene.stop();
    });
    this.input.keyboard.once("keydown-P", () => resume.emit("pointerdown"));
    this.input.keyboard.once("keydown-ESC", () => resume.emit("pointerdown"));
  }
}
