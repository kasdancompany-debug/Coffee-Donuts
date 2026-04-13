import Phaser from 'phaser';
import { FoodMemoryPalette } from '../art/artDirection';
import { SceneKey, RegistryKey, Depth } from '../config/constants';

const WARM = {
  upper: FoodMemoryPalette.upper,
  lower: FoodMemoryPalette.lower,
  floorBand: FoodMemoryPalette.floorBand,
  vignette: FoodMemoryPalette.vignette,
  text: '#f5e6d8',
  subtext: '#d4b8a8',
};

const WALK = new Phaser.Geom.Rectangle(220, 160, 360, 200);
const STROLL_SPEED = 0.065;

/**
 * Intimate warm interlude — soft atmosphere, one line, slow walk (no shared physics body).
 */
export class SceneFoodMemory extends Phaser.Scene {
  private stroll?: Phaser.GameObjects.Sprite;
  private keys?: {
    up: Phaser.Input.Keyboard.Key;
    down: Phaser.Input.Keyboard.Key;
    left: Phaser.Input.Keyboard.Key;
    right: Phaser.Input.Keyboard.Key;
  };
  private exitKey?: Phaser.Input.Keyboard.Key;
  private specks: Phaser.GameObjects.Arc[] = [];

  constructor() {
    super(SceneKey.FoodMemory);
  }

