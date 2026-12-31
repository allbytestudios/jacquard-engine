/** Chance that can be repeated: the same seed always gives the same numbers, on every computer. Not for secrets. */
export class Random {
  private numbers: [number, number, number, number];

  /** Any text or number, also 0 and "". */
  constructor(readonly seed: string | number) {
    // cyrb128: spreads a text over four numbers.
    let a = 1779033703, b = 3144134277, c = 1013904242, d = 2773480762;
    for (const code of [...String(seed)].map((sign) => sign.codePointAt(0)!)) {
      a = b ^ Math.imul(a ^ code, 597399067);
      b = c ^ Math.imul(b ^ code, 2869860233);
      c = d ^ Math.imul(c ^ code, 951274213);
      d = a ^ Math.imul(d ^ code, 2716044179);
    }
    a = Math.imul(c ^ (a >>> 18), 597399067);
    b = Math.imul(d ^ (b >>> 22), 2869860233);
    c = Math.imul(a ^ (c >>> 17), 951274213);
    d = Math.imul(b ^ (d >>> 19), 2716044179);
    this.numbers = [(a ^ b ^ c ^ d) | 0, (b ^ a) | 0, (c ^ a) | 0, (d ^ a) | 0];
    for (let i = 0; i < 12; i++) this.next();
  }

  /** From 0 up to, but not including, 1. */
  next(): number {
    // sfc32
    let [a, b, c, d] = this.numbers;
    const sum = (((a + b) | 0) + d) | 0;
    d = (d + 1) | 0;
    a = b ^ (b >>> 9);
    b = (c + (c << 3)) | 0;
    c = (((c << 21) | (c >>> 11)) + sum) | 0;
    this.numbers = [a, b, c, d];
    return (sum >>> 0) / 4294967296;
  }

  /** Between two numbers. */
  between(from: number, to: number): number {
    return from + (to - from) * this.next();
  }

  /** A whole number, with both ends included, such as `whole(1, 6)` for a die. */
  whole(from: number, to: number): number {
    if (!Number.isInteger(from) || !Number.isInteger(to) || to < from) throw new Error(`whole needs two whole numbers with the smaller one first, not ${from} and ${to}`);
    return from + Math.floor(this.next() * (to - from + 1));
  }

  /** True this often: `chance(0.25)` is true about once in four times. */
  chance(share: number): boolean {
    return this.next() < share;
  }

  pick<T>(list: readonly T[]): T {
    if (list.length === 0) throw new Error("there is nothing to pick from an empty list");
    return list[this.whole(0, list.length - 1)]!;
  }

  /** A new list in another order. */
  shuffled<T>(list: readonly T[]): T[] {
    const result = [...list];
    for (let i = result.length - 1; i > 0; i--) {
      const other = this.whole(0, i);
      [result[i], result[other]] = [result[other]!, result[i]!];
    }
    return result;
  }

  /** Chance of its own for one part of the game, such as "loot", that uses none of these numbers. The same name gives the same numbers. */
  branch(name: string): Random {
    return new Random(`${this.seed}/${name}`);
  }

  /** Where it is, for saving a game and going on from there. */
  get state(): readonly number[] { return [...this.numbers]; }
  set state(numbers: readonly number[]) {
    if (numbers.length !== 4 || !numbers.every((number) => Number.isInteger(number))) throw new Error("this isn't the state of a Random");
    this.numbers = numbers.map((number) => number | 0) as typeof this.numbers;
  }
}
