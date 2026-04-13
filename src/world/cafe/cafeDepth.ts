import { Depth } from '../../config/constants';

/** Semantic aliases for café layering — mirrors `Depth.cafe*` for readable imports */
export const CafeDepth = {
  wall: Depth.cafeWall,
  floor: Depth.cafeFloorDetail,
  groundShadow: Depth.cafeGroundShadow,
  rug: Depth.cafeRug,
  wallMounted: Depth.cafeWallMounted,
  furniture: Depth.cafeFurniture,
  surface: Depth.cafeSurfaceProps,
  labels: Depth.cafeLabels,
  steam: Depth.cafeSteam,
  lampGlow: Depth.cafeLampGlow,
  ambientWash: Depth.cafeAmbientGradient,
} as const;
