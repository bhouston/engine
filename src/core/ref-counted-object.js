/**
 * Base class that implements reference counting for objects.
 *
 * @category Framework
 */
class RefCountedObject {
    /** @private */
    _refCount = 0;

    /**
     * Increments the reference counter.
     * @requires 0 <= this._refCount && this._refCount < 1e9 && Number.isInteger(this._refCount)
     * @ensures this._refCount === old(this._refCount) + 1
     */
    incRefCount() {
        this._refCount++;
    }

    /**
     * Decrements the reference counter.
     * @requires 0 <= this._refCount && this._refCount < 1e9 && Number.isInteger(this._refCount)
     * @ensures this._refCount === old(this._refCount) - 1
     */
    decRefCount() {
        this._refCount--;
    }

    /**
     * Gets the current reference count.
     *
     * @type {number}
     */
    get refCount() {
        return this._refCount;
    }
}

export { RefCountedObject };
