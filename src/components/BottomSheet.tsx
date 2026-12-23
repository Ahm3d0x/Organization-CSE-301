import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import {
  clampSheetOffset,
  computeBackdropOpacity,
  shouldCloseSheet,
} from '../utils/bottomSheet';

interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  ariaLabel?: string;
  className?: string;
  children: React.ReactNode;
}

const EXIT_DURATION_MS = 260;

export function BottomSheet({
  open,
  onClose,
  title,
  ariaLabel,
  className = '',
  children,
}: BottomSheetProps) {
  const [mounted, setMounted] = useState(open);
  const [visible, setVisible] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const panelRef = useRef<HTMLDivElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  // Active gesture state stored in ref to avoid stale closures on pointer/touch move
  const gestureRef = useRef<{
    active: boolean;
    startY: number;
    lastY: number;
    lastTime: number;
    velocity: number;
    pointerId: number | null;
    fromScrollArea: boolean;
    engaged: boolean;
  }>({
    active: false,
    startY: 0,
    lastY: 0,
    lastTime: 0,
    velocity: 0,
    pointerId: null,
    fromScrollArea: false,
    engaged: false,
  });

  // Coordinate smooth enter/exit transitions
  useEffect(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    if (open) {
      setMounted(true);
      setDragOffset(0);
      setIsDragging(false);
      const raf1 = window.requestAnimationFrame(() => {
        const raf2 = window.requestAnimationFrame(() => {
          setVisible(true);
        });
        closeTimerRef.current = raf2;
      });
      return () => {
        window.cancelAnimationFrame(raf1);
        if (closeTimerRef.current !== null) {
          window.cancelAnimationFrame(closeTimerRef.current);
          closeTimerRef.current = null;
        }
      };
    }

    setVisible(false);
    setIsDragging(false);
    closeTimerRef.current = window.setTimeout(() => {
      setMounted(false);
      setDragOffset(0);
      closeTimerRef.current = null;
    }, EXIT_DURATION_MS);

    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
    };
  }, [open]);

  // Escape key & body scroll lock while open
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const finishGesture = () => {
    const g = gestureRef.current;
    if (!g.active) return;
    const offset = clampSheetOffset(g.lastY - g.startY);
    const height = panelRef.current?.offsetHeight ?? 420;
    const shouldClose = g.engaged && shouldCloseSheet(offset, height, g.velocity);

    g.active = false;
    g.engaged = false;
    g.pointerId = null;
    g.fromScrollArea = false;
    setIsDragging(false);

    if (shouldClose) {
      onClose();
    } else {
      setDragOffset(0);
    }
  };

  // Pointer drag on top grab handle / header (supports both mouse and touch)
  const handleHeaderPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    if ((e.target as HTMLElement).closest('button')) return;

    const now = performance.now();
    gestureRef.current = {
      active: true,
      startY: e.clientY,
      lastY: e.clientY,
      lastTime: now,
      velocity: 0,
      pointerId: e.pointerId,
      fromScrollArea: false,
      engaged: true,
    };
    setIsDragging(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic events without pointer capture support
    }
  };

  const handleHeaderPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const g = gestureRef.current;
    if (!g.active || g.pointerId !== e.pointerId) return;

    const now = performance.now();
    const dt = Math.max(1, now - g.lastTime);
    const instVelocity = (e.clientY - g.lastY) / dt;
    g.velocity = g.velocity * 0.4 + instVelocity * 0.6;
    g.lastY = e.clientY;
    g.lastTime = now;

    setDragOffset(clampSheetOffset(e.clientY - g.startY));
  };

  const handleHeaderPointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    const g = gestureRef.current;
    if (!g.active || g.pointerId !== e.pointerId) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if capture was already released
    }
    finishGesture();
  };

  // Touch drag inside scroll body when already scrolled to top
  const handleScrollTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const scrollEl = scrollRef.current;
    if (!scrollEl || scrollEl.scrollTop > 0) return;
    const touch = e.touches[0];
    if (!touch) return;
    gestureRef.current = {
      active: true,
      startY: touch.clientY,
      lastY: touch.clientY,
      lastTime: performance.now(),
      velocity: 0,
      pointerId: null,
      fromScrollArea: true,
      engaged: false,
    };
  };

  const handleScrollTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const g = gestureRef.current;
    if (!g.active || !g.fromScrollArea) return;
    const touch = e.touches[0];
    if (!touch) return;

    const delta = touch.clientY - g.startY;
    const scrollEl = scrollRef.current;

    if (!g.engaged) {
      if (delta > 6 && (!scrollEl || scrollEl.scrollTop <= 0)) {
        g.engaged = true;
        g.startY = touch.clientY;
        g.lastY = touch.clientY;
        g.lastTime = performance.now();
        g.velocity = 0;
        setIsDragging(true);
      } else if (delta < -6) {
        // User is scrolling down inside content; yield gesture to native scroll
        g.active = false;
      }
      return;
    }

    const now = performance.now();
    const dt = Math.max(1, now - g.lastTime);
    const instVelocity = (touch.clientY - g.lastY) / dt;
    g.velocity = g.velocity * 0.4 + instVelocity * 0.6;
    g.lastY = touch.clientY;
    g.lastTime = now;
    setDragOffset(clampSheetOffset(touch.clientY - g.startY));
  };

  const handleScrollTouchEnd = () => {
    const g = gestureRef.current;
    if (!g.active || !g.fromScrollArea) return;
    finishGesture();
  };

  if (!mounted) return null;

  const panelHeight = panelRef.current?.offsetHeight ?? 420;
  const backdropOpacity = visible ? computeBackdropOpacity(dragOffset, panelHeight) : 0;
  const translateStyle = visible
    ? `translate3d(0, ${dragOffset}px, 0)`
    : 'translate3d(0, 100%, 0)';

  return (
    <div
      className={`fixed inset-0 z-50 flex items-end justify-center ${className}`}
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel ?? title}
    >
      {/* Dim backdrop */}
      <div
        data-testid="bottom-sheet-backdrop"
        onClick={onClose}
        style={{
          opacity: backdropOpacity,
          transition: isDragging ? 'none' : `opacity ${EXIT_DURATION_MS}ms ease`,
        }}
        className="absolute inset-0 bg-slate-900/45 backdrop-blur-[1px]"
      />

      {/* Bottom sheet drawer panel */}
      <div
        ref={panelRef}
        data-testid="bottom-sheet-panel"
        onClick={(e) => e.stopPropagation()}
        style={{
          transform: translateStyle,
          transition: isDragging
            ? 'none'
            : `transform ${EXIT_DURATION_MS}ms cubic-bezier(0.32, 0.72, 0, 1)`,
        }}
        className="relative z-10 flex max-h-[85dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-2xl border-t border-[#E6E2D8] bg-white shadow-2xl"
      >
        {/* Drag handle & header (touch-action: none for smooth 1:1 drag) */}
        <div
          data-testid="bottom-sheet-handle"
          onPointerDown={handleHeaderPointerDown}
          onPointerMove={handleHeaderPointerMove}
          onPointerUp={handleHeaderPointerEnd}
          onPointerCancel={handleHeaderPointerEnd}
          className="shrink-0 cursor-grab select-none border-b border-[#E6E2D8]/80 px-4 pt-2.5 pb-3 active:cursor-grabbing"
          style={{ touchAction: 'none' }}
        >
          <div className="mx-auto mb-2.5 h-1.5 w-11 rounded-full bg-[#CBD5E1]" aria-hidden="true" />
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-[#1E293B]">{title}</h2>
            <button
              type="button"
              onClick={onClose}
              aria-label={`Close ${title}`}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-[#475569] transition-colors hover:bg-[#FAF8F5] hover:text-[#1E293B]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable drawer content */}
        <div
          ref={scrollRef}
          onTouchStart={handleScrollTouchStart}
          onTouchMove={handleScrollTouchMove}
          onTouchEnd={handleScrollTouchEnd}
          onTouchCancel={handleScrollTouchEnd}
          className="overflow-y-auto overscroll-contain px-4 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]"
        >
          {children}
        </div>
      </div>
    </div>
  );
}
