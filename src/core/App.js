import { EventBus } from './EventBus.js';
import { Renderer } from './Renderer.js';
import { Events } from '../config/events.js';
import { SPATIAL } from '../config/constants.js';

import { generatePlaces } from '../modules/ShopData.js';
import { LayoutEngine } from '../modules/LayoutEngine.js';
import { SceneBuilder } from '../modules/SceneBuilder.js';
import { CameraController } from '../modules/CameraController.js';
import { InteractionManager } from '../modules/InteractionManager.js';
import { UIManager } from '../modules/UIManager.js';
import { LabelSizer } from '../modules/LabelSizer.js';
import { SpatialIndex } from '../utils/SpatialIndex.js';

export class App {
  constructor(container) {
    this.container = container;

    this.eventBus = new EventBus();
    this.renderer = new Renderer(container);

    this.places = generatePlaces(100);
    this.positions = LayoutEngine.compute(this.places);
    this.spatialIndex = this._buildSpatialIndex();

    this.sceneBuilder = new SceneBuilder();
    this.sceneBuilder.build(this.places, this.positions);

    this.cameraCtrl = new CameraController(
      container,
      this.renderer.domElement,
      this.eventBus,
    );

    this.interaction = new InteractionManager(
      container,
      this.cameraCtrl,
      this.sceneBuilder,
      this.eventBus,
    );

    this.ui = new UIManager(this.eventBus);
    this.labelSizer = new LabelSizer(this.sceneBuilder, this.places);

    this.eventBus.on(Events.MODE_ANIMATE, ({ is2D, t }) => {
      this.sceneBuilder.applyModeTransition(is2D, t);
    });

    this.eventBus.on(Events.MODE_CHANGED, ({ is2D }) => {
      this.labelSizer.enabled = is2D;
      document.body.classList.toggle('mode-2d', is2D);
    });

    this._animate = this._animate.bind(this);
    this._animate();

    this.eventBus.emit(Events.READY);
  }

  _animate() {
    requestAnimationFrame(this._animate);
    this.cameraCtrl.update();
    this.labelSizer.update(
      this.cameraCtrl.camera,
      this.container.clientWidth,
      this.container.clientHeight,
    );
    this.renderer.render(this.sceneBuilder.scene, this.cameraCtrl.camera);
  }

  _buildSpatialIndex() {
    const index = new SpatialIndex(SPATIAL.CELL_SIZE);
    for (const place of this.places) {
      const pos = this.positions.get(place.id);
      index.insert(place.id, pos.x, pos.z, place);
    }
    return index;
  }
}
