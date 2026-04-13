import Phaser from 'phaser';
import { SceneKey, RegistryKey, NarrativeTrigger } from '../config/constants';
import { addCafeAtmosphere, type CafeAtmosphereHandles } from '../world/ambientAtmosphere';
import { drawCafePlaceholder } from '../world/cafeLayout';
import { drawQueueSlotHints } from '../world/customerQueueDecor';
import { PlayerController } from '../systems/PlayerController';
import { BranchingDialogueSystem } from '../systems/BranchingDialogueSystem';
import { CustomerManager } from '../systems/CustomerManager';
import { ServeOrderPanel } from '../systems/ServeOrderPanel';
import { type CafeHudSnapshot, UiManager } from '../systems/UiManager';
import type { GameStateManager } from '../systems/GameStateManager';
import { getDay1Customers } from '../data/customers/definitions';
import { UI_STRINGS } from '../data/dialogue/uiStrings';
import { InteractionSystem, RectangleInteractable } from '../interaction';
import { AudioKey } from '../audio/audioKeys';
import { bootCafeAudio, playCafeSfx, type CafeAudioHandles } from '../audio/cafeAudio';

export interface SceneCafeDay1Data {
  fromMemory?: boolean;
}

export class SceneCafeDay1 extends Phaser.Scene {
  private layout!: ReturnType<typeof drawCafePlaceholder>;
  private player!: PlayerController;
  private branching!: BranchingDialogueSystem;
  private customers!: CustomerManager;
  private servePanel!: ServeOrderPanel;
  private interactions!: InteractionSystem;
  private ui!: UiManager;

  private servingLock = false;
  private photoUnlocked = false;
  private atmosphereHandles?: CafeAtmosphereHandles;
  private cafeAudioHandles?: CafeAudioHandles;

  constructor() {
    super(SceneKey.CafeDay1);
  }

  private get gameState(): GameStateManager {
    const g = this.registry.get(RegistryKey.gameStateManager);
    if (!g) throw new Error('GameStateManager not registered');
    return g as GameStateManager;
  }

  init(data: SceneCafeDay1Data): void {
    if (data.fromMemory) {
      this.registry.set(RegistryKey.pendingReturnFromMemory, false);
    }
  }

