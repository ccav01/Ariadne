/**
 * Ariadne Validator
 * Mesh validation, AMS mismatch guard, PETG moisture tracking,
 * PlateCycler C1M counter & G-code macro guard.
 */

import { readFileSync, existsSync } from 'fs';
import { spawn } from 'child_process';

export class Validator {
  constructor(config = {}) {
    this.config = {
      bedSize: { x: 180, y: 180, z: 180 },
      plateCyclerEnabled: config.plateCyclerEnabled ?? false,
      platesRemaining: config.platesRemaining ?? 0,
      amsSlots: config.amsSlots ?? [],
      installedNozzle: config.installedNozzle ?? '0.4mm',
      ...config
    };
  }

  validateJob(job) {
    const errors = [];
    const warnings = [];

    // 1. Mesh validation
    const meshErrors = this.validateMesh(job.mesh);
    errors.push(...meshErrors);

    // 2. AMS filament/nozzle mismatch guard
    const amsErrors = this.validateAmsMatch(job);
    errors.push(...amsErrors);

    // 3. PlateCycler counter
    if (this.config.plateCyclerEnabled) {
      const plateErrors = this.validatePlateCycler(job);
      errors.push(...plateErrors);
    }

    // 4. PETG moisture warning
    const moistureWarnings = this.checkMoisture(job);
    warnings.push(...moistureWarnings);

    // 5. G-code macro guard
    const gcodeErrors = this.validateGcodeMacros(job.gcode);
    errors.push(...gcodeErrors);

    return { valid: errors.length === 0, errors, warnings };
  }

  validateMesh(mesh) {
    const errors = [];
    if (!mesh) {
      errors.push('No mesh provided');
      return errors;
    }
    // Check bounds
    if (mesh.dimensions) {
      const { x, y, z } = mesh.dimensions;
      if (x > this.config.bedSize.x || y > this.config.bedSize.y || z > this.config.bedSize.z) {
        errors.push(`Mesh exceeds bed size: ${x}×${y}×${z}mm`);
      }
    }
    // TODO: Watertight check (requires trimesh)
    return errors;
  }

  validateAmsMatch(job) {
    const errors = [];
    const slot = this.config.amsSlots.find(s => s.id === job.amsSlot);
    if (!slot) {
      errors.push(`AMS slot ${job.amsSlot} not found`);
      return errors;
    }
    if (slot.filamentType !== job.material) {
      errors.push(`Filament mismatch: AMS slot ${job.amsSlot} has ${slot.filamentType}, job requires ${job.material}`);
    }
    // Nozzle mismatch
    if (slot.nozzle && slot.nozzle !== this.config.installedNozzle) {
      errors.push(`Nozzle mismatch: AMS expects ${slot.nozzle}, printer has ${this.config.installedNozzle}`);
    }
    return errors;
  }

  validatePlateCycler(job) {
    const errors = [];
    if (this.config.platesRemaining <= 0) {
      errors.push('PlateCycler stack empty: 0 plates remaining');
    }
    // TODO: Verify custom swap/eject G-code macros preserved
    return errors;
  }

  checkMoisture(job) {
    const warnings = [];
    const slot = this.config.amsSlots.find(s => s.id === job.amsSlot);
    if (!slot || !slot.loadedDate) return warnings;
    
    const loaded = new Date(slot.loadedDate);
    const now = new Date();
    const daysOpen = (now - loaded) / (1000 * 60 * 60 * 24);
    
    if (job.material === 'PETG' && daysOpen > 14) {
      warnings.push(`PETG in slot ${job.amsSlot} exposed ${Math.floor(daysOpen)} days (soft warning)`);
    }
    return warnings;
  }

  validateGcodeMacros(gcode) {
    const errors = [];
    if (!gcode) return errors;
    
    // Check for PlateCycler C1M custom macros when enabled
    if (this.config.plateCyclerEnabled) {
      const hasCustomSwap = gcode.includes('CUSTOM_SWAP') || gcode.includes('PLATE_CHANGER');
      const hasStockEnd = gcode.includes('M84') || gcode.includes('end.gcode');
      // TODO: More robust macro detection
    }
    return errors;
  }
}

export default Validator;
