export class CollisionSystem {
  constructor(scene) {
    this.scene = scene;
  }

  register({ player, platforms, enemies, coins, hazards, checkpoints, goal }) {
    const scene = this.scene;
    scene.physics.add.collider(player, platforms);
    scene.physics.add.collider(enemies, platforms);
    scene.physics.add.overlap(player, enemies, scene.handleEnemyCollision, undefined, scene);
    scene.physics.add.overlap(player, coins, scene.collectCoin, undefined, scene);
    scene.physics.add.overlap(player, hazards, () => scene.takeDamage());
    scene.physics.add.overlap(player, checkpoints, scene.activateCheckpoint, undefined, scene);
    scene.physics.add.overlap(player, goal, scene.completeLevel, undefined, scene);
  }
}
