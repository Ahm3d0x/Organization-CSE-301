import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampSheetOffset,
  computeBackdropOpacity,
  getCloseThreshold,
  shouldCloseSheet,
} from './bottomSheet';

test('clampSheetOffset prevents upward detachment and passes downward drag 1:1', () => {
  assert.equal(clampSheetOffset(-45), 0);
  assert.equal(clampSheetOffset(0), 0);
  assert.equal(clampSheetOffset(84), 84);
  assert.equal(clampSheetOffset(Number.NaN), 0);
});

test('getCloseThreshold scales with sheet height and stays within [72, 110]', () => {
  assert.equal(getCloseThreshold(200), 72);
  assert.equal(getCloseThreshold(400), 88);
  assert.equal(getCloseThreshold(700), 110);
  assert.equal(getCloseThreshold(0), 110);
});

test('shouldCloseSheet dismisses on distance threshold or downward flick', () => {
  assert.equal(shouldCloseSheet(50, 500, 0.1), false);
  assert.equal(shouldCloseSheet(120, 500, 0.0), true);
  assert.equal(shouldCloseSheet(40, 500, 0.6), true);
  assert.equal(shouldCloseSheet(20, 500, 0.9), false);
  assert.equal(shouldCloseSheet(-10, 500, 1.0), false);
});

test('computeBackdropOpacity fades smoothly toward 0.15 as drag approaches sheet height', () => {
  assert.equal(computeBackdropOpacity(0, 400), 1);
  assert.equal(computeBackdropOpacity(200, 400), 0.575);
  assert.equal(computeBackdropOpacity(400, 400), 0.15);
  assert.equal(computeBackdropOpacity(600, 400), 0.15);
});
