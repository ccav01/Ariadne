import { test } from 'node:test';
import assert from 'node:assert';
import { Slicer } from '../src/slicer/index.js';

test('slicer builds args', () => {
  const s = new Slicer({ slicer: 'orca-slicer', configFile: 'test.ini' });
  const args = s.buildArgs('/tmp/test.stl', '/tmp/test.gcode', { layerHeight: 0.2 });
  assert.ok(args.includes('--no-gui'));
  assert.ok(args.includes('--layer-height'));
  assert.ok(args.includes('0.2'));
});
