/**
 * Ariadne Slicer Wrapper
 * Headless OrcaSlicer / Bambu Studio CLI wrapper.
 */

import { spawn } from 'child_process';
import { existsSync } from 'fs';

export class Slicer {
  constructor(config = {}) {
    this.config = {
      slicer: config.slicer ?? 'orca-slicer', // or 'bambu-studio'
      configFile: config.configFile ?? null,
      printerProfile: config.printerProfile ?? 'Bambu A1 Mini',
      ...config
    };
  }

  async slice(stlPath, outputPath, options = {}) {
    if (!existsSync(stlPath)) {
      throw new Error(`STL not found: ${stlPath}`);
    }

    const args = this.buildArgs(stlPath, outputPath, options);
    return new Promise((resolve, reject) => {
      const proc = spawn(this.config.slicer, args, { stdio: 'pipe' });
      let stdout = '';
      let stderr = '';

      proc.stdout.on('data', (data) => { stdout += data.toString(); });
      proc.stderr.on('data', (data) => { stderr += data.toString(); });

      proc.on('close', (code) => {
        if (code === 0) {
          resolve({ success: true, output: stdout, gcode: outputPath });
        } else {
          reject(new Error(`Slicer failed (${code}): ${stderr}`));
        }
      });
    });
  }

  buildArgs(stlPath, outputPath, options) {
    const args = ['--no-gui', '--load', this.config.configFile, '--export-gcode', outputPath, stlPath];
    if (options.layerHeight) args.push('--layer-height', options.layerHeight);
    if (options.fillDensity) args.push('--fill-density', options.fillDensity);
    return args;
  }
}

export default Slicer;
