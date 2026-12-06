import { expectError, expectType } from "tsd";
import {
  filterEntries,
  groupBy,
  invertMap,
  mapValues,
  mergeMap,
} from "./index.js";

declare const readonlyMap: ReadonlyMap<string, number>;
expectType<Map<string, number>>(mapValues(readonlyMap, (value) => value));

const numberMap = new Map([
  ["a", 1],
  ["b", 2],
]);

expectType<Map<string, number>>(mapValues(numberMap, (value) => value * 2));
expectType<Map<string, string>>(mapValues(numberMap, (value) => `v${value}`));
expectType<Map<string, number>>(filterEntries(numberMap, (value) => value > 1));
expectType<Map<string, number>>(filterEntries(numberMap, (value) => value));
const mixedValues = new Map<string, number | undefined>([
  ["a", 1],
  ["b", undefined],
]);
expectType<Map<string, number>>(
  filterEntries(mixedValues, (value): value is number => value !== undefined)
);
const mixedKeys = new Map<string | number, boolean>([
  ["a", true],
  [2, false],
]);
expectType<Map<string, boolean>>(
  filterEntries(
    mixedKeys,
    (_value, key): key is string => typeof key === "string"
  )
);
expectType<Map<string, number>>(mergeMap(numberMap, new Map([["c", 3]])));
expectType<Map<number, string>>(invertMap(numberMap));
const groupFunction = (x: number): string => (x > 1 ? "big" : "small");
expectType<Map<string, number[]>>(groupBy([1, 2, 3], groupFunction));

expectError(mapValues("not a map", (x) => x));
expectError(filterEntries("not a map", (x) => x));

expectType<Map<string | number, string | number>>(
  mergeMap(new Map([["a", 1]]), new Map([[2, "b"]]))
);
