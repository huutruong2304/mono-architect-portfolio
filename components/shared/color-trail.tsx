'use client';

import { useEffect, useRef, type ReactNode } from 'react';

type Props = {
  children: ReactNode;
  className?: string;
  /**
   * - `image`: reveals the original colors of the `<img>` inside `children`
   * - `text`: colors dark text; needs an `isolate` ancestor with a light background
   * - `background`: soft glow behind `children`, on top of the background in `className`
   */
  variant: 'image' | 'text' | 'background';
  /** Used by the `text` and `background` variants */
  color?: string;
  /** Size of the colored area around the mouse, in pixels */
  radius?: number;
};

type TrailPoint = { x: number; y: number; time: number };

const FADE_MS = 1000;
const POINT_SPACING = 12;

const CANVAS_CLASS = {
  // Slightly more saturation, so the reveal stands out from the grayscale
  image: 'z-20 saturate-120',
  // `lighten` colors the dark letters and leaves the light background unchanged
  text: 'z-20 mix-blend-lighten',
  // Faint enough to keep the text on top readable
  background: '-z-10 opacity-20',
};

/** Soft round brush, drawn once and stamped for every point of the trail. */
const createBrush = (radius: number) => {
  const brush = document.createElement('canvas');
  brush.width = brush.height = radius * 2;
  const context = brush.getContext('2d');
  if (context) {
    const gradient = context.createRadialGradient(radius, radius, 0, radius, radius, radius);
    gradient.addColorStop(0, 'rgba(0, 0, 0, 1)');
    gradient.addColorStop(0.5, 'rgba(0, 0, 0, 0.9)');
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
    context.fillStyle = gradient;
    context.fillRect(0, 0, brush.width, brush.height);
  }
  return brush;
};

/** Same framing as `object-cover object-top`. CSS filters do not apply to drawImage. */
const drawImageCover = (
  context: CanvasRenderingContext2D,
  image: HTMLImageElement,
  width: number,
  height: number,
) => {
  const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
  const drawnWidth = image.naturalWidth * scale;
  context.drawImage(image, (width - drawnWidth) / 2, 0, drawnWidth, image.naturalHeight * scale);
};

/** Reveals color around the mouse and leaves a trail that fades away. */
const ColorTrail = ({
  children,
  className = '',
  variant,
  color = '#0d7651',
  radius: brushRadius = 80,
}: Props) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!container || !canvas || !context) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let trail: TrailPoint[] = [];
    let pointer: { x: number; y: number } | null = null;
    let brush: HTMLCanvasElement | null = null;
    let frame = 0;

    const draw = () => {
      frame = 0;
      const now = performance.now();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.round(canvas.clientWidth * ratio);
      const height = Math.round(canvas.clientHeight * ratio);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      const radius = Math.round(brushRadius * ratio);
      if (brush?.width !== radius * 2) brush = createBrush(radius);
      const stamp = (x: number, y: number, alpha: number) => {
        context.globalAlpha = alpha;
        context.drawImage(brush!, x * ratio - radius, y * ratio - radius);
      };

      context.globalCompositeOperation = 'source-over';
      context.clearRect(0, 0, width, height);

      trail = trail.filter((point) => now - point.time < FADE_MS);
      // Stamps overlap and add up, so each one fades faster than linearly
      for (const point of trail) stamp(point.x, point.y, (1 - (now - point.time) / FADE_MS) ** 3);
      if (pointer) stamp(pointer.x, pointer.y, 1);

      // Keep the color only where the trail was painted
      context.globalAlpha = 1;
      context.globalCompositeOperation = 'source-in';
      if (variant !== 'image') {
        context.fillStyle = color;
        context.fillRect(0, 0, width, height);
      } else {
        const image = container.querySelector('img');
        if (image?.complete && image.naturalWidth > 0) {
          drawImageCover(context, image, width, height);
        } else {
          context.clearRect(0, 0, width, height);
        }
      }

      // A resting pointer needs no redraw, so the loop stops once the trail is gone
      if (trail.length > 0) requestDraw();
    };

    const requestDraw = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const bounds = canvas.getBoundingClientRect();
      const next = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };

      if (pointer && !reducedMotion.matches) {
        const deltaX = next.x - pointer.x;
        const deltaY = next.y - pointer.y;
        const steps = Math.max(1, Math.ceil(Math.hypot(deltaX, deltaY) / POINT_SPACING));
        const time = performance.now();
        for (let step = 0; step < steps; step++) {
          trail.push({
            x: pointer.x + (deltaX * step) / steps,
            y: pointer.y + (deltaY * step) / steps,
            time,
          });
        }
      }
      pointer = next;
      requestDraw();
    };

    const handleLeave = () => {
      if (pointer && !reducedMotion.matches) trail.push({ ...pointer, time: performance.now() });
      pointer = null;
      requestDraw();
    };

    container.addEventListener('pointermove', handleMove);
    container.addEventListener('pointerleave', handleLeave);
    return () => {
      container.removeEventListener('pointermove', handleMove);
      container.removeEventListener('pointerleave', handleLeave);
      cancelAnimationFrame(frame);
    };
  }, [variant, color, brushRadius]);

  return (
    <div
      ref={containerRef}
      className={`relative ${variant === 'text' ? '' : 'isolate'} ${className}`}
    >
      {children}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`absolute inset-0 w-full h-full pointer-events-none ${CANVAS_CLASS[variant]}`}
      />
    </div>
  );
};

export default ColorTrail;
