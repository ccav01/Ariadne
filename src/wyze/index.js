/**
 * Ariadne Wyze Watcher
 * Preflight snapshot, 2-frame debounce mid-print watcher, mute/cooldown.
 */

import sharp from 'sharp';

export class WyzeWatcher {
  constructor(config = {}) {
    this.config = {
      cameraEntity: config.cameraEntity ?? 'camera.a1_mini_wyze_plate',
      sampleInterval: config.sampleInterval ?? 120, // seconds
      badFrameThreshold: config.badFrameThreshold ?? 2,
      quietHours: config.quietHours ?? { start: '22:00', end: '07:00' },
      mutedJobs: new Set(),
      ...config
    };
    this.badFrameCount = 0;
    this.cooldownUntil = null;
  }

  async preflight() {
    try {
      const snapshot = await this.captureSnapshot();
      return { snapshot, verdict: 'ok', timestamp: new Date().toISOString() };
    } catch (err) {
      return { snapshot: null, verdict: 'UNAVAILABLE — MANUAL CHECK REQUIRED', timestamp: new Date().toISOString() };
    }
  }

  async captureSnapshot() {
    // TODO: Integrate with HA camera.a1_mini_wyze_plate via API
    // Return base64 image or URL
    return null;
  }

  async sampleFrame(jobId) {
    if (this.isMuted(jobId)) return { action: 'muted' };
    if (this.isQuietHours() && !this.isCritical()) return { action: 'suppressed' };

    const frame = await this.captureSnapshot();
    const bad = await this.analyzeFrame(frame);

    if (bad) {
      this.badFrameCount++;
      if (this.badFrameCount >= this.config.badFrameThreshold) {
        return { action: 'pause', reason: 'bad_frames', snapshot: frame };
      }
    } else {
      this.badFrameCount = 0;
    }

    return { action: 'continue' };
  }

  async analyzeFrame(frame) {
    if (!frame) return true; // Missing frame = bad
    // TODO: Use sharp to detect blur, low-light, or obstruction
    return false;
  }

  isQuietHours() {
    const now = new Date();
    const time = now.toTimeString().slice(0, 5);
    const { start, end } = this.config.quietHours;
    return time >= start || time <= end;
  }

  isCritical() {
    // Always alert for failures, auto-pauses, tangles, runouts
    return true;
  }

  mute(jobId, durationMs = 3600000) {
    this.mutedJobs.add(jobId);
    setTimeout(() => this.mutedJobs.delete(jobId), durationMs);
  }

  isMuted(jobId) {
    return this.mutedJobs.has(jobId);
  }
}

export default WyzeWatcher;
