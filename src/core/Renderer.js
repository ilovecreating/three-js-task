import * as THREE from 'three';
import { CSS2DRenderer } from 'three/addons/renderers/CSS2DRenderer.js';

export class Renderer {
  constructor(container) {
    this.container = container;

    this.webgl = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.webgl.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.webgl.setSize(container.clientWidth, container.clientHeight);
    this.webgl.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(this.webgl.domElement);

    this.css2d = new CSS2DRenderer();
    this.css2d.setSize(container.clientWidth, container.clientHeight);
    this.css2d.domElement.classList.add('css2d-layer');
    container.appendChild(this.css2d.domElement);

    window.addEventListener('resize', () => this.resize());
  }

  get domElement() {
    return this.webgl.domElement;
  }

  resize() {
    const { clientWidth: w, clientHeight: h } = this.container;
    this.webgl.setSize(w, h);
    this.css2d.setSize(w, h);
  }

  render(scene, camera) {
    this.webgl.render(scene, camera);
    this.css2d.render(scene, camera);
  }

  dispose() {
    this.webgl.dispose();
    this.container.removeChild(this.webgl.domElement);
    this.container.removeChild(this.css2d.domElement);
  }
}
