/**
 * Stable keys for `this.load.audio` — drop files under `public/audio/...` and load in
 * `bootCafeAudio` / `ScenePreload` / memory preload. Runtime code checks `cache.audio.exists`.
 */
export const AudioKey = {
  Music: {
    /** Lo-fi café loop — primary gameplay bed */
    cafeLofi: 'music_cafe_lofi',
    /** Grandmother memory */
    memoryAmbient: 'music_memory_ambient',
  },
  Sfx: {
    /** Soft room tone — café */
    cafeRoom: 'sfx_cafe_room',
    cupClink: 'sfx_cafe_cup_clink',
    steamShort: 'sfx_cafe_steam_short',
    /** Memory room tone */
    memoryRoomMuffled: 'sfx_memory_room_muffled',
  },
} as const;
