export class SpatialIndex {
  constructor(cellSize = 10) {
    this.cellSize = cellSize;
    this.cells = new Map();
    this.byId = new Map();
  }

  insert(id, x, z, data) {
    const key = this._key(x, z);
    if (!this.cells.has(key)) this.cells.set(key, []);
    const entry = { id, x, z, data };
    this.cells.get(key).push(entry);
    this.byId.set(id, entry);
  }

  getById(id) {
    return this.byId.get(id) ?? null;
  }

  queryPoint(x, z) {
    return this.cells.get(this._key(x, z)) ?? [];
  }

  queryRect(minX, minZ, maxX, maxZ) {
    const results = [];
    const x0 = Math.floor(minX / this.cellSize);
    const z0 = Math.floor(minZ / this.cellSize);
    const x1 = Math.floor(maxX / this.cellSize);
    const z1 = Math.floor(maxZ / this.cellSize);

    for (let cx = x0; cx <= x1; cx++) {
      for (let cz = z0; cz <= z1; cz++) {
        const cell = this.cells.get(`${cx},${cz}`);
        if (cell) results.push(...cell);
      }
    }
    return results;
  }

  get size() {
    return this.byId.size;
  }

  _key(x, z) {
    return `${Math.floor(x / this.cellSize)},${Math.floor(z / this.cellSize)}`;
  }
}
