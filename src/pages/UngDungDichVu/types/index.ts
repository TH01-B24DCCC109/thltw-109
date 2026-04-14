export interface Employee {
  id: number
  name: string
}

export interface Service {
  id: number
  name: string
  price: number
}

export interface Appointment {
  id: number
  employeeId: number
  serviceId: number
  date: string
  time: string
  status: string
}