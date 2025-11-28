export interface CubeFace {
  image: string;
  alt: string;
}

export interface CubeData {
  id: number;
  faces: [CubeFace, CubeFace, CubeFace, CubeFace, CubeFace, CubeFace];
  stage2Position: { x: number; y: number };
  stage3Position: { x: number; y: number };
  finalPosition: { x: number; y: number };
  finalRotation: { x: number; y: number };
}

export interface CubeAnimationProps {
  cube: CubeData;
  scrollProgress: number;
  index: number;
}
