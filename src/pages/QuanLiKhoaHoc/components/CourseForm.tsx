// components/CourseForm.tsx
import { useState } from "react";
import { Course, Status } from "../types/course";

export default function CourseForm({ onSubmit, initial }: any) {
  const [course, setCourse] = useState<Course>(
    initial || {
      id: Date.now(),
      name: "",
      instructor: "",
      studentCount: 0,
      description: "",
      status: Status.OPEN
    }
  );

  const handleSubmit = () => {
    if (!course.name) return alert("Không được để trống");
    if (course.name.length > 100) return alert("Tên quá dài");

    onSubmit(course);
  };

  return (
    <div>
      <input
        placeholder="Tên khóa học"
        onChange={(e) => setCourse({ ...course, name: e.target.value })}
      />

      <input
        placeholder="Giảng viên"
        onChange={(e) => setCourse({ ...course, instructor: e.target.value })}
      />

      <input
        type="number"
        placeholder="Số học viên"
        onChange={(e) =>
          setCourse({ ...course, studentCount: +e.target.value })
        }
      />

      <select
        onChange={(e) =>
          setCourse({ ...course, status: e.target.value as Status })
        }
      >
        <option value={Status.OPEN}>Đang mở</option>
        <option value={Status.CLOSED}>Đã kết thúc</option>
        <option value={Status.PAUSED}>Tạm dừng</option>
      </select>

      <button onClick={handleSubmit}>Lưu</button>
    </div>
  );
}