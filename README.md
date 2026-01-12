# React Memoization Demo

A small React app that demonstrates memoization in functional components. It compares a plain implementation with a memoized one, showing render counters and expensive computations to make the performance impact visible.

## What it shows

- useMemo for expensive calculations and filtered data.
- useCallback for stable callbacks passed to children.
- React.memo to prevent unnecessary rerenders.
- Render counters for the list, rows, and the app.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Idea

The "Rerender without changes" button updates only a dummy state to trigger rerenders. In the memoized block, heavy calculations and list items remain stable, while the non-memoized block recomputes every time.
