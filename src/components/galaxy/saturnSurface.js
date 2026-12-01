import * as THREE from "three";

// Saturn's surface is drawn pixel by pixel, which is slow.
// We draw it a few rows at a time while the browser is idle
// (e.g. on the Welcome screen) so Home opens without freezing.

const WIDTH = 1024;
const HEIGHT = 512;

let canvas = null;
let image = null;
let nextRow = 0;
let scheduled = false;

function start() {

  if (canvas) return;

  canvas = document.createElement("canvas");

  canvas.width = WIDTH;
  canvas.height = HEIGHT;

  image = canvas
    .getContext("2d")
    .createImageData(WIDTH, HEIGHT);
}

// Natural Saturn atmospheric bands for one row
function drawRow(y) {

  const v = y / HEIGHT;

  for (let x = 0; x < WIDTH; x++) {

    const u = x / WIDTH * Math.PI * 2;

    const warp =
      Math.sin(u * 3 + v * 19) * 0.8 +
      Math.sin(u * 7 - v * 31) * 0.3;

    const bands =
      0.55 +
      0.15 * Math.sin(v * 83 + warp) +
      0.08 * Math.sin(v * 190 + warp) +
      0.035 * Math.sin(v * 420);

    const clouds =
      0.025 * Math.sin(u * 13 + v * 80) +
      0.025 * Math.cos(u * 21 - v * 90);

    const value = THREE.MathUtils.clamp(
      bands + clouds,
      0,
      1
    );

    const i = (y * WIDTH + x) * 4;

    image.data[i] = 155 + value * 95;
    image.data[i + 1] = 130 + value * 100;
    image.data[i + 2] = 98 + value * 105;
    image.data[i + 3] = 255;
  }
}

function finish() {

  while (nextRow < HEIGHT) {
    drawRow(nextRow++);
  }

  if (image) {
    canvas.getContext("2d").putImageData(image, 0, 0);
    image = null;
  }
}

// Start drawing in the background during idle time
export function prepareSaturnSurface() {

  start();

  if (scheduled || nextRow >= HEIGHT) return;

  scheduled = true;

  const idle =
    window.requestIdleCallback ||
    ((callback) => setTimeout(
      () => callback({ timeRemaining: () => 8 }),
      16
    ));

  function work(deadline) {

    while (
      nextRow < HEIGHT &&
      deadline.timeRemaining() > 2
    ) {
      drawRow(nextRow++);
    }

    if (nextRow < HEIGHT) {
      idle(work);
    } else {
      finish();
      scheduled = false;
    }
  }

  idle(work);
}

// Get the finished surface (finishes any rows left over)
export function getSaturnSurface() {

  start();
  finish();

  return canvas;
}
