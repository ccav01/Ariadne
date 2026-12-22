import { test } from 'node:test';
import assert from 'node:assert';
import { Dispatcher } from '../src/dispatcher/index.js';

test('dispatcher queues when printer offline', async () => {
  const d = new Dispatcher({ ftps: { host: '192.0.2.1', port: 21 } });
  const result = await d.dispatch({
    id: 'test-1',
    stlPath: '/tmp/test.stl',
    gcodePath: '/tmp/test.gcode',
    jobJson: { id: 'test-1' }
  });
  assert.strictEqual(result.status, 'queued');
});
