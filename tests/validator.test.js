import { test } from 'node:test';
import assert from 'node:assert';
import { Validator } from '../src/validator/index.js';

test('validator rejects oversized mesh', () => {
  const v = new Validator();
  const result = v.validateJob({
    mesh: { dimensions: { x: 200, y: 200, z: 200 } },
    amsSlot: 1,
    material: 'PLA'
  });
  assert.ok(!result.valid);
  assert.ok(result.errors.some(e => e.includes('exceeds bed size')));
});

test('validator detects AMS mismatch', () => {
  const v = new Validator({ amsSlots: [{ id: 1, filamentType: 'PLA' }] });
  const result = v.validateJob({
    mesh: { dimensions: { x: 100, y: 100, z: 50 } },
    amsSlot: 1,
    material: 'PETG'
  });
  assert.ok(!result.valid);
  assert.ok(result.errors.some(e => e.includes('Filament mismatch')));
});

test('validator blocks empty PlateCycler', () => {
  const v = new Validator({ plateCyclerEnabled: true, platesRemaining: 0 });
  const result = v.validateJob({
    mesh: { dimensions: { x: 100, y: 100, z: 50 } },
    amsSlot: 1,
    material: 'PLA'
  });
  assert.ok(!result.valid);
  assert.ok(result.errors.some(e => e.includes('empty')));
});
