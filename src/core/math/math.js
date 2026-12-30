import { Debug } from '../debug.js';

const DEG_TO_RAD = Math.PI / 180;

const RAD_TO_DEG = 180 / Math.PI;

/**
 * Clamp a number between min and max inclusive.
 *
 * @param {number} value - Number to clamp.
 * @param {number} min - Min value.
 * @param {number} max - Max value.
 * @returns {number} The clamped value.
 * @requires !Number.isNaN(value) && min <= max
 * @ensures min <= result && result <= max
 * @ensures implies(min <= value && value <= max, result === value)
 * @ensures implies(value <= min, result === min)
 * @ensures implies(value >= max, result === max)
 * @example
 * math.clamp(5, 0, 10);  // returns 5
 * math.clamp(-5, 0, 10); // returns 0
 * math.clamp(15, 0, 10); // returns 10
 */
function clamp(value, min, max) {
    if (value >= max) return max;
    if (value <= min) return min;
    return value;
}

/**
 * Convert a 24-bit integer into an array of 3 bytes.
 *
 * @param {number} i - Number holding an integer value.
 * @returns {number[]} An array of 3 bytes.
 * @numeric int
 * @requires 0 <= i && i <= 0xffffff
 * @ensures result.length === 3
 * @ensures result[0] * 65536 + result[1] * 256 + result[2] === i
 * @example
 * // Set bytes to [0x11, 0x22, 0x33]
 * const bytes = math.intToBytes24(0x112233);
 */
function intToBytes24(i) {
    const r = (i >> 16) & 0xff;
    const g = (i >> 8) & 0xff;
    const b = (i) & 0xff;

    return [r, g, b];
}

/**
 * Convert a 32-bit integer into an array of 4 bytes.
 *
 * @param {number} i - Number holding an integer value.
 * @returns {number[]} An array of 4 bytes.
 * @numeric int
 * @requires 0 <= i && i <= 0xffffffff
 * @ensures result.length === 4
 * @ensures result[0] * 16777216 + result[1] * 65536 + result[2] * 256 + result[3] === i
 * @example
 * // Set bytes to [0x11, 0x22, 0x33, 0x44]
 * const bytes = math.intToBytes32(0x11223344);
 */
function intToBytes32(i) {
    const r = (i >> 24) & 0xff;
    const g = (i >> 16) & 0xff;
    const b = (i >> 8) & 0xff;
    const a = (i) & 0xff;

    return [r, g, b, a];
}

/**
 * Convert 3 8 bit Numbers into a single unsigned 24 bit Number.
 *
 * @param {number} r - A single byte (0-255).
 * @param {number} g - A single byte (0-255).
 * @param {number} b - A single byte (0-255).
 * @returns {number} A single unsigned 24 bit Number.
 * @example
 * // Set result1 to 0x112233 from an array of 3 values
 * const result1 = math.bytesToInt24([0x11, 0x22, 0x33]);
 *
 * // Set result2 to 0x112233 from 3 discrete values
 * const result2 = math.bytesToInt24(0x11, 0x22, 0x33);
 */
function bytesToInt24(r, g, b) {
    if (r.length) {
        b = r[2];
        g = r[1];
        r = r[0];
    }
    return ((r << 16) | (g << 8) | b);
}

/**
 * Convert 4 1-byte Numbers into a single unsigned 32bit Number.
 *
 * @param {number} r - A single byte (0-255).
 * @param {number} g - A single byte (0-255).
 * @param {number} b - A single byte (0-255).
 * @param {number} a - A single byte (0-255).
 * @returns {number} A single unsigned 32bit Number.
 * @example
 * // Set result1 to 0x11223344 from an array of 4 values
 * const result1 = math.bytesToInt32([0x11, 0x22, 0x33, 0x44]);
 *
 * // Set result2 to 0x11223344 from 4 discrete values
 * const result2 = math.bytesToInt32(0x11, 0x22, 0x33, 0x44);
 */
