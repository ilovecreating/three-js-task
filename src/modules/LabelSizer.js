import * as THREE from 'three';

const _a = new THREE.Vector3();
const _b = new THREE.Vector3();

export class LabelSizer {
  constructor(sceneBuilder, places) {
    this.enabled = false;
    this._entries = [];

    for (const place of places) {
      const mesh = sceneBuilder.meshById.get(place.id);
      if (!mesh) continue;
      const labelObj = mesh.children.find(c => c.isCSS2DObject);
      if (!labelObj) continue;

      this._entries.push({
        mesh,
        el: labelObj.element,
        halfWidth: place.width / 2,
      });
    }
  }

  update(camera, screenW, screenH) {
    if (!this.enabled) {
      for (const { el } of this._entries) {
        el.style.maxWidth = '';
      }
      return;
    }

    const halfW = screenW / 2;

    for (const { mesh, el, halfWidth } of this._entries) {
      _a.set(mesh.position.x - halfWidth, 0, mesh.position.z);
      _b.set(mesh.position.x + halfWidth, 0, mesh.position.z);

      _a.project(camera);
      _b.project(camera);

      const sxA = (_a.x * halfW) + halfW;
      const sxB = (_b.x * halfW) + halfW;

      const boxScreenWidth = Math.abs(sxB - sxA);
      const maxW = Math.max(40, boxScreenWidth - 8);
      el.style.maxWidth = `${maxW}px`;
    }
  }
}
