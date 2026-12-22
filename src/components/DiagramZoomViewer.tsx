import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Minus, Plus, RotateCcw } from 'lucide-react';
import {
  INITIAL_ZOOM_STATE,
  MAX_ZOOM,
  MIN_ZOOM,
  ZOOM_STEP,
  clampPan,
  formatZoomPercent,
  stepZoom,
  toggleDoubleClickZoom,
  zoomAtPoint,
  type PanOffset,
  type Size,
  type ZoomState,
} from '../utils/diagramZoom';

interface DiagramZoomViewerProps {
  open: boolean;
  diagramKey: string;
  children: React.ReactNode;
}

function getDistance(a: PanOffset, b: PanOffset): number {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

function getMidpoint(a: PanOffset, b: PanOffset): PanOffset {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}

export function DiagramZoomViewer({ open, diagramKey, children }: DiagramZoomViewerProps) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [zoom, setZoom] = useState<ZoomState>(INITIAL_ZOOM_STATE);
  const [isDragging, setIsDragging] = useState(false);

  const zoomRef = useRef<ZoomState>(zoom);
  zoomRef.current = zoom;

  const pointersRef = useRef<Map<number, PanOffset>>(new Map());
  const dragStartRef = useRef<{ pointerId: number; startClient: PanOffset; startPan: PanOffset } | null>(null);
  const pinchStartRef = useRef<{ dist: number; startZoom: ZoomState; midFocal: PanOffset } | null>(null);

  const getViewportSize = useCallback((): Size => {
    const el = viewportRef.current;
    if (!el) return { width: 800, height: 500 };
    const rect = el.getBoundingClientRect();
    return { width: rect.width, height: rect.height };
  }, []);

  const toFocalOffset = useCallback((clientX: number, clientY: number): PanOffset => {
    const el = viewportRef.current;
    if (!el) return { x: 0, y: 0 };
    const rect = el.getBoundingClientRect();
    return {
      x: clientX - (rect.left + rect.width / 2),
      y: clientY - (rect.top + rect.height / 2),
    };
  }, []);

  // Reset zoom and pan whenever the modal opens or diagram changes.
  useEffect(() => {
    if (open) {
      setZoom(INITIAL_ZOOM_STATE);
      setIsDragging(false);
      pointersRef.current.clear();
      dragStartRef.current = null;
      pinchStartRef.current = null;
    }
  }, [open, diagramKey]);

  // Non-passive wheel listener so scrolling zooms the diagram instead of the page.
  useEffect(() => {
    if (!open) return;
    const el = viewportRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const focal = toFocalOffset(e.clientX, e.clientY);
      const factor = e.deltaY < 0 ? 1.18 : 1 / 1.18;
      setZoom((prev) => zoomAtPoint(prev, prev.scale * factor, focal, getViewportSize()));
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [open, getViewportSize, toFocalOffset]);

  // Keyboard shortcuts while the zoom modal is open.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        setZoom((prev) => stepZoom(prev, ZOOM_STEP, getViewportSize()));
      } else if (e.key === '-' || e.key === '_') {
        e.preventDefault();
        setZoom((prev) => stepZoom(prev, -ZOOM_STEP, getViewportSize()));
      } else if (e.key === '0') {
        e.preventDefault();
        setZoom(INITIAL_ZOOM_STATE);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, getViewportSize]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = viewportRef.current;
    if (!el) return;
    try {
      el.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic pointer events without capture support
    }
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointersRef.current.size === 2) {
      const [p1, p2] = Array.from(pointersRef.current.values());
      const mid = getMidpoint(p1, p2);
      dragStartRef.current = null;
      setIsDragging(false);
      pinchStartRef.current = {
        dist: Math.max(10, getDistance(p1, p2)),
        startZoom: zoomRef.current,
        midFocal: toFocalOffset(mid.x, mid.y),
      };
    } else if (pointersRef.current.size === 1 && zoomRef.current.scale > MIN_ZOOM) {
      dragStartRef.current = {
        pointerId: e.pointerId,
        startClient: { x: e.clientX, y: e.clientY },
        startPan: { x: zoomRef.current.x, y: zoomRef.current.y },
      };
      setIsDragging(true);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointersRef.current.has(e.pointerId)) return;
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointersRef.current.size === 2 && pinchStartRef.current) {
      const [p1, p2] = Array.from(pointersRef.current.values());
      const dist = getDistance(p1, p2);
      const ratio = dist / pinchStartRef.current.dist;
      const targetScale = pinchStartRef.current.startZoom.scale * ratio;
      setZoom(
        zoomAtPoint(
          pinchStartRef.current.startZoom,
          targetScale,
          pinchStartRef.current.midFocal,
          getViewportSize(),
        ),
      );
      return;
    }

    if (dragStartRef.current && dragStartRef.current.pointerId === e.pointerId) {
      const dx = e.clientX - dragStartRef.current.startClient.x;
      const dy = e.clientY - dragStartRef.current.startClient.y;
      const size = getViewportSize();
      setZoom((prev) => {
        const clamped = clampPan(
          {
            x: dragStartRef.current!.startPan.x + dx,
            y: dragStartRef.current!.startPan.y + dy,
          },
          size,
          prev.scale,
        );
        return { ...prev, x: clamped.x, y: clamped.y };
      });
    }
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    pointersRef.current.delete(e.pointerId);
    if (pointersRef.current.size < 2) {
      pinchStartRef.current = null;
    }
    if (dragStartRef.current?.pointerId === e.pointerId) {
      dragStartRef.current = null;
      setIsDragging(false);
    }
  };

  const handleDoubleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const focal = toFocalOffset(e.clientX, e.clientY);
    setZoom((prev) => toggleDoubleClickZoom(prev, focal, getViewportSize()));
  };

  const isZoomed = zoom.scale > MIN_ZOOM + 0.01;
  const atMax = zoom.scale >= MAX_ZOOM - 0.01;

  return (
    <div className="space-y-2.5">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#E6E2D8] bg-[#FAF8F5] px-2.5 py-2 sm:px-3">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setZoom((prev) => stepZoom(prev, -ZOOM_STEP, getViewportSize()))}
            disabled={!isZoomed}
            aria-label="Zoom out"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E6E2D8] bg-white text-[#1E293B] transition-colors hover:border-[#0F766E] hover:text-[#0F766E] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span
            data-testid="zoom-level"
            className="min-w-[3.4rem] text-center font-mono text-xs font-semibold tabular-nums text-[#1E293B]"
          >
            {formatZoomPercent(zoom.scale)}
          </span>
          <button
            type="button"
            onClick={() => setZoom((prev) => stepZoom(prev, ZOOM_STEP, getViewportSize()))}
            disabled={atMax}
            aria-label="Zoom in"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E6E2D8] bg-white text-[#1E293B] transition-colors hover:border-[#0F766E] hover:text-[#0F766E] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setZoom(INITIAL_ZOOM_STATE)}
            disabled={!isZoomed && zoom.x === 0 && zoom.y === 0}
            aria-label="Reset zoom"
            className="ml-1 inline-flex h-8 items-center gap-1 rounded-md border border-[#E6E2D8] bg-white px-2.5 text-xs font-medium text-[#475569] transition-colors hover:border-[#0F766E] hover:text-[#0F766E] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </button>
        </div>

        <p className="hidden text-[11px] text-[#64748B] sm:block">
          Scroll or double-click to zoom · Drag to pan
        </p>
      </div>

      {/* Interactive pan/zoom viewport */}
      <div
        ref={viewportRef}
        data-testid="diagram-zoom-viewport"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onDoubleClick={handleDoubleClick}
        className={`relative flex h-[56vh] min-h-[240px] max-h-[68vh] w-full select-none items-center justify-center overflow-hidden rounded-lg border border-[#E6E2D8] bg-[#FAF8F5] touch-none sm:h-[64vh] ${
          isZoomed ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in'
        }`}
      >
        <div
          data-testid="diagram-zoom-stage"
          className="flex w-full items-center justify-center p-3 sm:p-5 will-change-transform"
          style={{
            transform: `translate3d(${zoom.x}px, ${zoom.y}px, 0) scale(${zoom.scale})`,
            transformOrigin: 'center center',
            transition: isDragging ? 'none' : 'transform 120ms ease-out',
          }}
        >
          <div className="w-full max-w-4xl">{children}</div>
        </div>
      </div>

      <p className="text-center text-[11px] text-[#64748B] sm:hidden">
        Pinch or tap + / − to zoom · Drag to pan
      </p>
    </div>
  );
}
