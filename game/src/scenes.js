// Scene registry: one painter file per scene, each drawing the original
// picture or its altered twin. Render and the title cards ask here.
import { paintMarket } from './scene-market.js';
import { paintHarbor } from './scene-harbor.js';
import { paintGarden } from './scene-garden.js';
import { paintReef } from './scene-reef.js';
import { paintSnow } from './scene-snow.js';
import { paintBakery } from './scene-bakery.js';
import { PANEL_W, PANEL_H } from './levels.js';

const PAINTERS = {
  market: paintMarket,
  harbor: paintHarbor,
  garden: paintGarden,
  reef: paintReef,
  snow: paintSnow,
  bakery: paintBakery,
};

// Paint a scene into a fresh offscreen canvas at panel size. The renderer
// blits these into the panels and crops them for the zoom lens, so what the
// lens magnifies is exactly what the panel shows.
export function sceneCanvas(levelId, altered, t) {
  const cv = document.createElement('canvas');
  cv.width = PANEL_W; cv.height = PANEL_H;
  PAINTERS[levelId](cv.getContext('2d'), altered, t);
  return cv;
}

export function paintScene(ctx, levelId, altered, t) {
  PAINTERS[levelId](ctx, altered, t);
}
