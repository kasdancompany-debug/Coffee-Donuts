import Phaser from 'phaser';
import type {
  CustomerDefinition,
  CustomerMood,
  CustomerReaction,
  QueuedCustomer,
} from '../types/customer';
import { PlaceholderTextureKey } from '../art/artDirection';
import { registerPlaceholderTextures } from '../art/placeholderTextures';
import { CUSTOMER_LAYOUT } from '../config/customerLayout';
import { Depth } from '../config/constants';
import { Fonts, NarrativeTheme, drawPaperPanel, drawSoftPanelShadow } from '../ui/narrativeTheme';
import { CozyPalette, CozyTypography } from '../ui/visualTheme';

const REACTION_LABEL: Record<CustomerReaction, string> = {
  happy: '♥ Thank you!',
  neutral: 'Thanks.',
  unhappy: '…Okay.',
};

const REACTION_COLOR: Record<CustomerReaction, string> = {
  happy: '#3d6b4f',
  neutral: '#7a6a4a',
  unhappy: '#8b5a4a',
};

function computeReaction(mood: CustomerMood, kindWord: boolean): CustomerReaction {
  if (kindWord) return 'happy';
  if (mood === 'calm') return 'happy';
  if (mood === 'neutral') return 'neutral';
  return 'unhappy';
}

function formatCustomerNameLine(c: QueuedCustomer): string {
  if (c.state === 'queued') {
    if (c.slotIndex === 1) return `②  ${c.displayName}`;
    if (c.slotIndex === 2) return `③  ${c.displayName}`;
  }
  return c.displayName;
}

function applyMoodGlyph(g: Phaser.GameObjects.Graphics, mood: CustomerMood): void {
  g.clear();
  switch (mood) {
    case 'calm':
      g.fillStyle(0x5a8f6a, 0.95);
      g.fillRoundedRect(-5, -5, 10, 10, 3);
      g.fillStyle(0xe8f4ea, 0.85);
      g.fillCircle(0, -1, 2);
      break;
    case 'neutral':
      g.fillStyle(0x9a8b78, 0.92);
      g.fillRect(-6, -2, 12, 3);
      break;
    case 'anxious':
      g.fillStyle(0xd4a574, 0.95);
      g.fillTriangle(-5, 4, 0, -5, 5, 4);
      g.fillStyle(0x8b5a3a, 0.5);
      g.fillCircle(0, 1, 1.5);
      break;
    default:
      break;
  }
}

function layoutNamePlate(plate: Phaser.GameObjects.Graphics, textWidth: number): void {
  const pad = 16;
  const hw = Math.min(58, Math.max(36, (textWidth + pad) / 2));
  plate.clear();
  plate.fillStyle(0xf8f2ea, 0.96);
  plate.fillRoundedRect(-hw, 0, hw * 2, 22, 9);
  plate.lineStyle(1.25, 0xa89078, 0.55);
  plate.strokeRoundedRect(-hw, 0, hw * 2, 22, 9);
  plate.lineStyle(1, 0xffffff, 0.28);
  plate.strokeRoundedRect(-hw + 1, 1, hw * 2 - 2, 20, 8);
}

export interface CustomerVisualParts {
  ground: Phaser.GameObjects.Ellipse;
  avatar: Phaser.GameObjects.Sprite;
  moodG: Phaser.GameObjects.Graphics;
  bubble: Phaser.GameObjects.Container;
  namePlate: Phaser.GameObjects.Graphics;
  nameText: Phaser.GameObjects.Text;
  reaction: Phaser.GameObjects.Text;
}

/**
 * Queue lifecycle: staggered entry, readable name plates, mood chips, idle bob,
 * and short reactions after serving.
 */
export class CustomerManager {
  private customers: QueuedCustomer[];
  private readonly sprites = new Map<string, Phaser.GameObjects.Container>();
  private readonly bobPhases = new Map<string, number>();

  constructor(
    private readonly scene: Phaser.Scene,
    definitions: CustomerDefinition[]
  ) {
    this.customers = definitions.map((d, i) => ({
      ...d,
      state: 'approaching' as const,
      spawnPhase: 'pending' as const,
      slotIndex: i,
      x: CUSTOMER_LAYOUT.entrance.x - i * 6,
      y: CUSTOMER_LAYOUT.entrance.y,
      reaction: null,
    }));
  }

  get all(): readonly QueuedCustomer[] {
    return this.customers;
  }

  get atCounter(): QueuedCustomer | undefined {
    return this.customers.find((c) => c.state === 'at_counter' && c.spawnPhase === 'idle');
  }

  get servedCount(): number {
    return this.customers.filter((c) => c.state === 'served').length;
  }

  hasPendingCustomers(): boolean {
    return this.customers.some((c) => c.state !== 'served');
  }

