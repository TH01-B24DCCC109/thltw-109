import { useState } from "react";
import { getVanBangList } from "../utils/storage";

export default function TraCuuPage() {
  const [form, setForm] = useState<any>({});
  const [result, setResult] = useState<any[]>([]);

  const handleSearch = () => {
    const filled = Object.values(form).filter(Boolean);

    if (filled.length < 2) {
      alert("Nhập ít nhất 2 trường!");
      return;
    }
interface VanBang {
  so_hieu: string;
  ho_ten: string;
  so_vao_so: number;
  [key: string]: any; 
}

const list: VanBang[] = getVanBangList();

const filtered = list.filter((item) => {
  return Object.keys(form).every((key) => {
    if (!form[key]) return true;
    return item[key]?.toString().includes(form[key]);

      });
    });

    setResult(filtered);
  };

  return (
    <div>
      <h2>Tra cứu</h2>

      <input
        placeholder="Số hiệu"
        onChange={(e) =>
          setForm({ ...form, so_hieu: e.target.value })
        }
      />

      <input
        placeholder="Họ tên"
        onChange={(e) =>
          setForm({ ...form, ho_ten: e.target.value })
        }
      />

      <button onClick={handleSearch}>Tìm</button>

      <div>
        {result.map((r, i) => (
          <div key={i}>{r.ho_ten}</div>
        ))}
      </div>
    </div>
  );
}