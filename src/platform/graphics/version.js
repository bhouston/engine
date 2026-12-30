class Version {
    globalId = 0;

    revision = 0;

    /**
     * @param {Version} other - The other version.
     * @returns {boolean} True if both are the same.
     * @ensures implies(result, this.globalId === other.globalId && this.revision === other.revision)
     * @ensures implies(this.revision !== other.revision, !result)
     */
    equals(other) {
        return this.globalId === other.globalId &&
               this.revision === other.revision;
    }

    /**
     * @param {Version} other - The version to copy.
     * @ensures Object.is(this.globalId, old(other.globalId)) && Object.is(this.revision, old(other.revision))
     */
    copy(other) {
        this.globalId = other.globalId;
        this.revision = other.revision;
    }

    /**
     * @ensures this.globalId === 0 && this.revision === 0
     */
    reset() {
        this.globalId = 0;
        this.revision = 0;
    }
}

export { Version };
