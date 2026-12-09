import { useEffect, useRef, type RefObject } from 'react';
import { drawFrame } from '../game/renderer';
import type { Frame, ResolvedTheme } from '../types';

/** Runs the draw loop, keeps the canvas sharp on high-DPI screens and follows the theme. */
export function useCanvasRenderer(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  frameRef: RefObject<Frame>,
  theme: ResolvedTheme,
) {
  const gridColor = useRef('rgba(100,116,139,0.2)');

  useEffect(() => {
    gridColor.current = getComputedStyle(document.documentElement).getPropertyValue('--grid').trim() || gridColor.current;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !parent || !ctx) return;

    let size = 0, raf = 0;
    const resize = () => {
      size = parent.clientWidth;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = canvas.height = Math.round(size * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(parent);
    resize();

    const loop = (time: number) => {
      drawFrame(ctx, size, frameRef.current, gridColor.current, time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); observer.disconnect(); };
  }, [canvasRef, frameRef]);
}
