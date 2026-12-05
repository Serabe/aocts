import fs from "fs/promises";

const INPUT = await fs.readFile("./202504.input", { encoding: "utf8" });

const EXAMPLES: [string, number][] = [
  // First star
  [
    `rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???`,
    16,
  ],

  // Second star
  [
    `rro??
?g
?g???
??r?????
??g?
??
yy?v?o
???v
b?g??
?y??v?or
????r?o
??
?????
?r??v?r`,
    16,
  ],
];

const isSamePattern = (values: [string, number][]): boolean => {
  const colors = new Set(values.map(([color, _idx]) => color));

  switch (colors.size) {
    case 1:
      return true;
    case 2:
      return colors.has("?");
    default:
      return false;
  }
};

const minInstructions = (line: string): number => {
  const colors: [string, number][] = line.split("").map((x, idx) => [x, idx]);

  for (let i = 1; i < line.length; i++) {
    const grouped: Record<number, [string, number][]> = Object.groupBy(
      colors,
      ([_color, idx]) => idx % i
    );

    const isValidLengthPattern = Object.values(grouped).every(
      (x: [string, number][]) => isSamePattern(x)
    );

    if (isValidLengthPattern) {
      return i;
    }
  }

  return line.length;
};

const firstStar = (input: string): number =>
  input.split("\n").reduce((acc, line) => acc + minInstructions(line), 0);

const secondStar = (input: string): number =>
  minInstructions(
    input
      .split("\n")
      .map((x) => x.trim())
      .join("")
  );

console.log("First Star");
console.log(firstStar(EXAMPLES[0][0]), EXAMPLES[0][1]);
console.log(firstStar(INPUT));

console.log("Second Star");
console.log(secondStar(EXAMPLES[1][0]), EXAMPLES[1][1]);
console.log(secondStar(INPUT));
