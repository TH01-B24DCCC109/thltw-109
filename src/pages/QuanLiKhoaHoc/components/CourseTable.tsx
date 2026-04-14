// components/CourseTable.tsx
import { Course } from "../types/course";

export default function CourseTable({ data, onEdit, onDelete }: any) {
  return (
    <table style={{ borderCollapse: "collapse", border: "1px solid black" }}>
      <thead>
        <tr>
          <th>ID</th>
          <th>Tên</th>
          <th>Giảng viên</th>
          <th>Số HV</th>
          <th>Trạng thái</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {data.map((c: Course) => (
          <tr key={c.id}>
            <td>{c.id}</td>
            <td>{c.name}</td>
            <td>{c.instructor}</td>
            <td>{c.studentCount}</td>
            <td>{c.status}</td>
            <td>
              <button onClick={() => onEdit(c)}>Edit</button>
              <button onClick={() => onDelete(c)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}