import { Events } from '../config/events.js';

export class UIManager {
  constructor(eventBus) {
    this.eventBus = eventBus;

    this.btn3D = document.getElementById('btn-3d');
    this.btn2D = document.getElementById('btn-2d');
    this.infoPanel = document.getElementById('info-panel');

    this._bindButtons();
    this._bindKeyboard();
    this._bindEvents();
  }

  _bindButtons() {
    this.btn3D.addEventListener('click', () => {
      if (this.btn2D.classList.contains('active')) {
        this.eventBus.emit(Events.MODE_TOGGLE);
      }
    });
    this.btn2D.addEventListener('click', () => {
      if (this.btn3D.classList.contains('active')) {
        this.eventBus.emit(Events.MODE_TOGGLE);
      }
    });
  }

  _bindKeyboard() {
    window.addEventListener('keydown', (e) => {
      if (e.code === 'Space' && e.target === document.body) {
        e.preventDefault();
        this.eventBus.emit(Events.MODE_TOGGLE);
      }
    });
  }

  _bindEvents() {
    this.eventBus.on(Events.MODE_CHANGED, ({ is2D }) => {
      this.btn3D.classList.toggle('active', !is2D);
      this.btn2D.classList.toggle('active', is2D);
    });

    this.eventBus.on(Events.SHOP_SELECT, ({ id, name, position }) => {
      this.infoPanel.innerHTML =
        `<strong>${name}</strong><br>` +
        `ID: ${id}<br>` +
        `Position: ${position.x.toFixed(1)}, ${position.z.toFixed(1)}`;
      this.infoPanel.classList.add('visible');
    });

    this.eventBus.on(Events.SHOP_DESELECT, () => {
      this.infoPanel.classList.remove('visible');
    });
  }
}
