import fs from "fs/promises";

const mod = (a: number, n: number) => ((a % n) + n) % n;

function* fromArray<T>(arr: T[]): Generator<T, any, any> {
  for (let i = 0; i < arr.length; i++) {
    yield arr[i];
  }
}

function* map<From, To>(
  it: Iterable<From, any, any>,
  fn: (el: From) => To
): Generator<To, any, any> {
  for (let element of it) {
    yield fn(element);
  }
}

type DialPosition = number;
type ZerosSeen = number;

function* handleSafe(
  initialNumber: DialPosition,
  moves: Iterable<number, any, undefined>
): Generator<[DialPosition, ZerosSeen], any, any> {
  let current = initialNumber;
  for (const move of moves) {
    const steps = Math.abs(move);
    // clicks needed to reach 0 for the first time (100 if we start at 0)
    const firstZero = move > 0 ? 100 - current : current === 0 ? 100 : current;
    const zeros =
      steps >= firstZero ? Math.floor((steps - firstZero) / 100) + 1 : 0;

    current = mod(current + move, 100);
    yield [current, zeros];
  }
}

function countIf<T>(
  it: Iterable<T, any, any>,
  cond: (el: T) => boolean
): number {
  let count = 0;

  for (let element of it) {
    if (cond(element)) {
      count++;
    }
  }

  return count;
}

const INPUT: string = await fs.readFile("./202501.input", { encoding: "utf8" });

console.log(
  countIf(
    handleSafe(
      50,
      map(fromArray(INPUT.split("\n").filter((x) => x.trim() !== "")), (el) =>
        parseInt(el.replace("R", "").replace("L", "-"), 10)
      )
    ),
    ([x, _zeros]) => x === 0
  )
);

const EXAMPLE = `L68
L30
R48
L5
R60
L55
L1
L99
R14
L82`;

function secondStar() {
  let count = 0;
  for (const [, zeros] of handleSafe(
    50,
    map(fromArray(INPUT.split("\n").filter((x) => x.trim() !== "")), (el) =>
      parseInt(el.replace("R", "").replace("L", "-"), 10)
    )
  )) {
    count += zeros; // no extra `if (dial === 0) count++`
  }
  console.log(count);
}

secondStar();
