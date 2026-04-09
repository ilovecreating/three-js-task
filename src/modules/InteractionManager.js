import * as THREE from 'three';
import { INTERACTION } from '../config/constants.js';
import { Events } from '../config/events.js';

export class InteractionManager {
  constructor(container, cameraCtrl, sceneBuilder, eventBus) {
    this.container = container;
    this.cameraCtrl = cameraCtrl;
    this.sceneBuilder = sceneBuilder;
    this.eventBus = eventBus;

    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();

    this.hoveredMesh = null;
    this.selectedMesh = null;

    container.addEventListener('pointermove', (e) => this._onPointerMove(e));
    container.addEventListener('click', (e) => this._onClick(e));
  }

  _onPointerMove(e) {
    this._updatePointer(e);
    const hit = this._raycast();

    if (this.hoveredMesh && this.hoveredMesh !== hit) {
      this._restoreColor(this.hoveredMesh);
      this.container.style.cursor = 'default';
      this.eventBus.emit(Events.SHOP_HOVER, null);
    }

    if (hit && hit !== this.hoveredMesh) {
      if (hit !== this.selectedMesh) {
        hit.material.color.set(INTERACTION.HOVER_COLOR);
      }
      this.container.style.cursor = 'pointer';

      const data = this.sceneBuilder.dataByMesh.get(hit);
      this.eventBus.emit(Events.SHOP_HOVER, { id: data.id, mesh: hit });
    }

    this.hoveredMesh = hit;
  }

  _onClick(e) {
    this._updatePointer(e);
    const hit = this._raycast();

    if (this.selectedMesh) {
      this.selectedMesh.material.emissive.setHex(0x000000);
      this._restoreColor(this.selectedMesh);
      this.selectedMesh = null;
      this.eventBus.emit(Events.SHOP_DESELECT);
    }

    if (!hit) return;

    const data = this.sceneBuilder.dataByMesh.get(hit);
    if (!data) return;

    hit.material.emissive.setHex(INTERACTION.SELECT_EMISSIVE);
    this.selectedMesh = hit;

    const pos = hit.position;

    console.log(
      `[Selected] ID: ${data.id}, Name: ${data.name}, ` +
      `Position: (${pos.x.toFixed(1)}, ${pos.y.toFixed(1)}, ${pos.z.toFixed(1)})`,
    );

    this.eventBus.emit(Events.SHOP_SELECT, {
      id: data.id,
      name: data.name,
      mesh: hit,
      position: { x: pos.x, y: pos.y, z: pos.z },
    });
  }

  _updatePointer(e) {
    const rect = this.container.getBoundingClientRect();
    this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  }

  _raycast() {
    this.raycaster.setFromCamera(this.pointer, this.cameraCtrl.camera);
    const hits = this.raycaster.intersectObjects(
      this.sceneBuilder.getInteractableMeshes(),
      false,
    );
    return hits.length > 0 ? hits[0].object : null;
  }

  _restoreColor(mesh) {
    if (mesh === this.selectedMesh) return;
    mesh.material.color.setHex(mesh.userData.originalColor);
  }
}