function bytesToInt32(r, g, b, a) {
    if (r.length) {
        a = r[3];
        b = r[2];
        g = r[1];
        r = r[0];
    }

    // Why ((r << 24)>>>0)?
    // << operator uses signed 32 bit numbers, so 128<<24 is negative.
    // >>> used unsigned so >>>0 converts back to an unsigned.
    // See https://stackoverflow.com/questions/1908492/unsigned-integer-in-javascript
    return ((r << 24) | (g << 16) | (b << 8) | a) >>> 0;
}

/**
 * Calculates the linear interpolation of two numbers.
 *
 * @param {number} a - Number to linearly interpolate from.
 * @param {number} b - Number to linearly interpolate to.
 * @param {number} alpha - The interpolation factor, clamped to the range 0 to 1.
 * @returns {number} The linear interpolation of two numbers.
 * @requires Number.isFinite(a) && Number.isFinite(b) && !Number.isNaN(alpha)
 * @requires Number.isFinite(b - a)
 * @ensures implies(alpha <= 0, result === a)
 * @example
 * math.lerp(0, 10, 0);   // returns 0
 * math.lerp(0, 10, 0.5); // returns 5
 * math.lerp(0, 10, 1);   // returns 10
 */
function lerp(a, b, alpha) {
    return a + (b - a) * clamp(alpha, 0, 1);
}

/**
 * Calculates the unclamped linear interpolation of two numbers.
 *
 * @param {number} a - Number to linearly interpolate from.
 * @param {number} b - Number to linearly interpolate to.
 * @param {number} alpha - The interpolation factor. Values outside the range 0 to 1 extrapolate
 * beyond a or b.
 * @returns {number} The linear interpolation of two numbers.
 * @requires Number.isFinite(a) && Number.isFinite(b) && Number.isFinite(b - a)
 * @ensures implies(alpha === 0, result === a)
 * @ensures implies(a === 0 && b === 10 && alpha === 1.5, result === 15) && implies(a === 0 && b === 10 && alpha === -0.5, result === -5)
 * @example
 * math.lerpUnclamped(0, 10, -0.5); // returns -5
 * math.lerpUnclamped(0, 10, 0.5);  // returns 5
 * math.lerpUnclamped(0, 10, 1.5);  // returns 15
 */
function lerpUnclamped(a, b, alpha) {
    return a + (b - a) * alpha;
}

/**
 * Calculates the linear interpolation of two angles ensuring that interpolation is correctly
 * performed across the 360 to 0 degree boundary. Angles are supplied in degrees, and the
 * interpolation always takes the shortest path (at most 180 degrees) from a to b, however many
 * full turns apart they are. The result is not wrapped, so it can be outside the 0 to 360
 * range.
 *
 * @param {number} a - Angle (in degrees) to linearly interpolate from.
 * @param {number} b - Angle (in degrees) to linearly interpolate to.
 * @param {number} alpha - The value controlling the result of interpolation. When alpha is 0,
 * a is returned. When alpha is 1, b is returned. Between 0 and 1, a linear interpolation
 * between a and b is returned. alpha is clamped between 0 and 1.
 * @returns {number} The linear interpolation of two angles.
 * @example
 * math.lerpAngle(350, 10, 0.5); // returns 360 (shortest path crosses 360/0 boundary)
 * math.lerpAngle(0, 90, 0.5);   // returns 45
 * math.lerpAngle(0, 720, 0.5);  // returns 0 (720 is the same angle as 0)
 */
function lerpAngle(a, b, alpha) {
    // wrap the difference to [-180, 180] so the shortest path is used
    let diff = (b - a) % 360;
    if (diff > 180) {
        diff -= 360;
    } else if (diff < -180) {
        diff += 360;
    }
    return lerp(a, a + diff, clamp(alpha, 0, 1));
}

