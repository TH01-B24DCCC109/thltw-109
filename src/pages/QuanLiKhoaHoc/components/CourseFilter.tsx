// components/CourseFilter.tsx
import { Status } from "../types/course";

export default function CourseFilter({ onFilter }: any) {
  return (
    <div>
      <input
        placeholder="Tìm theo tên..."
        onChange={(e) => onFilter("keyword", e.target.value)}
      />

      <select onChange={(e) => onFilter("status", e.target.value)}>
        <option value="">Tất cả trạng thái</option>
        <option value={Status.OPEN}>Đang mở</option>
        <option value={Status.CLOSED}>Đã kết thúc</option>
        <option value={Status.PAUSED}>Tạm dừng</option>
      </select>
    </div>
  );
}