# VerifyScript contracts

The JSDoc comments of some functions in `src` contain contracts: `@requires` states what a function
needs, and `@ensures` states what it guarantees. VerifyScript proves them for all inputs.

Install the dependencies without lifecycle scripts, then run the check:

```sh
npm ci --ignore-scripts
npx verifyscript@0.0.22 check --isolated $(git grep -l '@ensures' -- src)
```

Expected result: `437 verified, 0 diagnostics`. To check a single file, name it in place of the list.

The contracts cover vectors, colors, curves, quaternions, boxes, spheres, planes and rays, texts,
paths and sorted lists, texture and vertex formats, render states, animation clips and
transitions, lights, cameras, batches of splats, and calculations of the components. A `@requires`
or a clause that is narrower than the documentation names a known limit of the function.
