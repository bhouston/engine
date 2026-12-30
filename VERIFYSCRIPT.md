# VerifyScript contracts

The JSDoc comments of some functions in `src` contain contracts: `@requires` states what a function
needs, and `@ensures` states what it guarantees. VerifyScript proves them for all inputs.

Run the check after installing dependencies without lifecycle scripts.

```sh
npm run verify
```

Expected result: `437 verified, 0 diagnostics`.

The contracts cover vectors, colors, curves, quaternions, boxes, spheres, planes and rays, texts,
paths and sorted lists, texture and vertex formats, render states, animation clips and
transitions, lights, cameras, batches of splats, and calculations of the components. A `@requires`
or a clause that is narrower than the documentation names a known limit of the function.
