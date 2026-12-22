#!/usr/bin/env node
/**
 * Ariadne — 3D printing pipeline entry point
 */

import { Validator } from './validator/index.js';
import { Slicer } from './slicer/index.js';
import { Dispatcher } from './dispatcher/index.js';
import { WyzeWatcher } from './wyze/index.js';
import { HA_PACKAGE } from './ha-package/index.js';

export { Validator, Slicer, Dispatcher, WyzeWatcher, HA_PACKAGE };

// CLI
const cmd = process.argv[2];
if (cmd === 'watch') {
  const watcher = new WyzeWatcher();
  setInterval(async () => {
    const result = await watcher.sampleFrame('current');
    console.log('[watch]', result);
  }, 5000);
} else if (cmd === 'validate') {
  const validator = new Validator();
  // Demo validation
  const result = validator.validateJob({
    mesh: { dimensions: { x: 100, y: 100, z: 50 } },
    amsSlot: 1,
    material: 'PLA',
    gcode: 'M84\nG28'
  });
  console.log('[validate]', result);
} else {
  console.log('Usage: node src/index.js [watch|validate]');
}