  /** Subtle idle motion — call from the café scene `update` loop */
  tickVisualAnimation(deltaMs: number): void {
    for (const c of this.customers) {
      if (c.state === 'served') continue;
      const cont = this.sprites.get(c.id);
      if (!cont) continue;
      const parts = cont.getData('parts') as CustomerVisualParts | undefined;
      if (!parts?.avatar) continue;

      if (c.spawnPhase !== 'idle') {
        parts.avatar.setY(Phaser.Math.Linear(parts.avatar.y, 0, 0.35));
        continue;
      }

      let ph = this.bobPhases.get(c.id) ?? Phaser.Math.FloatBetween(0, Math.PI * 2);
      ph += deltaMs * 0.0038;
      this.bobPhases.set(c.id, ph);
      parts.avatar.setY(Math.sin(ph) * 1.7);
    }
  }

  startArrivalSequence(): void {
    const order = this.lineOrder();
    order.forEach((c, slotIndex) => {
      this.scene.time.delayedCall(350 + slotIndex * 2000, () => this.walkCustomerToLineSlot(c, slotIndex));
    });
  }

  private lineOrder(): QueuedCustomer[] {
    return this.customers.filter((c) => c.state !== 'served');
  }

  private walkCustomerToLineSlot(c: QueuedCustomer, slotIndex: number): void {
    if (c.state === 'served') return;
    const cont = this.ensureSprite(c);
    const tx = CUSTOMER_LAYOUT.slotX(slotIndex);
    const ty = CUSTOMER_LAYOUT.queueY;
    c.spawnPhase = 'walking';
    c.slotIndex = slotIndex;

    this.scene.tweens.add({
      targets: cont,
      x: tx,
      y: ty,
      duration: CUSTOMER_LAYOUT.walkInDuration,
      ease: 'Sine.easeOut',
      onUpdate: () => {
        c.x = cont.x;
        c.y = cont.y;
      },
      onComplete: () => {
        c.x = tx;
        c.y = ty;
        c.spawnPhase = 'idle';
        c.state = slotIndex === 0 ? 'at_counter' : 'queued';
        this.syncVisuals();
      },
    });
  }

  private ensureSprite(c: QueuedCustomer): Phaser.GameObjects.Container {
    let container = this.sprites.get(c.id);
    if (!container) {
      container = this.createCustomerVisual(c);
      this.sprites.set(c.id, container);
    }
    container.setVisible(true);
    container.setPosition(c.x, c.y);
    return container;
  }

  processServe(kindWord: boolean, onDone: (customerId: string, reaction: CustomerReaction) => void): void {
    const c = this.atCounter;
    if (!c) return;

    const reaction = computeReaction(c.mood, kindWord);
    c.reaction = reaction;
    this.syncVisuals();

    const cont = this.sprites.get(c.id);
    this.scene.time.delayedCall(1100, () => {
      if (cont) {
        this.scene.tweens.add({
          targets: cont,
          alpha: 0,
          y: cont.y - 36,
          duration: CUSTOMER_LAYOUT.exitDuration,
          ease: 'Sine.easeIn',
          onComplete: () => {
            cont.setAlpha(1);
            this.finishServeAdvance(c, reaction, onDone);
          },
        });
      } else {
        this.finishServeAdvance(c, reaction, onDone);
      }
    });
  }

  private finishServeAdvance(
    served: QueuedCustomer,
    reaction: CustomerReaction,
    onDone: (id: string, reaction: CustomerReaction) => void
  ): void {
    served.state = 'served';
    served.reaction = null;

    const inLine = this.customers.filter((c) => c.state !== 'served' && c.spawnPhase === 'idle');
    inLine.forEach((c, i) => {
      c.state = i === 0 ? 'at_counter' : 'queued';
      c.slotIndex = i;
    });

    this.shiftVisualsToSlots();
    onDone(served.id, reaction);
  }

  private shiftVisualsToSlots(): void {
    const active = this.customers.filter((c) => c.state !== 'served' && c.spawnPhase === 'idle');
    active.forEach((c, slotIndex) => {
      const tx = CUSTOMER_LAYOUT.slotX(slotIndex);
      const ty = CUSTOMER_LAYOUT.queueY;
      const cont = this.sprites.get(c.id);
      if (!cont) return;
      if (Math.abs(cont.x - tx) < 3 && Math.abs(cont.y - ty) < 3) {
        c.x = tx;
        c.y = ty;
        return;
      }
      this.scene.tweens.add({
        targets: cont,
        x: tx,
        y: ty,
        duration: CUSTOMER_LAYOUT.shiftDuration,
        ease: 'Sine.easeInOut',
        onUpdate: () => {
          c.x = cont.x;
          c.y = cont.y;
        },
        onComplete: () => {
          c.x = tx;
          c.y = ty;
        },
      });
    });
    this.syncVisuals();
  }

