/** Four-way facing for interact probe + future walk cycles */
export type PlayerFacing = 'up' | 'down' | 'left' | 'right';

export type PlayerMovementState = 'idle' | 'moving';

export interface PlayerStateChangePayload {
  previous: PlayerMovementState;
  current: PlayerMovementState;
}

export interface PlayerFacingChangePayload {
  previous: PlayerFacing;
  current: PlayerFacing;
}
