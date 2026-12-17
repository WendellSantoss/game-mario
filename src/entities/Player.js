export class Player extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) {
    super(scene, x, y, "hero-idle");
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.setDepth(5);
    this.setCollideWorldBounds(true);
    this.body.setSize(20, 32);
    this.body.setOffset(6, 8);
    this.cursors = scene.input.keyboard.createCursorKeys();
    this.keys = scene.input.keyboard.addKeys("A,D,W,SPACE,SHIFT");
    this.speed = 250;
    this.jumpSpeed = 520;
    this.facing = 1;
    this.invulnerableUntil = 0;
  }

  update(time) {
    const left = this.cursors.left.isDown || this.keys.A.isDown;
    const right = this.cursors.right.isDown || this.keys.D.isDown;
    const sprinting = this.keys.SHIFT.isDown;
    const speed = this.speed * (sprinting ? 1.45 : 1);

    if (left === right) {
      this.setVelocityX(0);
    } else {
      this.setVelocityX(left ? -speed : speed);
      this.facing = left ? -1 : 1;
    }

    const jumpPressed = Phaser.Input.Keyboard.JustDown(this.cursors.up)
      || Phaser.Input.Keyboard.JustDown(this.keys.W)
      || Phaser.Input.Keyboard.JustDown(this.keys.SPACE);
    if (jumpPressed && (this.body.blocked.down || this.body.touching.down)) {
      this.setVelocityY(-this.jumpSpeed);
    }

    this.setFlipX(this.facing < 0);
    if (!this.body.blocked.down && !this.body.touching.down) {
      this.setTexture("hero-jump");
    } else if (this.body.velocity.x !== 0) {
      this.setTexture("hero-run");
    } else {
      this.setTexture("hero-idle");
    }

    if (time < this.invulnerableUntil) {
      this.setAlpha(Math.floor(time / 100) % 2 ? 0.35 : 1);
    } else {
      this.setAlpha(1);
    }
  }
}
