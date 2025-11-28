'use client';

import { useRef } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';
import AnimatedCube from './AnimatedCube';
import { CUBES_DATA } from '../constants/cubes';
import styles from './HeroSection.module.css';

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const logoOpacity = useTransform(scrollYProgress, [0, 0.2, 0.4], [1, 0.4, 0]);
  const logoBlur = useTransform(scrollYProgress, [0, 0.2, 0.4], [0, 6, 15]);
  const logoScale = useTransform(scrollYProgress, [0, 0.3, 0.5], [1, 1.3, 1.6]);

  const heading1Opacity = useTransform(scrollYProgress, [0, 0.2, 0.4], [1, 0.4, 0]);
  const heading1Blur = useTransform(scrollYProgress, [0, 0.2, 0.4], [0, 4, 12]);
  const heading1Scale = useTransform(scrollYProgress, [0, 0.3, 0.5], [1, 1.2, 1.4]);

  const heading2Opacity = useTransform(scrollYProgress, [0.4, 0.6, 0.8], [0, 1, 1]);
  const heading2Scale = useTransform(scrollYProgress, [0.4, 0.6, 0.8], [0.8, 1, 1]);
  const heading2Y = useTransform(scrollYProgress, [0.4, 0.6, 0.8], [40, 0, 0]);

  return (
    <div ref={containerRef} className={styles.container}>
      <div className={styles.viewport}>
        <div className={styles.contentLayer}>
          <motion.div
            className={styles.logoContainer}
            style={{
              opacity: logoOpacity,
              scale: logoScale,
              filter: useTransform(logoBlur, (v) => `blur(${v}px)`),
            }}
          >
            <div className={styles.logo}>
              <div className={styles.logoSquare} style={{ left: 85, top: -10 }} />
              <div className={styles.logoSquare} style={{ left: 29, top: 12, transform: 'rotate(45deg)' }} />
              <div className={styles.logoSquare} style={{ left: 141, top: 12, transform: 'rotate(45deg)' }} />
              <div className={styles.logoSquare} style={{ left: 7, top: 70 }} />
              <div className={styles.logoSquare} style={{ left: 85, top: 70 }} />
              <div className={styles.logoSquare} style={{ left: 163, top: 70 }} />
            </div>
          </motion.div>

          <motion.h1
            className={styles.heading1}
            style={{
              opacity: heading1Opacity,
              scale: heading1Scale,
              filter: useTransform(heading1Blur, (v) => `blur(${v}px)`),
            }}
          >
            The first media company crafted
            <br />
            for the digital first generation.
          </motion.h1>

          <motion.div
            className={styles.heading2Container}
            style={{
              opacity: heading2Opacity,
              scale: heading2Scale,
              y: heading2Y,
            }}
          >
            <h2 className={styles.heading2}>
              Where innovation meets precision.
            </h2>
            <p className={styles.description}>
              Symphonia unites visionary thinkers, creative architects,
              <br className="hidden md:block" />
              and analytical experts, collaborating seamlessly to
              <br className="hidden md:block" />
              transform challenges into opportunities. Together, we
              <br className="hidden md:block" />
              deliver tailored solutions that drive impact and inspire
              <br className="hidden md:block" />
              growth.
            </p>
          </motion.div>
        </div>

        <div className={styles.cubesContainer}>
          <div className={styles.cubesInner}>
            {CUBES_DATA.map((cube, index) => (
              <AnimatedCube
                key={cube.id}
                cube={cube}
                scrollProgress={scrollYProgress}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
