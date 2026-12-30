import { Version } from './version.js';

let idCounter = 0;

class VersionedObject {
    constructor() {
        // Increment the global object ID counter
        idCounter++;

        // Create a version for this object
        this.version = new Version();

        // Set the unique object ID
        this.version.globalId = idCounter;
    }

    /**
     * @requires Number.isInteger(this.version.revision) && Math.abs(this.version.revision) <= 1000000000
     * @ensures this.version.revision === old(this.version.revision) + 1
     */
    increment() {
        // Increment the revision number
        this.version.revision++;
    }
}

export { VersionedObject };
