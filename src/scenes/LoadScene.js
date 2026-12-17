export class LoadScene extends Phaser.Scene {
  constructor() {
    super("LoadScene");
  }

  preload() {
    const { width, height } = this.scale;
    this.add.rectangle(width / 2, height / 2, width, height, 0x18233d);
    this.add.text(width / 2, height / 2 - 54, "REINO PIXEL", {
      fontFamily: "Courier New",
      fontSize: "36px",
      color: "#fff3ce",
      fontStyle: "bold",
    }).setOrigin(0.5);
    const bar = this.add.rectangle(width / 2, height / 2 + 14, 4, 14, 0xffd34e).setOrigin(0, 0.5);
    this.load.on("progress", (value) => {
      bar.width = Math.max(4, (width - 100) * value);
    });

    this.load.svg("hero-idle", "./assets/hero-idle.svg", { width: 32, height: 40 });
    this.load.svg("hero-run", "./assets/hero-run.svg", { width: 32, height: 40 });
    this.load.svg("hero-jump", "./assets/hero-jump.svg", { width: 32, height: 40 });
    this.load.svg("enemy", "./assets/enemy.svg", { width: 36, height: 32 });
    this.load.on("complete", () => this.scene.start("MenuScene"));
  }
}
