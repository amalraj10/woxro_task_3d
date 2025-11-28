'use client';

import { motion, MotionValue, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useState } from 'react';
import { CubeData } from '../types';

interface CubeProps {
  cube: CubeData;
  x: MotionValue<number>;
  y: MotionValue<number>;
  scale: MotionValue<number>;
  rotateY: MotionValue<number>;
  rotateX: MotionValue<number>;
  opacity: MotionValue<number>;
  glowIntensity: MotionValue<number>;
  isInteractive: boolean;
}

const CUBE_SIZE = 100;

export default function Cube({ cube, x, y, scale, rotateY, rotateX, opacity, glowIntensity, isInteractive }: CubeProps) {
  const halfSize = CUBE_SIZE / 2;
  const [isHovered, setIsHovered] = useState(false);
  
  const hoverRotateY = useMotionValue(0);
  const hoverRotateX = useMotionValue(0);
  const springConfig = { stiffness: 150, damping: 15 };
  const hoverRotateYSpring = useSpring(hoverRotateY, springConfig);
  const hoverRotateXSpring = useSpring(hoverRotateX, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isInteractive || !isHovered) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;
    
    hoverRotateY.set(mouseX / 5);
    hoverRotateX.set(-mouseY / 5);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    hoverRotateY.set(0);
    hoverRotateX.set(0);
  };

  return (
    <motion.div
      style={{
        x,
        y,
        scale,
        opacity,
        position: 'absolute',
        width: CUBE_SIZE,
        height: CUBE_SIZE,
        transformStyle: 'preserve-3d',
        willChange: 'transform, opacity',
        filter: useTransform(glowIntensity, (v) => 
          v > 0 ? `drop-shadow(0 0 ${v}px rgba(232, 220, 200, 0.8)) drop-shadow(0 0 ${v * 2}px rgba(232, 220, 200, 0.4))` : 'none'
        ),
      }}
      className={isInteractive ? 'cursor-pointer' : 'pointer-events-none'}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => isInteractive && setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        style={{
          rotateY: isInteractive && isHovered ? hoverRotateYSpring : rotateY,
          rotateX: isInteractive && isHovered ? hoverRotateXSpring : rotateX,
          transformStyle: 'preserve-3d',
          width: '100%',
          height: '100%',
        }}
      >
        <div className="absolute inset-0 overflow-hidden" style={{ transform: `translateZ(${halfSize}px)` }}>
          <img src={cube.faces[0].image} alt="" className="w-full h-full object-cover" style={{ display: 'block' }} loading="eager" />
        </div>

        <div className="absolute inset-0 overflow-hidden" style={{ transform: `rotateY(90deg) translateZ(${halfSize}px)` }}>
          <img src={cube.faces[1].image} alt="" className="w-full h-full object-cover" style={{ display: 'block' }} loading="eager" />
        </div>

        <div className="absolute inset-0 overflow-hidden" style={{ transform: `rotateY(180deg) translateZ(${halfSize}px)` }}>
          <img src={cube.faces[2].image} alt="" className="w-full h-full object-cover" style={{ display: 'block' }} loading="eager" />
        </div>

        <div className="absolute inset-0 overflow-hidden" style={{ transform: `rotateY(-90deg) translateZ(${halfSize}px)` }}>
          <img src={cube.faces[3].image} alt="" className="w-full h-full object-cover" style={{ display: 'block' }} loading="eager" />
        </div>

        <div className="absolute inset-0 overflow-hidden" style={{ transform: `rotateX(90deg) translateZ(${halfSize}px)` }}>
          <img src={cube.faces[4].image} alt="" className="w-full h-full object-cover" style={{ display: 'block' }} loading="eager" />
        </div>

        <div className="absolute inset-0 overflow-hidden" style={{ transform: `rotateX(-90deg) translateZ(${halfSize}px)` }}>
          <img src={cube.faces[5].image} alt="" className="w-full h-full object-cover" style={{ display: 'block' }} loading="eager" />
        </div>
      </motion.div>
    </motion.div>
  );
}
