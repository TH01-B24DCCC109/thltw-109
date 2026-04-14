import { useEffect, useState } from "react"
import { Employee } from "../types"
import { getData, saveData } from "../utils/storage"

const EmployeeManager = () => {

  const [employees, setEmployees] = useState<Employee[]>([])
  const [name, setName] = useState("")

  useEffect(() => {
    setEmployees(getData<Employee>("employees"))
  }, [])

  const addEmployee = () => {

    const newEmployee: Employee = {
      id: Date.now(),
      name
    }

    const updated = [...employees, newEmployee]

    setEmployees(updated)
    saveData("employees", updated)

    setName("")
  }

  return (
    <div>
      <h2>Nhân viên</h2>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Tên nhân viên"
      />

      <button onClick={addEmployee}>
        Thêm
      </button>

      {employees.map(emp => (
        <p key={emp.id}>{emp.name}</p>
      ))}
    </div>
  )
}

export default EmployeeManager