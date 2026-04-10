// ============================================================
//  INPUT HANDLER — quản lý phím cho 2 player độc lập
//
//  Player 1: WASD di chuyển | G đấm | H đá | J special | S đỡ
//  Player 2: Arrow keys      | U đấm | I đá | O special | ↓ đỡ
//            (hoặc Numpad 1 / 2 / 3 cho đấm/đá/special)
// ============================================================
class InputHandler {
  constructor(scene) {
    this.keys = scene.input.keyboard.addKeys({
      // --- Player 1 ---
      p1Left:    Phaser.Input.Keyboard.KeyCodes.A,
      p1Right:   Phaser.Input.Keyboard.KeyCodes.D,
      p1Jump:    Phaser.Input.Keyboard.KeyCodes.W,
      p1Block:   Phaser.Input.Keyboard.KeyCodes.S,
      p1Punch:   Phaser.Input.Keyboard.KeyCodes.G,
      p1Kick:    Phaser.Input.Keyboard.KeyCodes.H,
      p1Special: Phaser.Input.Keyboard.KeyCodes.J,

      // --- Player 2 ---
      p2Left:    Phaser.Input.Keyboard.KeyCodes.LEFT,
      p2Right:   Phaser.Input.Keyboard.KeyCodes.RIGHT,
      p2Jump:    Phaser.Input.Keyboard.KeyCodes.UP,
      p2Block:   Phaser.Input.Keyboard.KeyCodes.DOWN,

      // Numpad hoặc U/I/O
      p2Punch:   Phaser.Input.Keyboard.KeyCodes.NUMPAD_ONE,
      p2Kick:    Phaser.Input.Keyboard.KeyCodes.NUMPAD_TWO,
      p2Special: Phaser.Input.Keyboard.KeyCodes.NUMPAD_THREE,
      p2PunchAlt:   Phaser.Input.Keyboard.KeyCodes.U,
      p2KickAlt:    Phaser.Input.Keyboard.KeyCodes.I,
      p2SpecialAlt: Phaser.Input.Keyboard.KeyCodes.O,
    });
  }

  _just(key) {
    return Phaser.Input.Keyboard.JustDown(key);
  }

  getP1() {
    return {
      left:    this.keys.p1Left.isDown,
      right:   this.keys.p1Right.isDown,
      jump:    this._just(this.keys.p1Jump),
      block:   this.keys.p1Block.isDown,
      punch:   this._just(this.keys.p1Punch),
      kick:    this._just(this.keys.p1Kick),
      special: this._just(this.keys.p1Special),
    };
  }

  getP2() {
    return {
      left:    this.keys.p2Left.isDown,
      right:   this.keys.p2Right.isDown,
      jump:    this._just(this.keys.p2Jump),
      block:   this.keys.p2Block.isDown,
      punch:   this._just(this.keys.p2Punch)   || this._just(this.keys.p2PunchAlt),
      kick:    this._just(this.keys.p2Kick)    || this._just(this.keys.p2KickAlt),
      special: this._just(this.keys.p2Special) || this._just(this.keys.p2SpecialAlt),
    };
  }
}
