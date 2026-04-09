import * as THREE from 'three';

export const LAYOUT = Object.freeze({
  GAP: 1.5,
  ROW_WIDTH: 60,
});

export const SHOP = Object.freeze({
  HEIGHT: 2,
  HEIGHT_2D: 0.1,
  SCALE_2D: 0.85,
});

export const CAMERA = Object.freeze({
  PERSPECTIVE_POS: new THREE.Vector3(0, 45, 55),
  ORTHO_POS: new THREE.Vector3(0, 80, 0.01),
  LOOK_AT: new THREE.Vector3(0, 0, 0),
  FOV: 50,
  NEAR: 0.1,
  FAR: 500,
  ORTHO_FRUSTUM: 50,
  ANIM_DURATION: 800,
});

export const INTERACTION = Object.freeze({
  HOVER_COLOR: 0xffffff,
  SELECT_EMISSIVE: 0x335599,
});

export const LABEL = Object.freeze({
  OFFSET_Y_3D: 2.3,
  OFFSET_Y_2D: 0.3,
});

export const FLOOR = Object.freeze({
  PADDING: 15,
  COLOR: 0x2a2a3e,
});

export const SPATIAL = Object.freeze({
  CELL_SIZE: 10,
});
