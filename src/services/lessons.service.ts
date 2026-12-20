import generateRandomArray from "../utils/generateRandomArray";

/**
 * Creates a lesson text using of length `lessonSize`
 *
 * @param {string} letter: the character to learn
 * @param {number} lessonSize: the number of repetition for the character to learn
 *
 * @returns {string} : the lesson text
 *
 * @example
 * const lessonText = Type0LessonText('a');
 * console.log(lessonText) // "aaaaa"
 */
function Type0LessonText(letter: string, lessonSize: number = 5): string {
  return Array<string>(lessonSize).fill(letter).join("");
}

/**
 * Creates a lesson text using a fixed pattern
 *
 * @param {[string, string]} letters
 *
 * @returns {string} : the lesson text
 *
 * @example
 * const lessonText = Type1LessonText(['a', 'b']);
 * console.log(lessonText) // [a, b, b, b, a, a, a, b, a, b, a, b]
 */
function Type1LessonText(letters: [string, string]): string {
  const pattern: number[] = [0, 1, 1, 1, 0, 0, 0, 1, 0, 1, 0, 1];

  const lessonText = Array.from({ length: pattern.length }, (_, index) => {
    return letters[pattern[index]];
  });

  return lessonText.join("");
}

/**
 * Create a lesson text by creating a random array.
 *
 * As of right now, the generated lesson text and the length of the generated words are fixed.
 *
 * @param {string[]} letters: list of characters to be learned
 * @param {number} wordsCount: number of generated words from the given letters.
 * @param {number} wordSize: the size of each generated word.
 *
 * @returns {string} : the lesson text
 * @example
 * const lessonText = Type2LessonText(['a', 'b', 'c', 'd']);
 * console.log(lessonText) // [abda, abac, bcdd, ...
 */
function Type2LessonText(
  letters: string[],
  wordsCount: number = 12,
  wordSize: number = 4,
): string {
  const pattern: number[][] = generateRandomArray(
    wordsCount,
    wordSize,
    letters.length - 1,
  );

  const letterIndeces: string[][] = pattern.map((wordPattern) =>
    wordPattern.map((letterIndex) => letters[letterIndex]),
  );

  const words: string[] = letterIndeces.map((item) => item.join(""));

  return words.join(" ");
}

export { Type0LessonText, Type1LessonText, Type2LessonText };
