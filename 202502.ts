import fs from "fs/promises";

const INPUT = (
  await fs.readFile("./202502.input", { encoding: "utf8" })
).trim();
const EXAMPLES: [string, number][] = [
  [
    `11-22,95-115,998-1012,1188511880-1188511890,222220-222224,1698522-1698528,446443-446449,38593856-38593862,565653-565659,824824821-824824827,2121212118-2121212124`,
    1227775554,
  ],
];

type Range = [string, string];
type SimplifiedRange = ["simple", string, string] | [];

const getFirstHalf = (s: string): string => s.slice(0, s.length / 2);
const getSecondHalf = (s: string): string => s.slice(s.length / 2);

const parse = (input: string): Range[] =>
  input.split(",").map((x) => x.split("-") as Range);

const feasibleMin = (min: string): string => {
  const firstPart = getFirstHalf(min);
  const secondPart = getSecondHalf(min);

  if (firstPart >= secondPart) {
    return min;
  }

  return `${(parseInt(firstPart, 10) + 1).toString()}${new Array(min.length / 2).fill(0).join("")}`;
};

const feasibleMax = (max: string): string => {
  const firstPart = getFirstHalf(max);
  const secondPart = getSecondHalf(max);

  if (firstPart <= secondPart) {
    return max;
  }

  return `${(parseInt(firstPart, 10) - 1).toString()}${new Array(max.length / 2).fill(9).join("")}`;
};

const simplifyRange = ([startingMin, startingMax]: Range): SimplifiedRange => {
  let min = startingMin;
  let max = startingMax;

  if (
    min.length % 2 === 1 &&
    max.length % 2 === 1 &&
    min.length === max.length
  ) {
    return [];
  }

  if (min.length % 2 === 1) {
    min = `1${new Array(min.length).fill(0).join("")}`;
  }

  if (max.length % 2 === 1) {
    max = new Array(max.length - 1).fill(9).join("");
  }

  return ["simple", feasibleMin(min), feasibleMax(max)];
};

const computeValidNumbersFirstStart = (range: SimplifiedRange): number[] => {
  const [_, init, end] = range;
  if (!init || !end) return [];

  const initHalf = parseInt(getFirstHalf(init), 10);
  const endHalf = parseInt(getFirstHalf(end), 10);

  const result = [];
  for (let i = initHalf; i <= endHalf; i++) {
    result.push(parseInt(`${i}${i}`, 10));
  }
  return result;
};

const tap = <T>(v: T, ...args: any[]): T => {
  console.log(v, ...args);
  return v;
};

const firstStar = (input: string): number =>
  parse(input)
    .map(simplifyRange)
    .flatMap(computeValidNumbersFirstStart)
    .reduce((acc, n) => acc + n, 0);

const runExamples = () => {
  for (let [input, expected] of EXAMPLES) {
    const actual = firstStar(input);
    if (actual !== expected) {
      console.log(
        "Expected ",
        expected,
        " but got ",
        actual,
        "(",
        expected - actual,
        ")",
      );
    }
  }
};

runExamples();
console.log(firstStar(INPUT));
