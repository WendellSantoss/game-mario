export class Enemy extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y, min, max, speed) {
    super(scene, x, y, "enemy");
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.setDepth(4);
    this.setCollideWorldBounds(true);
    this.body.setSize(28, 22);
    this.minX = min;
    this.maxX = max;
    this.speed = speed;
    this.direction = 1;
  }

  update() {
    if (this.x <= this.minX) this.direction = 1;
    if (this.x >= this.maxX) this.direction = -1;
    this.setVelocityX(this.speed * this.direction);
    this.setFlipX(this.direction < 0);
  }
}
