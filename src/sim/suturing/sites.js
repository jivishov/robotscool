// Shared with the lesson rubric. Keep these dimensions independent of the 3D runtime.
// Robot coordinates in metres. The API exposes millimetres for move_to().
export const PAD = Object.freeze({
  halfWidth: 0.064,
  halfDepth: 0.083,
  height: 0.024,
  hover: 0.063,
});
export const SITES = Object.freeze(
  Object.fromEntries(
    ["A", "B"].flatMap((bank, column) =>
      [-0.019, 0, 0.019].map((y, i) => [
        bank + (i + 1),
        [(column ? 1 : -1) * 0.014, y, PAD.height],
      ]),
    ),
  ),
);
