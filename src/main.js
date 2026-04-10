// ============================================================
//  MAIN — khởi tạo Phaser game
// ============================================================
const game = new Phaser.Game({
  // Tự focus canvas khi load xong — fix lỗi phím không phản hồi
  autoFocus: true,
  type: Phaser.AUTO,

  width:  CONFIG.WIDTH,
  height: CONFIG.HEIGHT,

  backgroundColor: '#111133',

  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 0 },   // gravity xử lý per-body trong Fighter
      debug:   false,       // đổi thành true để xem hitbox
    },
  },

  scale: {
    mode:       Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },

  scene: [
    BootScene,
    MenuScene,
    CharSelectScene,
    GameScene,
    ResultScene,
  ],
});
