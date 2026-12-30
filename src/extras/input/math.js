/**
 * Calculate the damp rate.
 *
 * @param {number} damping - The damping.
 * @param {number} dt - The delta time.
 * @returns {number} - The lerp rate.
 * @requires 0 <= damping && damping <= 1 && 0 <= dt && dt <= 1000
 * @ensures implies(dt === 0, result === 0)
 */
export function damp(damping, dt) {
    return 1 - Math.pow(damping, dt * 1000);
}
