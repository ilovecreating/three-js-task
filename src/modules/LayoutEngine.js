import { LAYOUT } from '../config/constants.js';

export class LayoutEngine {
  static compute(places) {
    const { GAP, ROW_WIDTH } = LAYOUT;
    const positions = new Map();

    let cursorX = 0;
    let cursorZ = 0;
    let rowMaxDepth = 0;

    for (const place of places) {
      if (cursorX + place.width > ROW_WIDTH && cursorX > 0) {
        cursorZ += rowMaxDepth + GAP;
        cursorX = 0;
        rowMaxDepth = 0;
      }

      positions.set(place.id, {
        x: cursorX + place.width / 2,
        z: cursorZ + place.depth / 2,
      });

      cursorX += place.width + GAP;
      rowMaxDepth = Math.max(rowMaxDepth, place.depth);
    }

    const totalDepth = cursorZ + rowMaxDepth;
    const offsetX = ROW_WIDTH / 2;
    const offsetZ = totalDepth / 2;

    for (const pos of positions.values()) {
      pos.x -= offsetX;
      pos.z -= offsetZ;
    }

    return positions;
  }
}
