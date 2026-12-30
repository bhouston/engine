/**
 * Wraps a source of asset data.
 *
 * @ignore
 */
class AssetFile {
    /** @type {string} */
    url = '';

    /** @type {string} */
    filename = '';

    /** @type {string|null} */
    hash = null;

    /** @type {number|null} */
    size = null;

    /** @type {object|null} */
    opt = null;

    /** @type {object|null} */
    contents = null;

    /**
     * @param {string} [url] - The url.
     * @param {string} [filename] - The file name.
     * @param {string|null} [hash] - The hash.
     * @param {number|null} [size] - The size in bytes.
     * @param {object|null} [opt] - The compression option.
     * @param {object|null} [contents] - The contents.
     */
    constructor(url = '', filename = '', hash = null, size = null, opt = null, contents = null) {
        this.url = url;
        this.filename = filename;
        this.hash = hash;
        this.size = size;
        this.opt = opt;
        this.contents = contents;
    }

    // Compare this AssetFile with another. Returns true if they have the same data
    // and false otherwise.
    equals(other) {
        return this.url === other.url &&
            this.filename === other.filename &&
            this.hash === other.hash &&
            this.size === other.size &&
            this.opt === other.opt &&
            this.contents === other.contents;
    }
}

export { AssetFile };
