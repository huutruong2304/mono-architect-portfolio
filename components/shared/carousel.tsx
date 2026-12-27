'use client';

import { Children, useCallback, useSyncExternalStore, type ReactNode } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type Props = {
  /** Announced by screen readers, e.g. "Projects" */
  label: string;
  children: ReactNode;
};

const OPTIONS = {
  loop: true,
  align: 'start',
  // Follow the reduced-motion preference: jump instead of sliding
  breakpoints: { '(prefers-reduced-motion: reduce)': { duration: 0 } },
} as const;

// Horizontal wheel/trackpad gestures only, so vertical page scrolling is untouched
const PLUGINS = [WheelGesturesPlugin({ forceWheelAxis: 'x' })];

const BUTTON_CLASS =
  'w-10 h-10 flex items-center justify-center border border-line bg-white text-ink hover:bg-primary hover:border-primary hover:text-white transition-colors cursor-pointer';

/** Endless carousel: 1 slide on mobile, 2 on tablet, 3 on desktop. */
const Carousel = ({ label, children }: Props) => {
  const slides = Children.toArray(children);
  const [viewportRef, api] = useEmblaCarousel(OPTIONS, PLUGINS);

  const subscribe = useCallback(
    (onChange: () => void) => {
      api?.on('select', onChange).on('reInit', onChange);
      return () => {
        api?.off('select', onChange).off('reInit', onChange);
      };
    },
    [api],
  );
  const selectedIndex = useSyncExternalStore(
    subscribe,
    () => api?.selectedScrollSnap() ?? 0,
    () => 0,
  );
  // False when every slide already fits on screen, so there is nothing to scroll
  const canScroll = useSyncExternalStore(
    subscribe,
    () => !!api && (api.canScrollNext() || api.canScrollPrev()),
    () => false,
  );

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      {/* The vertical padding leaves room for card shadows and the hover lift */}
      <div
        ref={viewportRef}
        className={`overflow-hidden -my-4 py-4 ${canScroll ? 'cursor-grab active:cursor-grabbing' : ''}`}
      >
        <div className="flex touch-pan-y touch-pinch-zoom -ml-6">
          {slides.map((slide, index) => (
            <div
              key={index}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slides.length}`}
              className="min-w-0 shrink-0 grow-0 basis-full md:basis-1/2 lg:basis-1/3 pl-6"
            >
              {slide}
            </div>
          ))}
        </div>
      </div>

      {canScroll && (
        <div className="flex items-center justify-end gap-2 mt-6">
          <span className="font-fira text-[11px] text-muted mr-2" aria-live="polite">
            {String(selectedIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={() => api?.scrollPrev()}
            className={BUTTON_CLASS}
            aria-label={`Previous: ${label}`}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => api?.scrollNext()}
            className={BUTTON_CLASS}
            aria-label={`Next: ${label}`}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};

export default Carousel;
