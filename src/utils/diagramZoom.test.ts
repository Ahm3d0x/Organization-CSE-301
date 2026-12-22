import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_ZOOM_STATE,
  MAX_ZOOM,
  MIN_ZOOM,
  clampPan,
  clampScale,
  formatZoomPercent,
  getMaxPan,
  stepZoom,
  toggleDoubleClickZoom,
  zoomAtPoint,
} from './diagramZoom.ts';

const BOX = { width: 800, height: 500 };

test('clampScale enforces bounds and rounds cleanly', () => {
  assert.equal(clampScale(0.2), MIN_ZOOM);
  assert.equal(clampScale(10), MAX_ZOOM);
  assert.equal(clampScale(Number.NaN), MIN_ZOOM);
  assert.equal(clampScale(1.756), 1.76);
});

test('getMaxPan and clampPan lock translation to 0 at 1x zoom', () => {
  assert.deepEqual(getMaxPan(BOX, 1), { x: 0, y: 0 });
  assert.deepEqual(clampPan({ x: 120, y: -80 }, BOX, 1), { x: 0, y: 0 });
});

test('clampPan bounds drag offset inside scaled viewport limits', () => {
  assert.deepEqual(getMaxPan(BOX, 2), { x: 400, y: 250 });
  assert.deepEqual(clampPan({ x: 999, y: -999 }, BOX, 2), { x: 400, y: -250 });
  assert.deepEqual(clampPan({ x: -120, y: 90 }, BOX, 2), { x: -120, y: 90 });
});

test('zoomAtPoint anchors the focal pixel while scaling', () => {
  const next = zoomAtPoint(INITIAL_ZOOM_STATE, 2, { x: 100, y: -50 }, BOX);
  assert.equal(next.scale, 2);
  // Content point at focal (100, -50) moved from 100 -> 200, so offset shifts by -100
  assert.equal(next.x, -100);
  assert.equal(next.y, 50);
});

test('stepZoom zooms back to origin when stepping down to 1x', () => {
  const zoomed = stepZoom(INITIAL_ZOOM_STATE, 1, BOX);
  assert.equal(zoomed.scale, 2);
  const panned = { ...zoomed, x: 180, y: -90 };
  const reset = stepZoom(panned, -1, BOX);
  assert.deepEqual(reset, INITIAL_ZOOM_STATE);
});

test('toggleDoubleClickZoom zooms in around point and resets cleanly', () => {
  const inState = toggleDoubleClickZoom(INITIAL_ZOOM_STATE, { x: 40, y: 20 }, BOX);
  assert.equal(inState.scale, 2.25);
  assert.ok(inState.x < 0 && inState.y < 0);
  const outState = toggleDoubleClickZoom(inState, { x: 0, y: 0 }, BOX);
  assert.deepEqual(outState, INITIAL_ZOOM_STATE);
});

test('formatZoomPercent formats scale values as integer percentages', () => {
  assert.equal(formatZoomPercent(1), '100%');
  assert.equal(formatZoomPercent(2.25), '225%');
  assert.equal(formatZoomPercent(9), '400%');
});
