import Phaser from 'phaser';
import { PlaceholderTextureKey, PLACEHOLDER_CONTRACT } from '../art/artDirection';
import { registerPlaceholderTextures } from '../art/placeholderTextures';
import { Depth } from '../config/constants';
import type { PlayerFacing, PlayerMovementState } from '../types/player';

const DEFAULT_MAX_SPEED = 92;
const DEFAULT_ACCEL = 1180;
const DEFAULT_FRICTION = 820;
const DEFAULT_INTERACTION_OFFSET = 30;
const SPEED_EPSILON = 6;
const FACING_AXIS_EPS = 0.001;
const IDLE_BOB_PX = 2.4;
const BOB_SPEED = 0.0042;

export interface PlayerControllerConfig {
  bounds: Phaser.Geom.Rectangle;
  startX: number;
  startY: number;
  /** Pixels per second — kept modest for a calm café pace */
  maxSpeed?: number;
  /** How quickly velocity approaches the input target (higher = snappier) */
  acceleration?: number;
  /** How quickly velocity bleeds toward zero with no input */
  friction?: number;
  /** Distance in front of the sprite used for interaction checks */
  interactionOffset?: number;
  initialFacing?: PlayerFacing;
}

/**
 * Cozy top-down movement: smoothed acceleration, 4-way facing, forward interaction probe.
 * Uses an invisible physics carrier + a layered visual (ground shadow + avatar) for bobbing
 * without fighting the Arcade body. Swap `sprite`’s texture when real art lands.
 */
export class PlayerController {
  /** Invisible — drives physics & interaction position */
  readonly physicsBody: Phaser.Physics.Arcade.Sprite;
  /** Shadow + character; follows `physicsBody` */
  readonly visualRoot: Phaser.GameObjects.Container;
  /** Visible Li Hua — bob + flip applied here */
  readonly sprite: Phaser.GameObjects.Sprite;

  readonly events: Phaser.Events.EventEmitter;

  /** Missing in some embedded browsers — movement still works if absent. */
  private readonly keys?: {
    up: Phaser.Input.Keyboard.Key;
    down: Phaser.Input.Keyboard.Key;
    left: Phaser.Input.Keyboard.Key;
    right: Phaser.Input.Keyboard.Key;
  };

  private readonly maxSpeed: number;
  private readonly acceleration: number;
  private readonly friction: number;
  private readonly interactionOffset: number;

  private facing: PlayerFacing;
  private movementState: PlayerMovementState = 'idle';
  private inputBlocked = false;
  private bobPhase = 0;

  constructor(scene: Phaser.Scene, config: PlayerControllerConfig) {
    this.events = new Phaser.Events.EventEmitter();
    this.maxSpeed = config.maxSpeed ?? DEFAULT_MAX_SPEED;
    this.acceleration = config.acceleration ?? DEFAULT_ACCEL;
    this.friction = config.friction ?? DEFAULT_FRICTION;
    this.interactionOffset = config.interactionOffset ?? DEFAULT_INTERACTION_OFFSET;
    this.facing = config.initialFacing ?? 'down';

    const textureKey = PlaceholderTextureKey.player;
    const pc = PLACEHOLDER_CONTRACT.player;
    if (!scene.textures.exists(textureKey)) {
      registerPlaceholderTextures(scene);
    }

    this.physicsBody = scene.physics.add.sprite(config.startX, config.startY, textureKey);
    this.physicsBody.setAlpha(0);
    this.physicsBody.setCollideWorldBounds(false);

    const body = this.physicsBody.body as Phaser.Physics.Arcade.Body;
    body.setSize(pc.body.w, pc.body.h);
    body.setOffset(pc.body.ox, pc.body.oy);
    body.setDrag(0, 0);
    body.setMaxVelocity(this.maxSpeed * 1.05, this.maxSpeed * 1.05);

    const ground = scene.add
      .ellipse(0, 13, 30, 9, 0x1a1410, 0.2)
      .setStrokeStyle(1, 0x2a2118, 0.22);
    this.sprite = scene.add.sprite(0, 0, textureKey);
    this.sprite.setOrigin(0.5, 0.5);

    this.visualRoot = scene.add.container(config.startX, config.startY, [ground, this.sprite]);
    this.visualRoot.setDepth(Depth.player);

    const kb = scene.input.keyboard;
    if (kb) {
      this.keys = {
        up: kb.addKey(Phaser.Input.Keyboard.KeyCodes.W),
        down: kb.addKey(Phaser.Input.Keyboard.KeyCodes.S),
        left: kb.addKey(Phaser.Input.Keyboard.KeyCodes.A),
        right: kb.addKey(Phaser.Input.Keyboard.KeyCodes.D),
      };
    }
  }

  getFacing(): PlayerFacing {
    return this.facing;
  }

  getMovementState(): PlayerMovementState {
    return this.movementState;
  }

