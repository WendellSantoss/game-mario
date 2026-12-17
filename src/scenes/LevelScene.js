import { LEVELS } from "../data/levels.js";
import { gameState } from "../systems/GameState.js";
import { audio } from "../systems/Audio.js";
import { Player } from "../entities/Player.js";
import { Enemy } from "../entities/Enemy.js";

export class LevelScene extends Phaser.Scene {
  constructor() {
    super("LevelScene");
  }

  create() {
    this.level = LEVELS[gameState.levelIndex];
    this.transitioning = false;
    this.damageCooldown = 0;
    this.checkpointMarkers = [];
    this.cameras.main.setBackgroundColor("#81d8ed");
    this.physics.world.setBounds(0, 0, this.level.width, 540);
    this.cameras.main.setBounds(0, 0, this.level.width, 540);
    this.createTextures();
    this.drawBackground();
    this.platforms = this.physics.add.staticGroup();
    this.createPlatforms(this.level.platforms, 0x98613d);
    this.createPlatforms(this.level.pipes, 0x218b48);

    this.player = new Player(this, 90, 420);
    this.player.speed = this.level.speed;
    this.physics.add.collider(this.player, this.platforms);
    this.cameras.main.startFollow(this.player, true, 0.09, 0.09);
    this.cameras.main.setDeadzone(200, 100);

    this.enemies = this.physics.add.group();
    this.level.enemies.forEach((data) => {
      const enemy = new Enemy(this, data.x, 460, data.min, data.max, 85 + gameState.levelIndex * 12);
      this.enemies.add(enemy);
      this.physics.add.collider(enemy, this.platforms);
    });
    this.physics.add.overlap(this.player, this.enemies, this.handleEnemyCollision, undefined, this);

    this.coins = this.physics.add.staticGroup();
    this.level.coins.forEach(([x, y]) => {
      const coin = this.coins.create(x, y, "coin");
      coin.refreshBody();
    });
    this.physics.add.overlap(this.player, this.coins, this.collectCoin, undefined, this);

    this.hazards = this.physics.add.staticGroup();
    this.level.hazards.forEach((hazard) => {
      const lava = this.add.rectangle(hazard.x, hazard.y, hazard.width, hazard.height, 0xf05a36).setDepth(2);
      this.physics.add.existing(lava, true);
      this.hazards.add(lava);
    });
    this.physics.add.overlap(this.player, this.hazards, () => this.takeDamage(), undefined, this);

    this.checkpoints = this.physics.add.staticGroup();
    this.level.checkpoints.forEach((checkpoint) => {
      const marker = this.add.rectangle(checkpoint.x, checkpoint.y, 22, 60, 0xffd34e).setOrigin(0.5, 1).setDepth(3);
      this.physics.add.existing(marker, true);
      marker.activated = false;
      this.checkpoints.add(marker);
    });
    this.physics.add.overlap(this.player, this.checkpoints, this.activateCheckpoint, undefined, this);

    this.goal = this.add.rectangle(this.level.goal.x, this.level.goal.y, 26, 100, 0xfff3ce).setDepth(3);
    this.physics.add.existing(this.goal, true);
    this.physics.add.overlap(this.player, this.goal, this.completeLevel, undefined, this);

    this.hud = this.add.text(18, 14, "", {
      fontFamily: "Courier New",
      fontSize: "17px",
      color: "#ffffff",
      stroke: "#18233d",
      strokeThickness: 5,
      fontStyle: "bold",
    }).setScrollFactor(0).setDepth(20);
    this.updateHud();
    this.input.keyboard.on("keydown-P", this.pauseGame, this);
    this.events.once("shutdown", () => this.input.keyboard.off("keydown-P", this.pauseGame, this));
    this.add.text(18, 44, this.level.name, {
      fontFamily: "Courier New",
      fontSize: "13px",
      color: "#ffffff",
      stroke: "#18233d",
      strokeThickness: 4,
    }).setScrollFactor(0).setDepth(20);
  }