/**
 * Returns true if argument is a power-of-two and false otherwise.
 *
 * @param {number} x - Number to check for power-of-two property.
 * @returns {boolean} true if power-of-two and false otherwise.
 * @requires Number.isInteger(x) && 0 <= x && x <= 4294967296
 * @ensures implies(result, x > 0)
 * @ensures implies(x === 3 || x === 6 || x === 100, !result)
 * @ensures implies(x === 1 || x === 2 || x === 1024 || x === 2147483648, result)
 * @example
 * math.isPowerOfTwo(32); // returns true
 * math.isPowerOfTwo(17); // returns false
 */
function isPowerOfTwo(x) {
    return ((x !== 0) && !(x & (x - 1)));
}

/**
 * @param {number} x - Number to check for power-of-two property.
 * @returns {boolean} true if power-of-two and false otherwise.
 * @deprecated Use {@link math.isPowerOfTwo} instead.
 * @ignore
 */
function powerOfTwo(x) {
    Debug.deprecated('math.powerOfTwo is deprecated. Use math.isPowerOfTwo instead.');
    return isPowerOfTwo(x);
}

/**
 * Returns the next power of 2 for the specified value.
 *
 * @param {number} val - The value for which to calculate the next power of 2.
 * @returns {number} The next power of 2.
 * @requires Number.isInteger(val) && 1 <= val && val <= 1073741824
 * @ensures result >= val
 * @ensures implies(val === 5, result === 8)
 * @example
 * math.nextPowerOfTwo(17); // returns 32
 * math.nextPowerOfTwo(32); // returns 32
 */
function nextPowerOfTwo(val) {
    val--;
    val |= (val >> 1);
    val |= (val >> 2);
    val |= (val >> 4);
    val |= (val >> 8);
    val |= (val >> 16);
    val++;
    return val;
}

/**
 * Returns the nearest (smaller or larger) power of 2 for the specified value.
 *
 * @param {number} val - The value for which to calculate the nearest power of 2.
 * @returns {number} The nearest power of 2.
 * @requires val >= 1 && Number.isFinite(val)
 * @ensures result >= 0
 * @example
 * math.nearestPowerOfTwo(17); // returns 16
 * math.nearestPowerOfTwo(24); // returns 32
 */
function nearestPowerOfTwo(val) {
    return Math.pow(2, Math.round(Math.log2(val)));
}

/**
 * Return a pseudo-random number between min and max. The number generated is in the range
 * [min, max), that is inclusive of the minimum but exclusive of the maximum.
 *
 * @param {number} min - Lower bound for range.
 * @param {number} max - Upper bound for range.
 * @returns {number} Pseudo-random number between the supplied range.
 * @example
 * math.random(0, 10); // returns a random number between 0 and 10
 */
function random(min, max) {
    const diff = max - min;
    return Math.random() * diff + min;
}

/**
 * The function interpolates smoothly between two input values based on a third one that should
 * be between the first two. The returned value is clamped between 0 and 1.
 *
 * The slope (i.e. derivative) of the smoothstep function starts at 0 and ends at 0. This makes
 * it easy to create a sequence of transitions using smoothstep to interpolate each segment
 * rather than using a more sophisticated or expensive interpolation technique.
 *
 * See https://en.wikipedia.org/wiki/Smoothstep for more details.
 *
 * @param {number} min - The value of x at which the result is 0. Can be greater than max for a
 * falling ramp.
 * @param {number} max - The value of x at which the result is 1.
 * @param {number} x - The value to interpolate.
 * @returns {number} The smoothly interpolated value clamped between zero and one.
 * @requires Number.isFinite(min) && Number.isFinite(max) && Number.isFinite(x)
 * @requires Number.isFinite(max - min) && Number.isFinite(x - min)
 * @ensures implies(min === max && x <= min, result === 0)
 * @ensures implies(min === max && x > min, result === 1)
 * @example
 * math.smoothstep(0, 10, 5); // returns 0.5
 */
