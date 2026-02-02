## 2025-05-15 - Viewport Optimization
**Learning:** 3D Viewport components (using `@react-three/fiber`) are expensive to re-render because they reconstruct the WebGL context or at least the scene graph. When they are children of a high-frequency updating parent (like `App` with chat streaming), they must be memoized.
**Action:** Always wrap heavy 3D components in `React.memo` if they depend on stable props like `mesh` data, especially when the parent component manages rapidly changing state like input fields or streaming tokens.

## 2025-05-15 - Gitignore Pitfall
**Learning:** The root `.gitignore` contains a generic `lib/` rule which recursively ignores `src/lib/` in subdirectories (like `vibecad/src/lib/`). This can lead to missing source files in the repo.
**Action:** When adding files to a `lib/` directory, use `git add -f` to force inclusion, or update `.gitignore` to be more specific (e.g., `/lib/`). Check for missing dependencies or files when imports fail unexpectedly.
