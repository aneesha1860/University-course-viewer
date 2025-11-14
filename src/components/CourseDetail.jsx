import { useParams } from "react-router-dom";
import { courses } from "../data/courses";

export default function CourseDetail() {
    const { courseId } = useParams();

    const course = courses.find(c => c.courseId === courseId);

    if (!course) {
        return <h2 className="not-found">Course Not Found</h2>;
    }

    return (
        <div className="course-detail">
            <h2>Course Detail</h2>
            <p><strong>Course ID:</strong> {courseId}</p>
            <p><strong>Title:</strong> {course.title}</p>
            <p><strong>Department:</strong> {course.department}</p>
        </div>
    );
}
