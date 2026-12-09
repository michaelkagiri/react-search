import { COLORS } from '../config/constants';
import type { Particle, Position } from '../types';

export function createBurst(at: Position): Particle[] {
  const cx = at.x + 0.5, cy = at.y + 0.5;
  return Array.from({ length: 8 }, (_, i) => {
    const angle = (Math.PI * 2 / 8) * i;
    const speed = 0.08 + Math.random() * 0.08;
    return {
      x: cx, y: cy,
      vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
      life: 1,
      color: COLORS.sparks[Math.random() > 0.5 ? 0 : 1],
    };
  });
}

/** Advances particles one frame and removes the finished ones, in place. */
export function stepParticles(particles: Particle[]): void {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx; p.y += p.vy; p.vx *= 0.96; p.vy *= 0.96; p.life -= 0.03;
    if (p.life <= 0) particles.splice(i, 1);
  }
}
