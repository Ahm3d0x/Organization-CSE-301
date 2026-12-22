export const MIN_ZOOM = 1;
export const MAX_ZOOM = 4;
export const ZOOM_STEP = 0.5;
export const DOUBLE_CLICK_ZOOM = 2.25;

export interface PanOffset {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

export interface ZoomState {
  scale: number;
  x: number;
  y: number;
}

export const INITIAL_ZOOM_STATE: ZoomState = {
  scale: MIN_ZOOM,
  x: 0,
  y: 0,
};

export function clampScale(scale: number): number {
  if (!Number.isFinite(scale)) return MIN_ZOOM;
  return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Math.round(scale * 100) / 100));
}

export function getMaxPan(container: Size, scale: number): PanOffset {
  if (scale <= MIN_ZOOM) return { x: 0, y: 0 };
  const safeW = Math.max(0, container.width);
  const safeH = Math.max(0, container.height);
  return {
    x: (safeW * (scale - 1)) / 2,
    y: (safeH * (scale - 1)) / 2,
  };
}

export function clampPan(pan: PanOffset, container: Size, scale: number): PanOffset {
  if (scale <= MIN_ZOOM) return { x: 0, y: 0 };
  const max = getMaxPan(container, scale);
  return {
    x: Math.min(max.x, Math.max(-max.x, pan.x)),
    y: Math.min(max.y, Math.max(-max.y, pan.y)),
  };
}

/**
 * Zoom to `targetScale` while keeping the content point under `focalOffset`
 * (measured relative to the viewport center in CSS pixels) anchored in place.
 */
export function zoomAtPoint(
  current: ZoomState,
  targetScale: number,
  focalOffset: PanOffset,
  container: Size,
): ZoomState {
  const nextScale = clampScale(targetScale);
  if (nextScale <= MIN_ZOOM) {
    return INITIAL_ZOOM_STATE;
  }
  const ratio = nextScale / current.scale;
  const rawX = focalOffset.x - (focalOffset.x - current.x) * ratio;
  const rawY = focalOffset.y - (focalOffset.y - current.y) * ratio;
  const clamped = clampPan({ x: rawX, y: rawY }, container, nextScale);
  return { scale: nextScale, x: clamped.x, y: clamped.y };
}

export function stepZoom(current: ZoomState, delta: number, container: Size): ZoomState {
  return zoomAtPoint(current, current.scale + delta, { x: 0, y: 0 }, container);
}

export function toggleDoubleClickZoom(
  current: ZoomState,
  focalOffset: PanOffset,
  container: Size,
): ZoomState {
  if (current.scale > MIN_ZOOM + 0.05) {
    return INITIAL_ZOOM_STATE;
  }
  return zoomAtPoint(current, DOUBLE_CLICK_ZOOM, focalOffset, container);
}

export function formatZoomPercent(scale: number): string {
  return `${Math.round(clampScale(scale) * 100)}%`;
}
