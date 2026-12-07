<div align="center">
  <img
    src="docs/assets/logo.svg"
    alt="map-extras — Utility functions for JavaScript Map — mapValues, filterEntries, merge, invert, and groupBy"
    width="720"
  >
</div>

<p align="center">
  <strong
    >Utility functions for JavaScript Map — mapValues, filterEntries, merge,
    invert, and groupBy</strong
  >
</p>

<p align="center">
  <a href="https://github.com/mstuart/map-extras/actions/workflows/main.yml"
    ><img
      src="https://github.com/mstuart/map-extras/actions/workflows/main.yml/badge.svg"
      alt="CI"
    ></a
  >
  <a href="LICENSE"
    ><img
      src="https://img.shields.io/badge/license-MIT-blue.svg"
      alt="License: MIT"
    ></a
  >
  <a href="https://www.npmjs.com/package/map-extras"
    ><img src="https://img.shields.io/npm/v/map-extras?label=npm" alt="npm"></a
  >
  <img
    src="https://img.shields.io/badge/node-%E2%89%A520-339933.svg"
    alt="Node 20+"
  >
  <a href="https://deepwiki.com/mstuart/map-extras"
    ><img src="https://deepwiki.com/badge.svg" alt="Ask DeepWiki"></a
  >
  <a href="https://socket.dev/npm/package/map-extras"
    ><img
      src="https://socket.dev/api/badge/npm/package/map-extras"
      alt="Socket"
    ></a
  >
</p>

---

## Install

```sh
npm install map-extras
```

## Usage

```js
import {
  mapValues,
  filterEntries,
  mergeMap,
  invertMap,
  groupBy,
} from "map-extras";

const prices = new Map([
  ["apple", 1],
  ["banana", 2],
  ["cherry", 3],
]);

mapValues(prices, (value) => value * 2);
//=> Map { 'apple' => 2, 'banana' => 4, 'cherry' => 6 }

filterEntries(prices, (value) => value > 1);
//=> Map { 'banana' => 2, 'cherry' => 3 }

mergeMap(prices, new Map([["date", 4]]));
//=> Map { 'apple' => 1, 'banana' => 2, 'cherry' => 3, 'date' => 4 }

invertMap(prices);
//=> Map { 1 => 'apple', 2 => 'banana', 3 => 'cherry' }

groupBy([1, 2, 3, 4], (x) => (x % 2 === 0 ? "even" : "odd"));
//=> Map { 'odd' => [1, 3], 'even' => [2, 4] }
```

## API

### mapValues(map, function_)

Returns a new Map with values transformed by `function_(value, key)`.

### filterEntries(map, shouldKeep)

Returns a new Map with entries where `shouldKeep(value, key)` is truthy.
In TypeScript, a predicate that narrows the key or value type also narrows
that type in the returned Map.

### mergeMap(...maps)

Returns a new Map merging all maps. Later maps override earlier values without moving existing keys: the result iterates keys in first-seen order across the input maps.

### invertMap(map)

Returns a new Map with keys and values swapped. When multiple input keys share
the same value, the last key encountered wins. Inverting twice only restores
the original entries when the input values are unique.

### groupBy(iterable, function_)

Returns a Map where keys are `function_(item)` results and values are arrays of items.
Consumes any iterable once, including generators. Groups appear in first-seen
key order, and items retain their input order within each group. Keys use
normal Map equality, so distinct object keys remain distinct.

## Related

- [set-extras](https://github.com/mstuart/set-extras) - Set algebra operations
- [iterable-ops](https://github.com/mstuart/iterable-ops) - Lazy utility functions for iterables

## License

MIT
