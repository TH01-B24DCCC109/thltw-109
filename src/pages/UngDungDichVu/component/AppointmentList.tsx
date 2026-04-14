import { Appointment } from "../types"

interface Props {
  appointments: Appointment[]
}

const AppointmentList = ({ appointments }: Props) => {

  return (
    <div>

      <h2>Lịch hẹn</h2>

      {appointments.map(app => (

        <div key={app.id}>

          <p>Employee: {app.employeeId}</p>
          <p>Service: {app.serviceId}</p>
          <p>Date: {app.date}</p>
          <p>Time: {app.time}</p>
          <p>Status: {app.status}</p>

          <hr />

        </div>

      ))}

    </div>
  )
}

export default AppointmentList