  /** World point used for “in front of player” interaction checks */
  getInteractionProbe(): { x: number; y: number } {
    const cx = this.physicsBody.x;
    const cy = this.physicsBody.y;
    const d = this.interactionOffset;
    switch (this.facing) {
      case 'up':
        return { x: cx, y: cy - d };
      case 'down':
        return { x: cx, y: cy + d };
      case 'left':
        return { x: cx - d, y: cy };
      case 'right':
        return { x: cx + d, y: cy };
    }
  }

  /** Stops movement immediately (menus, dialogue) */
  setInputBlocked(blocked: boolean): void {
    this.inputBlocked = blocked;
    if (blocked) {
      const body = this.physicsBody.body as Phaser.Physics.Arcade.Body;
      body.setVelocity(0, 0);
      this.setMovementStateIfChanged('idle');
    }
  }

  update(deltaMs: number, options?: { skipInput?: boolean }): void {
    const skip = this.inputBlocked || options?.skipInput;
    const dt = Math.min(deltaMs / 1000, 0.05);

    let ix = 0;
    let iy = 0;
    if (!skip && this.keys) {
      if (this.keys.left.isDown) ix -= 1;
      if (this.keys.right.isDown) ix += 1;
      if (this.keys.up.isDown) iy -= 1;
      if (this.keys.down.isDown) iy += 1;
    }

    const len = Math.hypot(ix, iy);
    if (len > 0) {
      ix /= len;
      iy /= len;
    }

    if (!skip && len > 0) {
      this.updateFacingFromInput(ix, iy);
    }

    const targetVx = ix * this.maxSpeed;
    const targetVy = iy * this.maxSpeed;

    const body = this.physicsBody.body as Phaser.Physics.Arcade.Body;
    let vx = body.velocity.x;
    let vy = body.velocity.y;

    const rate = len > 0 ? this.acceleration : this.friction;
    const k = 1 - Math.exp(-rate * dt);
    vx = Phaser.Math.Linear(vx, targetVx, k);
    vy = Phaser.Math.Linear(vy, targetVy, k);

    if (len === 0 && Math.abs(vx) < 0.05 && Math.abs(vy) < 0.05) {
      vx = 0;
      vy = 0;
    }

    body.setVelocity(vx, vy);

    const speed = Math.hypot(vx, vy);
    const wantsMoving = len > 0 || speed > SPEED_EPSILON;
    this.setMovementStateIfChanged(wantsMoving ? 'moving' : 'idle');

    this.visualRoot.setPosition(this.physicsBody.x, this.physicsBody.y);

    if (this.movementState === 'idle') {
      this.bobPhase += deltaMs * BOB_SPEED;
      this.sprite.setY(Math.sin(this.bobPhase) * IDLE_BOB_PX);
    } else {
      this.sprite.setY(Phaser.Math.Linear(this.sprite.y, 0, 1 - Math.exp(-14 * dt)));
    }
  }

  clampToBounds(bounds: Phaser.Geom.Rectangle): void {
    const half = 11;
    this.physicsBody.x = Phaser.Math.Clamp(this.physicsBody.x, bounds.x + half, bounds.right - half);
    this.physicsBody.y = Phaser.Math.Clamp(this.physicsBody.y, bounds.y + half, bounds.bottom - half);
  }

  /**
   * Keeps the visual layer synced and idle bob active when `update` is skipped (e.g. dialogue).
   */
  advancePresentation(deltaMs: number): void {
    this.visualRoot.setPosition(this.physicsBody.x, this.physicsBody.y);
    if (this.movementState === 'idle') {
      this.bobPhase += deltaMs * BOB_SPEED;
      this.sprite.setY(Math.sin(this.bobPhase) * IDLE_BOB_PX);
    }
  }

  destroy(): void {
    this.events.removeAllListeners();
    this.physicsBody.destroy();
    this.visualRoot.destroy(true);
  }

  private updateFacingFromInput(ix: number, iy: number): void {
    if (Math.abs(ix) < FACING_AXIS_EPS && Math.abs(iy) < FACING_AXIS_EPS) {
      return;
    }
    let next: PlayerFacing;
    if (Math.abs(ix) >= Math.abs(iy)) {
      next = ix > 0 ? 'right' : 'left';
    } else {
      next = iy < 0 ? 'up' : 'down';
    }
    if (next !== this.facing) {
      const prev = this.facing;
      this.facing = next;
      if (next === 'left') {
        this.sprite.setFlipX(true);
      } else if (next === 'right') {
        this.sprite.setFlipX(false);
      }
      this.events.emit('facing-changed', { previous: prev, current: next });
    }
  }

  private setMovementStateIfChanged(next: PlayerMovementState): void {
    if (next === this.movementState) return;
    const prev = this.movementState;
    this.movementState = next;
    this.events.emit('state-changed', { previous: prev, current: next });
  }
}