  create(): void {
    const w = this.scale.width;
    const h = this.scale.height;

    this.add.rectangle(w / 2, h * 0.28, w, h * 0.56, WARM.upper).setDepth(Depth.memoryBg);
    this.add.rectangle(w / 2, h * 0.72, w, h * 0.56, WARM.lower).setDepth(Depth.memoryBg);
    this.add.rectangle(w / 2, h * 0.88, w, h * 0.28, WARM.floorBand).setDepth(Depth.memoryBg);

    this.createFloatingSpecks(w, h);
    this.createEdgeVignette(w, h);

    this.add
      .text(w / 2, h * 0.38, 'Food brings people together.', {
        fontFamily: 'Georgia, serif',
        fontSize: '26px',
        color: WARM.text,
        align: 'center',
        fontStyle: 'italic',
      })
      .setOrigin(0.5)
      .setAlpha(0.94)
      .setDepth(Depth.memoryText)
      .setShadow(0, 3, '#2a1810', 6, true, true);

    this.add
      .text(
        w / 2,
        h * 0.52,
        'Take a slow breath. Walk if you like.\nPress E when you’re ready to return.',
        {
          fontFamily: 'Georgia, serif',
          fontSize: '14px',
          color: WARM.subtext,
          align: 'center',
          lineSpacing: 6,
        }
      )
      .setOrigin(0.5)
      .setDepth(Depth.memoryText);

    const zone = this.add.graphics();
    zone.fillStyle(0xc9a87c, 0.1);
    zone.fillRoundedRect(WALK.x, WALK.y, WALK.width, WALK.height, 20);
    zone.lineStyle(1, 0xe8d4bf, 0.28);
    zone.strokeRoundedRect(WALK.x, WALK.y, WALK.width, WALK.height, 20);
    zone.setDepth(Depth.memoryAtmosphere);

    const texKey = 'memory_stroll';
    if (!this.textures.exists(texKey)) {
      const g = this.make.graphics({ x: 0, y: 0 });
      g.fillStyle(0x8fbc8f, 0.9);
      g.fillRoundedRect(0, 0, 22, 22, 6);
      g.lineStyle(2, 0x4a6b4a, 0.6);
      g.strokeRoundedRect(0, 0, 22, 22, 6);
      g.generateTexture(texKey, 22, 22);
      g.destroy();
    }

    this.stroll = this.add
      .sprite(w / 2, WALK.y + WALK.height / 2, texKey)
      .setDepth(Depth.memoryPlayer)
      .setAlpha(0.88);

    const kb = this.input.keyboard;
    if (kb) {
      this.keys = {
        up: kb.addKey(Phaser.Input.Keyboard.KeyCodes.W),
        down: kb.addKey(Phaser.Input.Keyboard.KeyCodes.S),
        left: kb.addKey(Phaser.Input.Keyboard.KeyCodes.A),
        right: kb.addKey(Phaser.Input.Keyboard.KeyCodes.D),
      };
      this.exitKey = kb.addKey(Phaser.Input.Keyboard.KeyCodes.E);
    }

    this.cameras.main.fadeIn(1100, 55, 38, 32);

    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.specks.forEach((s) => s.destroy());
      this.specks = [];
      this.keys?.up.destroy();
      this.keys?.down.destroy();
      this.keys?.left.destroy();
      this.keys?.right.destroy();
      this.exitKey?.destroy();
      this.stroll?.destroy();
    });
  }

  private createFloatingSpecks(w: number, h: number): void {
    for (let i = 0; i < 36; i++) {
      const x = Phaser.Math.Between(20, w - 20);
      const y = Phaser.Math.Between(20, h - 20);
      const r = Phaser.Math.Between(2, 5);
      const alpha = Phaser.Math.FloatBetween(0.08, 0.22);
      const c = this.add.circle(x, y, r, FoodMemoryPalette.speck, alpha).setDepth(Depth.memoryAtmosphere);
      this.specks.push(c);
      this.tweens.add({
        targets: c,
        y: y - Phaser.Math.Between(40, 100),
        duration: Phaser.Math.Between(7000, 14000),
        ease: 'Sine.easeInOut',
        yoyo: true,
        repeat: -1,
      });
      this.tweens.add({
        targets: c,
        x: x + Phaser.Math.Between(-25, 25),
        duration: Phaser.Math.Between(5000, 10000),
        ease: 'Sine.easeInOut',
        yoyo: true,
        repeat: -1,
      });
    }
  }

  private createEdgeVignette(w: number, h: number): void {
    const g = this.add.graphics().setDepth(Depth.memoryText + 3);
    const a = 0.42;
    g.fillStyle(WARM.vignette, a);
    g.fillRect(0, 0, w, 72);
    g.fillRect(0, h - 72, w, 72);
    g.fillRect(0, 0, 72, h);
    g.fillRect(w - 72, 0, 72, h);
    g.fillStyle(WARM.vignette, a * 0.5);
    g.fillRect(0, 0, w, 36);
    g.fillRect(0, h - 36, w, 36);
    g.fillRect(0, 0, 36, h);
    g.fillRect(w - 36, 0, 36, h);
  }

  update(): void {
    const delta = this.game.loop.delta;
    const s = this.stroll;
    const k = this.keys;
    if (s && k) {
      let vx = 0;
      let vy = 0;
      if (k.left.isDown) vx -= 1;
      if (k.right.isDown) vx += 1;
      if (k.up.isDown) vy -= 1;
      if (k.down.isDown) vy += 1;
      if (vx !== 0 && vy !== 0) {
        vx *= 0.7071;
        vy *= 0.7071;
      }
      s.x += vx * STROLL_SPEED * delta;
      s.y += vy * STROLL_SPEED * delta;
      s.x = Phaser.Math.Clamp(s.x, WALK.x + 12, WALK.right - 12);
      s.y = Phaser.Math.Clamp(s.y, WALK.y + 12, WALK.bottom - 12);
    }

    if (this.exitKey && Phaser.Input.Keyboard.JustDown(this.exitKey)) {
      this.beginReturnToCafe();
    }
  }

  private beginReturnToCafe(): void {
    this.exitKey = undefined;
    this.keys = undefined;
    this.cameras.main.fadeOut(850, 42, 26, 18, (_cam: Phaser.Cameras.Scene2D.Camera, progress: number) => {
      if (progress < 1) return;
      this.registry.set(RegistryKey.pendingReturnFromFoodMemory, true);
      this.scene.resume(SceneKey.CafeDay1);
      this.scene.stop(SceneKey.FoodMemory);
    });
  }
}
