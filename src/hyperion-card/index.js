/**
 * Ariadne Hyperion "Now Printing" Card
 * Floating showcase card for Hyperion Kitchen Board.
 */

export const NOW_PRINTING_CARD = {
  tag: 'now-printing-card',
  template: `
    <ha-card>
      <div class="now-printing" hidden>
        <div class="header">
          <span class="project">PROJECT ARIADNE</span>
          <span class="part">Part Name</span>
        </div>
        <div class="body">
          <div class="camera">
            <img src="" alt="Plate preview" class="plate-thumb" />
            <span class="live-badge">LIVE</span>
          </div>
          <div class="progress-ring">
            <svg viewBox="0 0 36 36">
              <path class="ring-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              <path class="ring-fg" stroke-dasharray="0, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            </svg>
            <span class="progress-text">0%</span>
          </div>
          <div class="eta">
            <span class="eta-label">ETA</span>
            <span class="eta-value">--:--</span>
          </div>
        </div>
        <div class="footer">
          <div class="ams-dots">
            <span class="dot active" style="--color: #00ff00">1</span>
            <span class="dot" style="--color: #ff0000">2</span>
            <span class="dot" style="--color: #0000ff">3</span>
            <span class="dot" style="--color: #ffff00">4</span>
          </div>
          <div class="temps">
            <span class="chip nozzle">Nozzle: 0°C</span>
            <span class="chip bed">Bed: 0°C</span>
          </div>
        </div>
      </div>
    </ha-card>
  `,
  styles: `
    :host { --card-border-radius: 16px; }
    .now-printing { position: relative; padding: 16px; }
    .header { display: flex; justify-content: space-between; margin-bottom: 12px; }
    .project { font-weight: 600; color: var(--primary-color); }
    .part { font-size: 0.9em; opacity: 0.8; }
    .body { display: flex; align-items: center; gap: 16px; }
    .camera { position: relative; width: 120px; height: 90px; border-radius: 8px; overflow: hidden; }
    .plate-thumb { width: 100%; height: 100%; object-fit: cover; }
    .live-badge { position: absolute; top: 4px; left: 4px; background: #ff9500; color: white; padding: 2px 6px; border-radius: 4px; font-size: 0.7em; font-weight: bold; }
    .progress-ring { position: relative; width: 60px; height: 60px; }
    .progress-ring svg { transform: rotate(-90deg); }
    .ring-bg { fill: none; stroke: rgba(255,255,255,0.1); stroke-width: 3; }
    .ring-fg { fill: none; stroke: #ff9500; stroke-width: 3; }
    .progress-text { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-size: 0.9em; font-weight: 600; }
    .eta { display: flex; flex-direction: column; }
    .eta-label { font-size: 0.7em; opacity: 0.6; }
    .eta-value { font-size: 1.1em; font-weight: 500; }
    .footer { display: flex; justify-content: space-between; align-items: center; margin-top: 12px; }
    .ams-dots { display: flex; gap: 6px; }
    .dot { width: 12px; height: 12px; border-radius: 50%; background: var(--color, #ccc); opacity: 0.4; }
    .dot.active { opacity: 1; box-shadow: 0 0 0 2px var(--primary-color); }
    .temps { display: flex; gap: 8px; }
    .chip { background: rgba(255,255,255,0.1); padding: 2px 8px; border-radius: 4px; font-size: 0.8em; }
  `,
  stateConfig: [
    { attribute: 'progress', selector: '.ring-fg', style: 'stroke-dasharray: var(--progress), 100;' },
    { attribute: 'progress_text', selector: '.progress-text', text: true },
    { attribute: 'eta', selector: '.eta-value', text: true },
    { attribute: 'part_name', selector: '.part', text: true },
    { attribute: 'hidden', selector: ':host', hidden: true }
  ]
};

export default NOW_PRINTING_CARD;
