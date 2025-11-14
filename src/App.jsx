import { Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import CourseList from "./components/CourseList";
import CourseDetail from "./components/CourseDetail";
import NotFound from "./components/NotFound";

export default function App() {
  return (
    <div>
      <Navigation />

      <Routes>
        <Route path="/" element={<h1>Welcome to the University Portal</h1>} />
        <Route path="/catalog" element={<CourseList />} />

        {/* Dynamic Route */}
        <Route path="/course/:courseId" element={<CourseDetail />} />

        {/* Catch-all */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}
