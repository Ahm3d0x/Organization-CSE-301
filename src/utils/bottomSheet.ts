/**
 * Pure geometry and gesture helpers for the draggable bottom-sheet drawer.
 */

export const SHEET_CLOSE_MIN_PX = 72;
export const SHEET_CLOSE_MAX_PX = 110;
export const SHEET_CLOSE_RATIO = 0.22;
export const SHEET_FLICK_MIN_PX = 36;
export const SHEET_FLICK_VELOCITY = 0.45; // px/ms

/**
 * Clamp vertical drag offset so the sheet stays anchored to the bottom edge
 * when pushed upward and follows downward pulls 1:1.
 */
export function clampSheetOffset(rawDeltaY: number): number {
  if (!Number.isFinite(rawDeltaY) || rawDeltaY <= 0) return 0;
  return rawDeltaY;
}

/**
 * Compute the distance threshold (in px) required to dismiss a sheet of a given height.
 */
export function getCloseThreshold(sheetHeight: number): number {
  if (!Number.isFinite(sheetHeight) || sheetHeight <= 0) return SHEET_CLOSE_MAX_PX;
  return Math.min(SHEET_CLOSE_MAX_PX, Math.max(SHEET_CLOSE_MIN_PX, sheetHeight * SHEET_CLOSE_RATIO));
}

/**
 * Decide whether releasing a drag should dismiss the bottom sheet.
 */
export function shouldCloseSheet(
  offsetY: number,
  sheetHeight: number,
  velocityPxPerMs: number
): boolean {
  const safeOffset = clampSheetOffset(offsetY);
  if (safeOffset >= getCloseThreshold(sheetHeight)) {
    return true;
  }
  const safeVelocity = Number.isFinite(velocityPxPerMs) ? velocityPxPerMs : 0;
  return safeOffset >= SHEET_FLICK_MIN_PX && safeVelocity >= SHEET_FLICK_VELOCITY;
}

/**
 * Compute backdrop opacity multiplier (0.15 to 1) as the sheet is dragged downward.
 */
export function computeBackdropOpacity(offsetY: number, sheetHeight: number): number {
  const safeOffset = clampSheetOffset(offsetY);
  const safeHeight = Number.isFinite(sheetHeight) && sheetHeight > 0 ? sheetHeight : 400;
  const progress = Math.min(1, safeOffset / safeHeight);
  return Number((1 - progress * 0.85).toFixed(3));
}
