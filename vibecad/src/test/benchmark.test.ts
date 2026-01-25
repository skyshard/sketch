
import { describe, it } from 'vitest';
import { STLLoader } from 'three-stdlib';

// minimal ASCII STL
const stlString = `
solid cube
facet normal 0 0 0
    outer loop
        vertex 0 0 0
        vertex 1 0 0
        vertex 1 1 0
    endloop
endfacet
endsolid cube
`;

describe('STLLoader Performance', () => {
    it('measures instantiation vs reuse', () => {
        const iterations = 5000;

        // Baseline: New instance every time
        const start1 = performance.now();
        for (let i = 0; i < iterations; i++) {
            const loader = new STLLoader();
            loader.parse(stlString);
        }
        const end1 = performance.now();
        const duration1 = end1 - start1;
        console.log(`Instantiation every time: ${duration1.toFixed(2)}ms`);

        // Optimized: Reuse instance
        const loader = new STLLoader();
        const start2 = performance.now();
        for (let i = 0; i < iterations; i++) {
            loader.parse(stlString);
        }
        const end2 = performance.now();
        const duration2 = end2 - start2;
        console.log(`Reuse instance: ${duration2.toFixed(2)}ms`);

        // We expect reuse to be faster, but let's just log it.
        // In some JS engines object creation is very fast, but STLLoader might have internal initialization.
    });
});
