// Handles slider setup, value retrieval, and display updates for UI controls
class SliderController {
  constructor(configs) {
    // configs: [{sliderId, valueId, parse, toFixed}]
    this.sliders = {};
    configs.forEach((cfg) => {
      const slider = document.getElementById(cfg.sliderId);
      const value = document.getElementById(cfg.valueId);
      this.sliders[cfg.sliderId] = {
        slider,
        value,
        parse: cfg.parse || parseFloat,
        toFixed: cfg.toFixed || 2,
      };
      slider.addEventListener("input", () => {
        value.textContent = Number(slider.value).toFixed(cfg.toFixed || 2);
      });
      // Initialize display
      value.textContent = Number(slider.value).toFixed(cfg.toFixed || 2);
    });
  }

  getValue(sliderId) {
    const s = this.sliders[sliderId];
    return s.parse(s.slider.value);
  }

  setValue(sliderId, val) {
    const s = this.sliders[sliderId];
    s.slider.value = val;
    s.value.textContent = Number(val).toFixed(s.toFixed);
  }

  updateDisplays() {
    Object.values(this.sliders).forEach((s) => {
      s.value.textContent = Number(s.slider.value).toFixed(s.toFixed);
    });
  }
}

export default SliderController;
