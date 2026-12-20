import { Type1LessonText, Type2LessonText } from "../services/lessons.service";
import type { Lesson } from "../types";

export const home_row_lessons: Lesson[] = [
  {
    lessonIndex: 1,
    lessonName: "ب - ت",
    lessonContent: Type1LessonText(["ب", "ت"]),
  },
  {
    lessonIndex: 2,
    lessonName: "ي - ن",
    lessonContent: Type1LessonText(["ي", "ن"]),
  },
  {
    lessonIndex: 3,
    lessonName: "س - م",
    lessonContent: Type1LessonText(["س", "م"]),
  },
  {
    lessonIndex: 4,
    lessonName: "ش - ك",
    lessonContent: Type2LessonText(["ش", "ك"]),
  },
  {
    lessonIndex: 4,
    lessonName: "ا - ل",
    lessonContent: Type2LessonText(["ا", "ل"]),
  },
  {
    lessonIndex: 5,
    lessonName: "Words Text",
    lessonContent: Type2LessonText(["s", "l"]),
  },
];
