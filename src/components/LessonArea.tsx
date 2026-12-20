import { useEffect, useState } from "react";
import { Layout } from "antd";

import Heatmap from "./Heatmap";

import { registerKey, updateClassName } from "../services/typing.service";

import { home_row_lessons } from "../lessons/home-row";
import "../styles/LessonArea.css";
import { useParams } from "react-router-dom";
import LessonComplete from "./LessonComplete";

export default function LessonArea() {
  const { lessonId } = useParams();
  const id = parseInt(lessonId ?? "1");
  return <LessonSession key={id} lessonId={id} />;
}

function LessonSession({ lessonId }: { lessonId: number }) {
  // TODO: This is dump. This is using the home row lessons array only.
  const lessonText = home_row_lessons[lessonId - 1].lessonContent;
  const [keyStrokes, setKeyStrokes] = useState<KeyboardEvent[]>([]);
  const expectedLetter: string = lessonText[keyStrokes.length];

  const isCompleted = keyStrokes.length >= lessonText.length;

  const letterSpans = Array.from(lessonText).map((char, index) => {
    const className: string = updateClassName(char, index, keyStrokes);
    return (
      <span key={index} className={className}>
        {char}
      </span>
    );
  });

  useEffect(() => {
    if (isCompleted) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      setKeyStrokes((prev) => registerKey(e, prev));
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isCompleted]);

  if (isCompleted) {
    return (
      <LessonComplete
        lessonId={lessonId}
        keyStrokes={keyStrokes}
        lessonText={lessonText}
        onRetry={() => setKeyStrokes([])}
      />
    );
  }

  return (
    <>
      <Layout>
        <div className="lesson-section">
          <div className="lesson-text">
            <p>{letterSpans}</p>
          </div>
          <div className="heatmap-section">
            <Heatmap expectedLetter={expectedLetter} />
          </div>
        </div>
      </Layout>
    </>
  );
}
