// pages/CoursePage.tsx
import { useState } from "react";
import { Course } from "../types/course";
import CourseTable from "../components/CourseTable";
import CourseForm from "../components/CourseForm";
import CourseFilter from "../components/CourseFilter";
import * as service from "../services/courseService";

export default function CoursePage() {
  const [data, setData] = useState<Course[]>([]);
  const [editing, setEditing] = useState<Course | null>(null);

  const reload = () => setData([...service.getCourses()]);

  const handleAdd = (c: Course) => {
    service.addCourse(c);
    reload();
  };

  const handleDelete = (c: Course) => {
    if (c.studentCount > 0) {
      alert("Không thể xóa khóa học có học viên");
      return;
    }

    if (confirm("Bạn có chắc muốn xóa?")) {
      service.deleteCourse(c.id);
      reload();
    }
  };

  return (
    <div>
      <h2>Quản lý khóa học</h2>

      <CourseFilter onFilter={() => {}} />

      <CourseForm onSubmit={handleAdd} initial={editing} />

      <CourseTable
        data={data}
        onEdit={setEditing}
        onDelete={handleDelete}
      />
    </div>
  );
}