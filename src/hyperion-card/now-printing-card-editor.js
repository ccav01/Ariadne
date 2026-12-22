class NowPrintingCardEditor extends HTMLElement {
  setConfig(config) {
    this.config = config;
  }
}
customElements.define('now-printing-card-editor', NowPrintingCardEditor);