  createTextures() {
    const graphics = this.make.graphics({ x: 0, y: 0, add: false });
    graphics.fillStyle(0xffffff);
    graphics.fillRect(0, 0, 32, 32);
    graphics.lineStyle(2, 0x623e32);
    graphics.strokeRect(0, 0, 32, 32);
    graphics.lineBetween(0, 16, 32, 16);
    graphics.generateTexture("block", 32, 32);
    graphics.clear();
    graphics.fillStyle(0xffd34e);
    graphics.fillEllipse(12, 16, 16, 24);
    graphics.lineStyle(2, 0xfff3ce);
    graphics.strokeEllipse(12, 16, 16, 24);
    graphics.generateTexture("coin", 24, 32);
    graphics.destroy();
  }

  drawBackground() {
    for (let x = 70; x < this.level.width; x += 310) {
      this.add.circle(x, 90 + (x % 3) * 12, 38, 0xffffff, 0.8).setScrollFactor(0.35);
      this.add.circle(x + 35, 95 + (x % 3) * 12, 28, 0xffffff, 0.8).setScrollFactor(0.35);
      this.add.circle(x - 30, 101 + (x % 3) * 12, 25, 0xffffff, 0.8).setScrollFactor(0.35);
    }
    this.add.rectangle(this.level.width / 2, 530, this.level.width, 20, 0x55b957).setDepth(1);
  }

  createPlatforms(items, color) {
    items.forEach((item) => {
      const tile = this.platforms.create(item.x, item.y, "block");
      tile.setTint(color);
      tile.setDisplaySize(item.width, item.height);
      tile.refreshBody();
    });
  }

  collectCoin(_player, coin) {
    if (!coin.active) return;
    coin.disableBody(true, true);
    gameState.addScore(100);
    this.updateHud();
    audio.coin();
  }

  handleEnemyCollision(player, enemy) {
    if (!enemy.active || this.time.now < this.damageCooldown) return;
    const playerBottom = player.body.y + player.body.height;
    if (player.body.velocity.y > 0 && playerBottom - enemy.body.y < 24) {
      enemy.disableBody(true, true);
      player.setVelocityY(-330);
      gameState.addScore(200);
      this.updateHud();
      audio.stomp();
    } else {
      this.takeDamage();
    }
  }

  activateCheckpoint(_player, marker) {
    if (marker.activated) return;
    marker.activated = true;
    marker.setFillStyle(0x55b957);
    gameState.setCheckpoint(marker.x, marker.y - 36);
    this.updateHud();
  }

  takeDamage() {
    if (this.time.now < this.damageCooldown || this.transitioning) return;
    this.damageCooldown = this.time.now + 1300;
    const alive = gameState.loseLife();
    this.updateHud();
    if (!alive) {
      this.transitioning = true;
      this.scene.start("EndScene", { won: false });
      return;
    }
    this.player.setPosition(gameState.checkpoint.x, gameState.checkpoint.y);
    this.player.setVelocity(0, 0);
    this.player.invulnerableUntil = this.time.now + 1300;
  }

  completeLevel() {
    if (this.transitioning) return;
    this.transitioning = true;
    if (gameState.completeLevel()) {
      this.scene.restart();
    } else {
      this.scene.start("EndScene", { won: true });
    }
  }

  pauseGame() {
    if (this.scene.isActive("PauseScene") || this.transitioning) return;
    this.scene.launch("PauseScene");
    this.scene.pause();
  }

  updateHud() {
    if (this.hud) {
      this.hud.setText(`FASE ${gameState.levelIndex + 1}/${LEVELS.length}   ♥ ${gameState.lives}   ★ ${gameState.score}   ◉ ${gameState.checkpoint.x > 90 ? "CHECKPOINT" : ""}`);
    }
  }

  update(time) {
    if (this.player && this.player.active && !this.transitioning) {
      this.player.update(time);
      this.enemies.children.iterate((enemy) => enemy?.active && enemy.update());
      if (this.player.y > 610) this.takeDamage();
    }
  }
}
