// Check cluster centers in the map canvas, excluding the attribution strip.
export function hasVisiblePin(pins: { x: number; y: number }[], width: number, height: number) {
  return pins.some(({ x, y }) => x >= 0 && x < width && y >= 0 && y < height - 17);
}
