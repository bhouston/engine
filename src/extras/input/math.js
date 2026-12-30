/**
 * Calculate the damp rate.
 *
 * @param {number} damping - The damping.
 * @param {number} dt - The delta time.
 * @returns {number} - The lerp rate.
 */
export function damp(damping, dt) {
    return 1 - Math.pow(damping, dt * 1000);
}
