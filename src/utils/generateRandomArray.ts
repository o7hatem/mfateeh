/**
 *
 * @param {number} wordCount: how many words to generate
 * @param {number} wordSize: the size of each word
 * @param {number} lettersCount: the number of character used in generating the lesson text.
 * @returns {number[][]}
 */
export default function generateRandomArray(
  wordCount: number,
  wordSize: number,
  lettersCount: number,
): number[][] {
  const min = 0;
  const max = lettersCount;
  return Array.from({ length: wordCount }, () =>
    Array.from(
      { length: wordSize },
      () => Math.floor(Math.random() * (max - min + 1)) + min,
    ),
  );
}
