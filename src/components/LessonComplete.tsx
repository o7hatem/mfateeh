import { Button, Layout, Result, Space, Statistic } from "antd";
import { useNavigate } from "react-router-dom";
import { home_row_lessons } from "../lessons/home-row";

type LessonCompleteProps = {
  lessonId: number;
  lessonText: string;
  keyStrokes: KeyboardEvent[];
  onRetry: () => void;
};

export default function LessonComplete({
  lessonId,
  lessonText,
  keyStrokes,
  onRetry,
}: LessonCompleteProps) {
  const navigate = useNavigate();

  const correctCount = Array.from(lessonText).filter(
    (char, index) => keyStrokes[index]?.key === char,
  ).length;
  const accuracy = Math.round((correctCount / lessonText.length) * 100);
  const errors = lessonText.length - correctCount;

  const hasNextLesson = lessonId < home_row_lessons.length;

  return (
    <Layout>
      <Result
        status="success"
        title="أحسنت! تم إنهاء الدرس"
        subTitle={`الدرس رقم ${lessonId}`}
        extra={[
          <Button key="retry" onClick={onRetry}>
            إعادة الدرس
          </Button>,
          hasNextLesson && (
            <Button
              key="next"
              type="primary"
              onClick={() => navigate(`/lesson/${lessonId + 1}`)}
            >
              الدرس التالي
            </Button>
          ),
          <Button key="home" onClick={() => navigate("/")}>
            الصفحة الرئيسية
          </Button>,
        ]}
      >
        <Space size="large" style={{ justifyContent: "center", width: "100%" }}>
          <Statistic title="الدقة" value={accuracy} suffix="%" />
          <Statistic title="الأخطاء" value={errors} />
        </Space>
      </Result>
    </Layout>
  );
}
