import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CAMERA } from '../config/constants.js';
import { Events } from '../config/events.js';
import { easeInOutQuad } from '../utils/easing.js';

export class CameraController {
  constructor(container, domElement, eventBus) {
    this.container = container;
    this.eventBus = eventBus;
    this.is2D = false;

    const aspect = container.clientWidth / container.clientHeight;

    this.perspCamera = new THREE.PerspectiveCamera(
      CAMERA.FOV, aspect, CAMERA.NEAR, CAMERA.FAR,
    );
    this.perspCamera.position.copy(CAMERA.PERSPECTIVE_POS);
    this.perspCamera.lookAt(CAMERA.LOOK_AT);

    const f = CAMERA.ORTHO_FRUSTUM;
    this.orthoCamera = new THREE.OrthographicCamera(
      -f * aspect, f * aspect, f, -f, CAMERA.NEAR, CAMERA.FAR,
    );
    this.orthoCamera.position.copy(CAMERA.ORTHO_POS);
    this.orthoCamera.lookAt(CAMERA.LOOK_AT);

    this.activeCamera = this.perspCamera;

    this.perspControls = this._createControls(this.perspCamera, domElement, true);
    this.orthoControls = this._createControls(this.orthoCamera, domElement, false);
    this.orthoControls.enableRotate = false;
    this.orthoControls.enabled = false;

    this._anim = null;

    this.eventBus.on(Events.MODE_TOGGLE, () => this.toggle());
    window.addEventListener('resize', () => this._onResize());
  }

  get camera() {
    return this.activeCamera;
  }

  get controls() {
    return this.is2D ? this.orthoControls : this.perspControls;
  }

  toggle() {
    const target2D = !this.is2D;
    this.is2D = target2D;

    const fromPos = this.activeCamera.position.clone();
    const toPos = target2D
      ? CAMERA.ORTHO_POS.clone()
      : CAMERA.PERSPECTIVE_POS.clone();

    const nextCam = target2D ? this.orthoCamera : this.perspCamera;
    nextCam.position.copy(fromPos);
    nextCam.lookAt(CAMERA.LOOK_AT);

    this.activeCamera = nextCam;
    this.perspControls.enabled = !target2D;
    this.orthoControls.enabled = target2D;

    this._anim = { fromPos, toPos, start: performance.now() };

    this.eventBus.emit(Events.MODE_CHANGED, { is2D: target2D });
  }

  update() {
    if (this._anim) {
      const elapsed = performance.now() - this._anim.start;
      let t = Math.min(elapsed / CAMERA.ANIM_DURATION, 1);
      t = easeInOutQuad(t);

      this.activeCamera.position.lerpVectors(this._anim.fromPos, this._anim.toPos, t);
      this.activeCamera.lookAt(CAMERA.LOOK_AT);

      this.eventBus.emit(Events.MODE_ANIMATE, { is2D: this.is2D, t });

      if (t >= 1) this._anim = null;
    }

    this.controls.update();
  }

  _createControls(camera, domElement, enabled) {
    const ctrl = new OrbitControls(camera, domElement);
    ctrl.enableDamping = true;
    ctrl.target.copy(CAMERA.LOOK_AT);
    ctrl.enabled = enabled;
    return ctrl;
  }

  _onResize() {
    const { clientWidth: w, clientHeight: h } = this.container;
    const aspect = w / h;

    this.perspCamera.aspect = aspect;
    this.perspCamera.updateProjectionMatrix();

    const f = CAMERA.ORTHO_FRUSTUM;
    this.orthoCamera.left = -f * aspect;
    this.orthoCamera.right = f * aspect;
    this.orthoCamera.top = f;
    this.orthoCamera.bottom = -f;
    this.orthoCamera.updateProjectionMatrix();
  }
}
