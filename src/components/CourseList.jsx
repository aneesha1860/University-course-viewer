import { Link } from "react-router-dom";
import { courses } from "../data/courses";

export default function CourseList() {
    return (
        <div className="course-list">
            <h2>Course Catalog</h2>

            <ul>
                {courses.map(course => (
                <li key={course.courseId} className="course-item">
                    <Link to={`/course/${course.courseId}`}>
                    {course.title}
                    </Link>
                    <p>{course.department}</p>
                </li>
                ))}
            </ul>
        </div>
    );
}
