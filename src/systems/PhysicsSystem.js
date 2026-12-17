export function configurePhysicsWorld(scene, width) {
  scene.physics.world.setBounds(0, 0, width, 700);
  scene.cameras.main.setBounds(0, 0, width, 540);
}