  getAtCounterInteractionBounds(): Phaser.Geom.Rectangle | null {
    const c = this.atCounter;
    if (!c) return null;
    return new Phaser.Geom.Rectangle(c.x - 24, c.y - 22, 48, 56);
  }

  syncVisuals(): void {
    for (const c of this.customers) {
      if (c.state === 'served') {
        this.sprites.get(c.id)?.setVisible(false);
        continue;
      }

      const container = this.ensureSprite(c);
      container.setPosition(c.x, c.y);
      container.setDepth(Depth.npc + c.slotIndex);

      const parts = container.getData('parts') as CustomerVisualParts;
      const line = formatCustomerNameLine(c);
      parts.nameText.setText(line);
      layoutNamePlate(parts.namePlate, parts.nameText.width);
      applyMoodGlyph(parts.moodG, c.mood);

      const showBubble = c.spawnPhase === 'idle' && (c.state === 'at_counter' || c.state === 'queued');
      parts.bubble.setVisible(showBubble);
      const orderTxt = parts.bubble.getAt(3) as Phaser.GameObjects.Text;
      orderTxt.setText(c.orderSummary);

      if (c.reaction) {
        parts.reaction.setVisible(true);
        parts.reaction.setText(REACTION_LABEL[c.reaction]);
        parts.reaction.setStyle({ color: REACTION_COLOR[c.reaction] });
      } else {
        parts.reaction.setVisible(false);
      }
    }
  }

  private createCustomerVisual(c: QueuedCustomer): Phaser.GameObjects.Container {
    const texKey = PlaceholderTextureKey.npc(c.id);
    if (!this.scene.textures.exists(texKey)) {
      registerPlaceholderTextures(this.scene);
    }

    const reaction = this.scene.add
      .text(0, -86, '', {
        fontFamily: Fonts.display,
        fontSize: '12px',
        color: '#3d6b4f',
      })
      .setOrigin(0.5, 1)
      .setVisible(false)
      .setShadow(0, 1, '#f8f2ea', 3, false, true);

    const bubble = this.scene.add.container(0, -52);
    const bw = 142;
    const bh = 44;
    const bShadow = this.scene.add.graphics();
    drawSoftPanelShadow(bShadow, 0, 0, bw + 8, bh + 8, 12);
    const bFace = this.scene.add.graphics();
    drawPaperPanel(bFace, 0, 0, bw, bh, 12);
    const bAccent = this.scene.add.graphics();
    bAccent.lineStyle(1.5, CozyPalette.roseDusty, 0.45);
    bAccent.lineBetween(-bw / 2 + 10, -bh / 2 + 13, bw / 2 - 10, -bh / 2 + 13);
    bubble.add(bShadow);
    bubble.add(bFace);
    bubble.add(bAccent);
    bubble.add(
      this.scene.add
        .text(0, 0, c.orderSummary, {
          fontFamily: Fonts.body,
          fontSize: CozyTypography.bubbleOrder,
          color: NarrativeTheme.inkStr,
          align: 'center',
          wordWrap: { width: bw - 16 },
          lineSpacing: 2,
        })
        .setOrigin(0.5)
    );

    const ground = this.scene.add
      .ellipse(0, 13, 28, 8, 0x1a1410, 0.2)
      .setStrokeStyle(1, 0x2a2118, 0.22);

    const avatar = this.scene.add.sprite(0, 0, texKey);
    avatar.setOrigin(0.5, 0.5);

    const moodG = this.scene.add.graphics();
    moodG.setPosition(-16, -14);
    applyMoodGlyph(moodG, c.mood);

    const namePlate = this.scene.add.graphics();
    const nameText = this.scene.add
      .text(0, 11, c.displayName, {
        fontFamily: Fonts.display,
        fontSize: '11px',
        color: '#3d342c',
      })
      .setOrigin(0.5, 0.5);

    layoutNamePlate(namePlate, nameText.width);

    const root = this.scene.add.container(c.x, c.y, [
      ground,
      avatar,
      moodG,
      bubble,
      namePlate,
      nameText,
      reaction,
    ]);

    const parts: CustomerVisualParts = {
      ground,
      avatar,
      moodG,
      bubble,
      namePlate,
      nameText,
      reaction,
    };
    root.setData('parts', parts);
    root.setDepth(Depth.npc);

    return root;
  }

  destroy(): void {
    this.scene.tweens.killTweensOf(Array.from(this.sprites.values()));
    for (const c of this.sprites.values()) c.destroy(true);
    this.sprites.clear();
    this.bobPhases.clear();
  }
}