function smoothstep(min, max, x) {
    if (min === max) return x <= min ? 0 : 1;

    x = clamp((x - min) / (max - min), 0, 1);

    return x * x * (3 - 2 * x);
}

/**
 * An improved version of the {@link math.smoothstep} function which has zero 1st and 2nd order
 * derivatives at t=0 and t=1.
 *
 * See https://en.wikipedia.org/wiki/Smoothstep#Variations for more details.
 *
 * @param {number} min - The value of x at which the result is 0. Can be greater than max for a
 * falling ramp.
 * @param {number} max - The value of x at which the result is 1.
 * @param {number} x - The value to interpolate.
 * @returns {number} The smoothly interpolated value clamped between zero and one.
 * @requires Number.isFinite(min) && Number.isFinite(max) && Number.isFinite(x)
 * @requires Number.isFinite(max - min) && Number.isFinite(x - min)
 * @ensures implies(min === max && x <= min, result === 0)
 * @ensures implies(min === max && x > min, result === 1)
 * @example
 * math.smootherstep(0, 10, 5); // returns 0.5
 */
function smootherstep(min, max, x) {
    if (min === max) return x <= min ? 0 : 1;

    x = clamp((x - min) / (max - min), 0, 1);

    return x * x * x * (x * (x * 6 - 15) + 10);
}

/**
 * Rounds a number up to nearest multiple.
 *
 * @param {number} numToRound - The number to round up.
 * @param {number} multiple - The multiple to round up to.
 * @returns {number} A number rounded up to nearest multiple.
 * @numeric int
 * @requires 1 <= multiple && multiple <= 1000000 && 0 <= numToRound && numToRound <= 1000000000
 * @ensures result >= numToRound
 * @ensures result - numToRound < multiple
 * @ensures result % multiple === 0
 * @example
 * math.roundUp(17, 4); // returns 20
 * math.roundUp(16, 4); // returns 16
 */
function roundUp(numToRound, multiple) {
    if (multiple === 0) {
        return numToRound;
    }
    return Math.ceil(numToRound / multiple) * multiple;
}

/**
 * Checks whether a given number resides between two other given numbers.
 *
 * @param {number} num - The number to check the position of.
 * @param {number} a - The first upper or lower threshold to check between.
 * @param {number} b - The second upper or lower threshold to check between.
 * @param {boolean} inclusive - If true, a num param which is equal to a or b will return true.
 * @returns {boolean} true if between or false otherwise.
 * @requires !Number.isNaN(num) && !Number.isNaN(a) && !Number.isNaN(b)
 * @ensures implies(!inclusive && (num === a || num === b), !result)
 * @ensures implies(inclusive && (num === a || num === b), result)
 * @ensures implies(result, (a <= num && num <= b) || (b <= num && num <= a))
 * @ignore
 */
function between(num, a, b, inclusive) {
    const min = Math.min(a, b);
    const max = Math.max(a, b);
    return inclusive ? num >= min && num <= max : num > min && num < max;
}

/**
 * Math API.
 *
 * @namespace
 * @category Math
 */
const math = {
    /**
     * Conversion factor between degrees and radians.
     *
     * @type {number}
     */
    DEG_TO_RAD,

    /**
     * Conversion factor between radians and degrees.
     *
     * @type {number}
     */
    RAD_TO_DEG,

    clamp,

    intToBytes24,

    intToBytes32,

    bytesToInt24,

    bytesToInt32,

    lerp,

    lerpUnclamped,

    lerpAngle,

    isPowerOfTwo,

    powerOfTwo,

    nextPowerOfTwo,

    nearestPowerOfTwo,

    random,

    smoothstep,

    smootherstep,

    roundUp,

    between
};

export { math, clamp, isPowerOfTwo, lerp, roundUp, DEG_TO_RAD, RAD_TO_DEG };
