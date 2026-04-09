import { App } from './core/App.js';

const container = document.getElementById('canvas-container');
const app = new App(container);

window.__app = app;
