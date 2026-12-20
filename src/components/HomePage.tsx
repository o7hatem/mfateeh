import { Layout } from "antd";

import LessonSection from "./LessonSection";
import { home_row_lessons } from "../lessons/home-row";
import { type Lesson } from "../types";
import "../styles/HomePage.css";

const { Content } = Layout;

type HomeLessonSection = {
  id: string;
  header: string;
  lessons: Lesson[];
};

const LESSON_SECTIONS: HomeLessonSection[] = [
  {
    id: "home-row-primary",
    header: "الصف المرجعي",
    lessons: home_row_lessons,
  },
  {
    id: "home-row-practice",
    header: "الصف المرجعي",
    lessons: home_row_lessons,
  },
];

export default function HomePage() {
  return (
    <Content className="home-page">
      <div className="home-page-inner">
        {LESSON_SECTIONS.map((section) => (
          <section key={section.id} className="home-page-section">
            <LessonSection
              sectionHeader={section.header}
              sectionLessons={section.lessons}
            />
          </section>
        ))}
      </div>
    </Content>
  );
}
