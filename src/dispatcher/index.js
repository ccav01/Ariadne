/**
 * Ariadne Dispatcher
 * LAN FTPS/MQTT print dispatch + Inbox→Done archiver + offline fallback.
 */

import { createClient } from 'mqtt';
import { FTPClient } from 'basic-ftp';
import { existsSync, rename } from 'fs';
import { join } from 'path';

export class Dispatcher {
  constructor(config = {}) {
    this.config = {
      ftps: config.ftps ?? { host: '192.168.1.140', port: 21, user: 'bambu', password: '' },
      mqtt: config.mqtt ?? { url: 'mqtt://192.168.1.140:1883', topic: 'bambu/print/start' },
      inboxDir: config.inboxDir ?? '/home/chris/3D Prints/Inbox',
      doneDir: config.doneDir ?? '/home/chris/3D Prints/Done',
      slicedDir: config.slicedDir ?? '/home/chris/3D Prints/Sliced',
      ...config
    };
    this.mqttClient = null;
  }

  async connect() {
    this.mqttClient = createClient(this.config.mqtt.url);
    await new Promise((resolve, reject) => {
      this.mqttClient.on('connect', resolve);
      this.mqttClient.on('error', reject);
    });
  }

  async dispatch(job) {
    const { stlPath, gcodePath, jobJson } = job;

    // 1. Upload G-code via FTPS
    const uploaded = await this.uploadGcode(gcodePath, job);
    if (!uploaded) {
      // Offline fallback: keep in inbox
      console.warn('[dispatch] Printer offline, queuing for retry');
      return { status: 'queued', reason: 'printer_offline' };
    }

    // 2. Send MQTT start command
    await this.sendMqttStart(job);

    // 3. Archive STL + job.json: Inbox → Done
    await this.archiveJob(stlPath, jobJson);

    return { status: 'dispatched' };
  }

  async uploadGcode(gcodePath, job) {
    if (!existsSync(gcodePath)) return false;
    try {
      const client = new FTPClient();
      await client.access(this.config.ftps);
      await client.uploadFrom(gcodePath, `jobs/${job.id}.gcode`);
      await client.close();
      return true;
    } catch (err) {
      console.error('[dispatch] FTPS upload failed:', err.message);
      return false;
    }
  }

  async sendMqttStart(job) {
    if (!this.mqttClient) return;
    this.mqttClient.publish(this.config.mqtt.topic, JSON.stringify({
      jobId: job.id,
      gcode: `jobs/${job.id}.gcode`,
      plate: job.plate ?? 1
    }));
  }

  async archiveJob(stlPath, jobJson) {
    const baseName = jobJson?.id ?? 'unknown';
    const srcStl = join(this.config.inboxDir, `${baseName}.stl`);
    const srcJob = join(this.config.inboxDir, `${baseName}.job.json`);
    const dstStl = join(this.config.doneDir, `${baseName}.stl`);
    const dstJob = join(this.config.doneDir, `${baseName}.job.json`);

    if (existsSync(srcStl)) rename(srcStl, dstStl);
    if (existsSync(srcJob)) rename(srcJob, dstJob);
  }

  async disconnect() {
    if (this.mqttClient) this.mqttClient.end();
  }
}

export default Dispatcher;
