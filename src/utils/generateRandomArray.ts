export default function generateRandomArray(
  wordCount: number,
  wordSize: number,
  lettersCount: number,
): number[][] {
  const min = 0;
  return Array.from({ length: wordCount }, () =>
    Array.from(
      { length: wordSize },
      () => Math.floor(Math.random() * (lettersCount - min + 1)) + min,
    ),
  );
}
