// Mouse, touch and keyboard input, translated into game actions.
// Canvas coordinates are always the fixed 1280x720 stage, however the
// window is sized; the stage letterboxes to fit.
export function attachInput(canvas, actions) {
  function stagePoint(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) / rect.width * 1280,
      y: (event.clientY - rect.top) / rect.height * 720,
    };
  }
  canvas.addEventListener('pointerdown', (event) => {
    const p = stagePoint(event);
    actions.click(p.x, p.y);
  });
  canvas.addEventListener('pointermove', (event) => {
    const p = stagePoint(event);
    actions.hover(p.x, p.y);
  });
  canvas.addEventListener('pointerleave', () => actions.hover(-1, -1));
  window.addEventListener('keydown', (event) => {
    const key = event.key;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' ', 'Tab'].includes(key)) {
      event.preventDefault();
    }
    actions.key(key, event.shiftKey);
  });
}

export function fitStage(canvas) {
  const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
  canvas.style.width = `${Math.floor(1280 * scale)}px`;
  canvas.style.height = `${Math.floor(720 * scale)}px`;
  canvas.style.left = `${Math.floor((window.innerWidth - 1280 * scale) / 2)}px`;
  canvas.style.top = `${Math.floor((window.innerHeight - 720 * scale) / 2)}px`;
  canvas.style.position = 'fixed';
}
