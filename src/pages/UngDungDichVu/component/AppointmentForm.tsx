import { useState } from "react"
import { Employee, Service } from "../types"

interface Props {
  employees: Employee[]
  services: Service[]
  addAppointment: (data: any) => void
}

const AppointmentForm = ({ employees, services, addAppointment }: Props) => {

  const [employeeId, setEmployeeId] = useState<number>()
  const [serviceId, setServiceId] = useState<number>()
  const [date, setDate] = useState("")
  const [time, setTime] = useState("")

  const handleSubmit = (e: React.FormEvent) => {

    e.preventDefault()

    addAppointment({
      employeeId,
      serviceId,
      date,
      time
    })
  }

  return (
    <form onSubmit={handleSubmit}>

      <h2>Đặt lịch</h2>

      <select
        onChange={(e) => setEmployeeId(Number(e.target.value))}
      >

        <option>Chọn nhân viên</option>

        {employees.map(emp => (
          <option key={emp.id} value={emp.id}>
            {emp.name}
          </option>
        ))}

      </select>

      <select
        onChange={(e) => setServiceId(Number(e.target.value))}
      >

        <option>Chọn dịch vụ</option>

        {services.map(service => (
          <option key={service.id} value={service.id}>
            {service.name}
          </option>
        ))}

      </select>

      <input
        type="date"
        onChange={(e) => setDate(e.target.value)}
      />

      <input
        type="time"
        onChange={(e) => setTime(e.target.value)}
      />

      <button>
        Đặt lịch
      </button>

    </form>
  )
}

export default AppointmentForm