import { useReducedMotion, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

const spring = { stiffness: 180, damping: 22, mass: 0.6 };

/**
 * Subtle 3D tilt that follows the mouse.
 * Only active on devices with a precise pointer (no touch) and when the user
 * hasn't asked for reduced motion. Returns motion values + handlers.
 */
export default function useTilt({ max = 6, shift = 10 } = {}) {
  const reduce = useReducedMotion();
  const [finePointer, setFinePointer] = useState(() => window.matchMedia('(hover: hover) and (pointer: fine)').matches);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const onChange = (e) => setFinePointer(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const rotateX = useSpring(0, spring);
  const rotateY = useSpring(0, spring);
  const shiftX = useSpring(0, spring);
  const shiftY = useSpring(0, spring);
  const enabled = finePointer && !reduce;

  const onPointerMove = (e) => {
    if (!enabled || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 … 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(nx * max * 2);
    rotateX.set(-ny * max * 2);
    shiftX.set(-nx * shift);
    shiftY.set(-ny * shift);
  };

  const onPointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    shiftX.set(0);
    shiftY.set(0);
  };

  return {
    enabled,
    style: enabled ? { rotateX, rotateY, transformPerspective: 1100 } : undefined,
    parallax: enabled ? { x: shiftX, y: shiftY } : undefined,
    handlers: { onPointerMove, onPointerLeave },
  };
}
