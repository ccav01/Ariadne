/**
 * Now Printing Card for Hyperion Kitchen Board
 * Standalone custom card — drop into HA config/www/hyperion/
 */

class NowPrintingCard extends HTMLElement {
  setConfig(config) {
    this.config = {
      cameraEntity: config.cameraEntity ?? 'camera.a1_mini_wyze_plate',
      progressEntity: config.progressEntity ?? 'sensor.a1_mini_print_progress',
      etaEntity: config.etaEntity ?? 'sensor.a1_mini_print_eta',
      partEntity: config.partEntity ?? 'sensor.a1_mini_part_name',
      ...config
    };
    this.attachShadow({ mode: 'open' });
    this.render();
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; --card-bg: rgba(30,30,30,0.85); --card-border: 1px solid rgba(255,255,255,0.08); --accent: #ff9500; }
        ha-card { background: var(--card-bg); border: var(--card-border); border-radius: 16px; padding: 16px; backdrop-filter: blur(12px); }
        .header { display: flex; justify-content: space-between; margin-bottom: 12px; }
        .project { font-weight: 600; color: var(--accent); font-size: 0.85em; letter-spacing: 0.05em; }
        .part { font-size: 0.9em; opacity: 0.8; }
        .body { display: flex; align-items: center; gap: 16px; }
        .camera { position: relative; width: 120px; height: 90px; border-radius: 8px; overflow: hidden; background: #000; }
        .plate-thumb { width: 100%; height: 100%; object-fit: cover; }
        .live-badge { position: absolute; top: 4px; left: 4px; background: #ff9500; color: white; padding: 2px 6px; border-radius: 4px; font-size: 0.65em; font-weight: bold; }
        .progress-ring { position: relative; width: 60px; height: 60px; }
        .progress-ring svg { transform: rotate(-90deg); }
        .ring-bg { fill: none; stroke: rgba(255,255,255,0.1); stroke-width: 3; }
        .ring-fg { fill: none; stroke: var(--accent); stroke-width: 3; transition: stroke-dasharray 0.5s ease; }
        .progress-text { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-size: 0.85em; font-weight: 600; }
        .eta { display: flex; flex-direction: column; }
        .eta-label { font-size: 0.7em; opacity: 0.6; }
        .eta-value { font-size: 1em; font-weight: 500; }
        .footer { display: flex; justify-content: space-between; align-items: center; margin-top: 12px; }
        .ams-dots { display: flex; gap: 6px; }
        .dot { width: 12px; height: 12px; border-radius: 50%; background: var(--color, #ccc); opacity: 0.4; }
        .dot.active { opacity: 1; box-shadow: 0 0 0 2px var(--accent); }
        .temps { display: flex; gap: 8px; }
        .chip { background: rgba(255,255,255,0.08); padding: 2px 8px; border-radius: 4px; font-size: 0.75em; }
        [hidden] { display: none !important; }
      </style>
      <ha-card>
        <div class="now-printing" id="root">
          <div class="header">
            <span class="project">PROJECT ARIADNE</span>
            <span class="part" id="part">Idle</span>
          </div>
          <div class="body">
            <div class="camera">
              <img class="plate-thumb" id="camera" src="" alt="Plate" />
              <span class="live-badge" id="badge">LIVE</span>
            </div>
            <div class="progress-ring">
              <svg viewBox="0 0 36 36">
                <path class="ring-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                <path class="ring-fg" id="ring" stroke-dasharray="0, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              </svg>
              <div class="progress-text" id="progressText">0%</div>
            </div>
            <div class="eta">
              <span class="eta-label">ETA</span>
              <span class="eta-value" id="eta">--:--</span>
            </div>
          </div>
          <div class="footer">
            <div class="ams-dots" id="ams">
              <span class="dot active" style="--color: #00ff00">1</span>
              <span class="dot" style="--color: #ff0000">2</span>
              <span class="dot" style="--color: #0000ff">3</span>
              <span class="dot" style="--color: #ffff00">4</span>
            </div>
            <div class="temps" id="temps">
              <span class="chip nozzle">Nozzle: --°C</span>
              <span class="chip bed">Bed: --°C</span>
            </div>
          </div>
        </div>
      </ha-card>
    `;
  }

  set hass(hass) {
    this._hass = hass;
    this.update();
  }

  update() {
    if (!this._hass) return;
    const root = this.shadowRoot?.getElementById('root');
    if (!root) return;

    const progress = this._hass.states[this.config.progressEntity]?.state ?? '0';
    const eta = this._hass.states[this.config.etaEntity]?.state ?? '--:--';
    const part = this._hass.states[this.config.partEntity]?.state ?? 'Idle';
    const isPrinting = progress > 0 && progress < 100;

    root.hidden = !isPrinting;
    if (!isPrinting) return;

    const ring = this.shadowRoot.getElementById('ring');
    const progressText = this.shadowRoot.getElementById('progressText');
    const etaEl = this.shadowRoot.getElementById('eta');
    const partEl = this.shadowRoot.getElementById('part');

    if (ring) ring.setAttribute('stroke-dasharray', `${progress}, 100`);
    if (progressText) progressText.textContent = `${progress}%`;
    if (etaEl) etaEl.textContent = eta;
    if (partEl) partEl.textContent = part;
  }

  static getConfigElement() {
    return document.createElement('now-printing-card-editor');
  }
}

customElements.define('now-printing-card', NowPrintingCard);

console.info('Now Printing Card loaded');
