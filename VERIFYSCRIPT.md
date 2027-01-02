# VerifyScript contracts

The JSDoc comments of some functions in `src` contain contracts: `@requires` states what a function
needs, and `@ensures` states what it guarantees. The check uses the stated preconditions.

```sh
npm ci --ignore-scripts
npm run verify
```

The batch review verified 383 of the 437 tracked contract proofs. The remaining 54 proofs are still unresolved.

The contracts cover vectors, colors, curves, quaternions, boxes, spheres, planes and rays, texts,
paths and sorted lists, texture and vertex formats, render states, animation clips and
transitions, lights, cameras, batches of splats, and calculations of the components. A `@requires`
or a clause that is narrower than the documentation names a known limit of the function.
