import fs from "fs/promises";
import { o } from "node_modules/react-router/dist/development/index-react-server-client-IoJGLOqV.mjs";

const INPUT = await fs.readFile("./202503.input", { encoding: "utf8" });
const EXAMPLES: [string, number][] = [
  [
    `#...#
.....
.....
.....
#...#`,
    1,
  ],
  [
    `.#..#
  .....
  .....
  .#..#
  .....`,
    1,
  ],
  [
    `.....
  .....
  .##..
  .##..
  .....`,
    1,
  ],
  [
    `#.###
  .##.#
  ##.##
  .#.#.
  .##.#`,
    1,
  ],
  [
    `#..#
  .##.
  .##.
  #..#`,
    2,
  ],
  [
    `#.#.#
  .....
  #.#.#
  .....
  #.#.#`,
    5,
  ],
  [
    `#####
  #####
  #####
  #####
  #####`,
    30,
  ],
];

type Row = Set<number>;
type TrainMap = Map<number, Row>;

const createTrainMap = (): TrainMap => new Map<number, Row>();

const addToMap = (map: TrainMap, row: number, column: number): void => {
  let set: Row | undefined = map.get(row);
  if (set === undefined) {
    set = new Set<number>();
    map.set(row, set);
  }

  set.add(column);
};

const mapHasTree = (map: TrainMap, row: number, column: number): boolean =>
  map.get(row)?.has(column) || false;

const tap = <T>(value: T, ...args: any[]): T => {
  console.log("Value: ", value, ...args);
  return value;
};

const mapHasSquare = (
  map: TrainMap,
  row: number,
  colA: number,
  colB: number
): boolean => {
  const length = Math.abs(colB - colA);

  return (
    mapHasTree(map, row, colA) &&
    mapHasTree(map, row, colB) &&
    mapHasTree(map, row + length, colA) &&
    mapHasTree(map, row + length, colB)
  );
};

const mapHasGeneralSquare = (
  map: TrainMap,
  rowA: number,
  colA: number,
  rowB: number,
  colB: number
): boolean => {
  const dRow = rowB - rowA;
  const dCol = colB - colA;

  return (
    mapHasTree(map, rowA, colA) &&
    mapHasTree(map, rowB, colB) &&
    mapHasTree(map, rowA + dCol, colA - dRow) &&
    mapHasTree(map, rowB + dCol, colB - dRow)
  );
};

const getRowFromMap = (map: TrainMap, row: number): Row =>
  map.get(row) || new Set<number>();

const getMaxColumn = (map: TrainMap): number =>
  Math.max(...Array.from(map.values()).map((row) => Math.max(...row)));
const getMaxRow = (map: TrainMap): number => Math.max(...map.keys()); // quick and dirty

const inputToMap = (input: string): TrainMap => {
  return input
    .trim()
    .split("\n")
    .reduce((map: TrainMap, row: string, rowNumber: number) => {
      return row
        .trim()
        .split("")
        .reduce((map: TrainMap, cell: string, colNumber: number) => {
          if (cell === "#") {
            addToMap(map, rowNumber, colNumber);
          }
          return map;
        }, map);
    }, createTrainMap());
};

const numSquares = (input: string): number => {
  const map: TrainMap = inputToMap(input);
  const maxColumn = getMaxColumn(map);
  const maxRow = getMaxRow(map);
  let count = 0;

  for (let currentRow of map.keys()) {
    const row = Array.from(getRowFromMap(map, currentRow));
    for (let i = 0; i < row.length; i++) {
      for (let j = i + 1; j < row.length; j++) {
        if (mapHasSquare(map, currentRow, row[i], row[j])) {
          count += 1;
        }
      }
    }
  }

  return count;
};

const runExamples = () => {
  for (let [input, expected] of EXAMPLES) {
    const num = numSquares(input);
    if (num !== expected) {
      console.log(`Expected ${expected} squares, got ${num} for:`);
      console.log(input);
    }
  }
};

runExamples();
console.log("First start", numSquares(INPUT));

const secondStar = (input: string): number => {
  const map: TrainMap = inputToMap(input);
  const maxColumn = getMaxColumn(map);
  const maxRow = getMaxRow(map);
  let count = 0;

  for (let currentRow of map.keys()) {
    const row = Array.from(getRowFromMap(map, currentRow));
    for (let i = 0; i < row.length; i++) {
      for (let j = i + 1; j < row.length; j++) {
        if (mapHasSquare(map, currentRow, row[i], row[j])) {
          count += 1;
        }
      }
      for (let otherRow of map.keys()) {
        if (otherRow <= currentRow) {
          continue;
        }
        const otherRowValues = Array.from(getRowFromMap(map, otherRow));

        for (let j = 0; j < otherRowValues.length; j++) {
          if (row[i] >= otherRowValues[j]) {
            continue;
          }

          if (
            mapHasGeneralSquare(
              map,
              currentRow,
              row[i],
              otherRow,
              otherRowValues[j]
            )
          ) {
            count++;
          }
        }
      }
    }
  }

  return count;
};

console.log("Second start", secondStar(INPUT));
