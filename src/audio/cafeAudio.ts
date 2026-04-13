import Phaser from 'phaser';
import { AudioKey } from './audioKeys';

export interface CafeAudioHandles {
  destroy(): void;
}

const OPTIONAL_ASSETS: { key: string; url: string }[] = [
  { key: AudioKey.Music.cafeLofi, url: 'audio/music/placeholder_cafe_lofi.ogg' },
  { key: AudioKey.Sfx.cafeRoom, url: 'audio/sfx/placeholder_cafe_room.ogg' },
  { key: AudioKey.Sfx.cupClink, url: 'audio/sfx/placeholder_cup_clink.ogg' },
  { key: AudioKey.Sfx.steamShort, url: 'audio/sfx/placeholder_steam_short.ogg' },
];

/**
 * Attempts to load missing café audio, then starts a quiet music + room bed when available.
 * Fails soft if files are absent (loader completes with errors; we only play what decoded).
 */
export function bootCafeAudio(scene: Phaser.Scene): CafeAudioHandles {
  const sounds: Phaser.Sound.BaseSound[] = [];

  const startPlayback = (): void => {
    const tryLoop = (key: string, volume: number): void => {
      if (!scene.cache.audio.exists(key)) return;
      const s = scene.sound.add(key, { loop: true, volume });
      sounds.push(s);
      s.play();
    };
    tryLoop(AudioKey.Music.cafeLofi, 0.34);
    tryLoop(AudioKey.Sfx.cafeRoom, 0.12);
  };

  let needLoad = false;
  for (const { key, url } of OPTIONAL_ASSETS) {
    if (!scene.cache.audio.exists(key)) {
      scene.load.audio(key, url);
      needLoad = true;
    }
  }

  if (needLoad) {
    scene.load.once(Phaser.Loader.Events.COMPLETE, startPlayback);
    scene.load.start();
  } else {
    startPlayback();
  }

  return {
    destroy(): void {
      for (const s of sounds) {
        s.stop();
        s.destroy();
      }
      sounds.length = 0;
    },
  };
}

/** One-shots for micro-feedback — no-op if asset not loaded. */
export function playCafeSfx(scene: Phaser.Scene, key: string, volume = 0.42): void {
  if (!scene.cache.audio.exists(key)) return;
  scene.sound.play(key, { volume });
}
