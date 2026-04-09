import * as THREE from 'three';
import { CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';
import { SHOP, FLOOR, LABEL } from '../config/constants.js';

export class SceneBuilder {
  constructor() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x1a1a2e);

    this.meshById = new Map();
    this.dataByMesh = new Map();

    this._addLights();
  }

  build(places, positions) {
    this._addFloor(positions);

    for (const place of places) {
      const pos = positions.get(place.id);
      if (!pos) continue;

      const mesh = this._createShopMesh(place, pos);
      const label = this._createLabel(place);
      mesh.add(label);

      this.scene.add(mesh);
      this.meshById.set(place.id, mesh);
      this.dataByMesh.set(mesh, place);
    }
  }

  getInteractableMeshes() {
    return [...this.meshById.values()];
  }

  applyModeTransition(is2D, t) {
    const from = is2D ? SHOP.HEIGHT : SHOP.HEIGHT_2D;
    const to = is2D ? SHOP.HEIGHT_2D : SHOP.HEIGHT;
    const h = THREE.MathUtils.lerp(from, to, t);

    const scaleFrom = is2D ? 1 : SHOP.SCALE_2D;
    const scaleTo = is2D ? SHOP.SCALE_2D : 1;
    const xzScale = THREE.MathUtils.lerp(scaleFrom, scaleTo, t);

    const labelFrom = is2D ? LABEL.OFFSET_Y_3D : LABEL.OFFSET_Y_2D;
    const labelTo = is2D ? LABEL.OFFSET_Y_2D : LABEL.OFFSET_Y_3D;
    const labelY = THREE.MathUtils.lerp(labelFrom, labelTo, t);

    for (const mesh of this.meshById.values()) {
      mesh.scale.set(xzScale, h / SHOP.HEIGHT, xzScale);
      mesh.position.y = h / 2;

      const labelObj = mesh.children.find(c => c.isCSS2DObject);
      if (labelObj) {
        labelObj.position.y = labelY;
      }
    }
  }

  _addLights() {
    this.scene.add(new THREE.AmbientLight(0xffffff, 0.6));

    const dir = new THREE.DirectionalLight(0xffffff, 0.8);
    dir.position.set(30, 40, 20);
    this.scene.add(dir);
  }

  _addFloor(positions) {
    let minX = Infinity, maxX = -Infinity;
    let minZ = Infinity, maxZ = -Infinity;
    for (const { x, z } of positions.values()) {
      minX = Math.min(minX, x);
      maxX = Math.max(maxX, x);
      minZ = Math.min(minZ, z);
      maxZ = Math.max(maxZ, z);
    }

    const w = (maxX - minX) + FLOOR.PADDING * 2;
    const d = (maxZ - minZ) + FLOOR.PADDING * 2;

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(w, d),
      new THREE.MeshStandardMaterial({ color: FLOOR.COLOR, roughness: 0.9 }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.set((minX + maxX) / 2, -0.01, (minZ + maxZ) / 2);
    floor.name = '__floor';
    this.scene.add(floor);
  }

  _createShopMesh(place, pos) {
    const geo = new THREE.BoxGeometry(place.width, SHOP.HEIGHT, place.depth);
    const mat = new THREE.MeshStandardMaterial({
      color: place.color,
      roughness: 0.6,
      metalness: 0.1,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(pos.x, SHOP.HEIGHT / 2, pos.z);
    mesh.name = place.id;
    mesh.userData = {
      placeId: place.id,
      originalColor: place.color,
    };
    return mesh;
  }

  _createLabel(place) {
    const el = document.createElement('div');
    el.className = 'label';
    el.textContent = place.name;
    el.title = place.name;

    const label = new CSS2DObject(el);
    label.position.set(0, LABEL.OFFSET_Y_3D, 0);
    return label;
  }
}
