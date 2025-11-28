'use client';

import { useTransform, MotionValue } from 'framer-motion';
import { CubeData } from '../types';
import Cube from './Cube';

interface AnimatedCubeProps {
  cube: CubeData;
  scrollProgress: MotionValue<number>;
  index: number;
}

export default function AnimatedCube({ cube, scrollProgress, index }: AnimatedCubeProps) {
  const logoSquarePositions = [
    { x: (29 + 25 - 110) - 100, y: -324 + 12 + 25 },
    { x: (85 + 25 - 110) - 100, y: -324 + (-10) + 25 },
    { x: (141 + 25 - 110) - 100, y: -324 + 12 + 25 },
    { x: (7 + 25 - 110) - 100, y: -324 + 70 + 25 },
    { x: (85 + 25 - 110) - 100, y: -324 + 70 + 25 },
    { x: (163 + 25 - 110) - 100, y: -324 + 70 + 25 },
  ];

  const startPos = logoSquarePositions[index] || { x: 0, y: -220 };

  const x = useTransform(
    scrollProgress,
    [0, 0.2, 0.35, 0.5, 0.65, 0.8, 1.0],
    [
      startPos.x,
      startPos.x,
      cube.stage2Position.x * 0.25,
      cube.stage3Position.x * 0.6,
      cube.finalPosition.x * 0.9,
      cube.finalPosition.x,
      cube.finalPosition.x,
    ]
  );

  const y = useTransform(
    scrollProgress,
    [0, 0.2, 0.35, 0.5, 0.65, 0.8, 1.0],
    [
      startPos.y,
      startPos.y,
      cube.stage2Position.y * 0.25,
      cube.stage3Position.y * 0.6,
      cube.finalPosition.y * 0.9,
      cube.finalPosition.y,
      cube.finalPosition.y,
    ]
  );

  const scale = useTransform(
    scrollProgress,
    [0, 0.2, 0.3, 0.4, 0.55, 0.7, 0.8, 1.0],
    [0, 0, 0.3, 0.55, 0.8, 0.95, 1.0, 1.0]
  );

  const rotateY = useTransform(
    scrollProgress,
    [0, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 1.0],
    [
      0,
      0,
      120,
      240,
      360,
      480,
      540,
      cube.finalRotation.y + 540,
      cube.finalRotation.y + 540,
    ]
  );

  const rotateX = useTransform(
    scrollProgress,
    [0, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 1.0],
    [0, 0, -30, 30, -20, 20, -10, cube.finalRotation.x, cube.finalRotation.x]
  );

  const opacity = useTransform(
    scrollProgress,
    [0, 0.2, 0.3, 0.8, 1.0],
    [0, 0, 1, 1, 1]
  );

  const glowIntensity = useTransform(
    scrollProgress,
    [0, 0.18, 0.2, 0.3, 0.4, 0.42],
    [0, 0, 20, 25, 20, 0]
  );

  const isInteractive = scrollProgress.get() >= 0.8 && (index === 4 || index === 5);

  return (
    <Cube
      cube={cube}
      x={x}
      y={y}
      scale={scale}
      rotateY={rotateY}
      rotateX={rotateX}
      opacity={opacity}
      glowIntensity={glowIntensity}
      isInteractive={isInteractive}
    />
  );
}