  create(): void {
    const world = new Phaser.Geom.Rectangle(0, 0, 800, 500);
    this.physics.world.setBounds(world.x, world.y, world.width, world.height);
    this.layout = drawCafePlaceholder(this, world);
    drawQueueSlotHints(this);
    this.atmosphereHandles = addCafeAtmosphere(this, world);

    this.customers = new CustomerManager(this, getDay1Customers());
    this.branching = new BranchingDialogueSystem(this, this.gameState);
    this.servePanel = new ServeOrderPanel(this);
    this.ui = new UiManager(this, this.gameState);
    this.ui.mount();

    this.cafeAudioHandles = bootCafeAudio(this);

    this.player = new PlayerController(this, {
      bounds: world,
      startX: 400,
      startY: 320,
    });

    this.customers.syncVisuals();
    this.customers.startArrivalSequence();

    this.interactions = new InteractionSystem(this, () => this.player.getInteractionProbe());

    this.photoUnlocked = this.customers.servedCount >= 1;
    this.wireInteractions();
    this.updateStatusLine();

    if (!this.registry.get(RegistryKey.introFirstDayPlayed)) {
      this.time.delayedCall(550, () => {
        this.branching.run('intro_first_day', (reason) => {
          if (reason === 'completed') {
            this.registry.set(RegistryKey.introFirstDayPlayed, true);
          }
        });
      });
    }

    this.scale.on('resize', this.handleResize, this);
    this.events.on('resume', this.onResume, this);

    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.scale.off('resize', this.handleResize, this);
      this.events.off('resume', this.onResume, this);
      this.interactions.destroy();
      this.servePanel.close();
      this.branching.dispose();
      this.customers.destroy();
      this.ui.destroy();
      this.player.destroy();
      this.atmosphereHandles?.destroy();
      this.cafeAudioHandles?.destroy();
    });
  }

  private onResume(): void {
    if (this.registry.get(RegistryKey.pendingReturnFromFoodMemory)) {
      this.registry.set(RegistryKey.pendingReturnFromFoodMemory, false);
      this.cameras.main.fadeIn(1000, 52, 36, 30);
      this.ui.setHint('You carry that warmth back to the counter.');
      this.time.delayedCall(4200, () => this.ui.setHint(''));
    } else if (this.registry.get(RegistryKey.pendingReturnFromMemory)) {
      this.registry.set(RegistryKey.pendingReturnFromMemory, false);
      this.cameras.main.fadeIn(1100, 52, 38, 30);
      this.ui.setHint(UI_STRINGS.hints.returnFromMemory);
      this.time.delayedCall(3600, () => this.ui.setHint(''));
    }
  }

  private handleResize(gameSize: Phaser.Structs.Size): void {
    this.cameras.main.setViewport(0, 0, gameSize.width, gameSize.height);
  }

  private get dialogueBlocking(): boolean {
    return this.branching.isActive || this.servePanel.isOpen;
  }

  private wireInteractions(): void {
    this.interactions.clear();

    this.interactions.register(
      new RectangleInteractable({
        id: 'customer-at-counter',
        kind: 'customer',
        priority: 12,
        getBounds: () =>
          this.customers.getAtCounterInteractionBounds() ??
          new Phaser.Geom.Rectangle(-1, -1, 0, 0),
        getPrompt: () => {
          const name = this.customers.atCounter?.displayName ?? 'Guest';
          return `[E] Greet — ${name}`;
        },
        isEnabled: () =>
          !this.dialogueBlocking && !this.servingLock && Boolean(this.customers.atCounter),
        onInteract: () => this.beginServeFlow(),
      })
    );

    this.interactions.register(
      new RectangleInteractable({
        id: 'counter',
        kind: 'counter',
        priority: 8,
        getBounds: () => this.layout.counterStaffZone,
        getPrompt: () => '[E] Take the next order',
        isEnabled: () =>
          !this.dialogueBlocking && !this.servingLock && Boolean(this.customers.atCounter),
        onInteract: () => this.beginServeFlow(),
      })
    );

    this.interactions.register(
      new RectangleInteractable({
        id: 'coffee-machine',
        kind: 'coffee_machine',
        priority: 6,
        getBounds: () => this.layout.coffeeMachineZone,
        getPrompt: () => '[E] Check the espresso machine',
        isEnabled: () => !this.dialogueBlocking,
        onInteract: () => this.showCoffeeMachineDialogue(),
      })
    );

    this.interactions.register(
      new RectangleInteractable({
        id: 'photo',
        kind: 'photo',
        priority: 7,
        getBounds: () => this.layout.photoZone,
        getPrompt: () => '[E] Look at the photo',
        isEnabled: () =>
          !this.dialogueBlocking &&
          this.photoUnlocked &&
          Boolean(this.registry.get(RegistryKey.memoryComplete)),
        onInteract: () => {
          this.branching.run('photo_flavor', () => {});
        },
      })
    );

    this.interactions.register(
      new RectangleInteractable({
        id: 'exit-door',
        kind: 'exit_door',
        priority: 14,
        getBounds: () => this.layout.doorZone,
        getPrompt: () => '[E] Close up for the day',
        isEnabled: () =>
          !this.dialogueBlocking &&
          !this.customers.hasPendingCustomers() &&
          Boolean(this.registry.get(RegistryKey.memoryComplete)),
        onInteract: () => {
          this.scene.start(SceneKey.EndDay);
        },
      })
    );
  }

  private showCoffeeMachineDialogue(): void {
    if (this.dialogueBlocking) return;
    this.branching.run('coffee_machine', () => {});
  }

  private beginServeFlow(): void {
    const c = this.customers.atCounter;
    if (!c || this.servingLock) return;

    this.servingLock = true;

    const openServePanel = (): void => {
      this.servePanel.open(c, {
        onServe: ({ kindWord }) => {
          this.customers.processServe(kindWord, (customerId, _reaction) => {
            this.gameState.recordCustomerServed({ usedKindWord: kindWord });
            playCafeSfx(this, AudioKey.Sfx.cupClink, 0.36);

            const prev =
              (this.registry.get(RegistryKey.customersServedTotal) as number | undefined) ?? 0;
            this.registry.set(RegistryKey.customersServedTotal, prev + 1);

            this.photoUnlocked = true;
            this.customers.syncVisuals();
            this.updateStatusLine();
            this.wireInteractions();

            if (!this.customers.hasPendingCustomers()) {
              this.ui.setHint(
                this.registry.get(RegistryKey.memoryComplete)
                  ? 'The queue is clear. Lock up when you’re ready.'
                  : 'The queue is clear. Sit with what the day brought you — it’s still unfolding.'
              );
            }

            this.servingLock = false;

            const shouldGrandmotherMemory =
              customerId === NarrativeTrigger.grandmotherMemoryAfterCustomerId &&
              !this.registry.get(RegistryKey.memoryComplete);
            if (shouldGrandmotherMemory) {
              this.registry.set(RegistryKey.pendingReturnFromMemory, true);
              this.cameras.main.fadeOut(820, 40, 26, 18, (_cam: Phaser.Cameras.Scene2D.Camera, progress: number) => {
                if (progress < 1) return;
                this.scene.launch(SceneKey.Memory);
                this.scene.pause(SceneKey.CafeDay1);
              });
            }
          });
        },
        onCancel: () => {
          this.servingLock = false;
        },
      });
    };

    const treeId = c.dialogueTreeId?.trim();
    if (treeId) {
      this.branching.run(treeId, (reason) => {
        if (reason === 'completed') openServePanel();
        else this.servingLock = false;
      });
    } else {
      openServePanel();
    }
  }

  private updateStatusLine(): void {
    this.applyHudSnapshot();
  }

  private applyHudSnapshot(): void {
    const served = this.customers.servedCount;
    const pending = this.customers.hasPendingCustomers();
    const snapshot: CafeHudSnapshot = {
      headline: 'Li Hua — Day 1 · Opening shift',
      served,
      serveGoal: 3,
      queueOpen: pending,
    };
    this.ui.setCafeHud(snapshot);
  }

  update(): void {
    const delta = this.game.loop.delta;
    const blocked = this.dialogueBlocking;

    if (blocked) {
      this.player.setInputBlocked(true);
      this.player.advancePresentation(delta);
    } else {
      this.player.setInputBlocked(false);
      this.player.update(delta);
      this.player.clampToBounds(this.layout.world);
      this.interactions.update();
    }

    let prompt = blocked ? '' : this.interactions.getActivePrompt() ?? '';
    if (
      !blocked &&
      !prompt &&
      this.photoUnlocked &&
      !this.registry.get(RegistryKey.memoryComplete) &&
      this.customers.servedCount < 3
    ) {
      prompt = UI_STRINGS.hints.firstDayAwaitingGuests;
    }
    this.ui.setHint(prompt);

    this.customers.syncVisuals();
    this.customers.tickVisualAnimation(delta);
  }
}
