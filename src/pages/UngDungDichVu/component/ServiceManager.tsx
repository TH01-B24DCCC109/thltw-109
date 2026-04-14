import { useEffect, useState } from "react"
import { Service } from "../types"
import { getData, saveData } from "../utils/storage"

const ServiceManager = () => {

  const [services, setServices] = useState<Service[]>([])
  const [name, setName] = useState("")
  const [price, setPrice] = useState<number>(0)

  useEffect(() => {
    setServices(getData<Service>("services"))
  }, [])

  const addService = () => {

    const newService: Service = {
      id: Date.now(),
      name,
      price
    }

    const updated = [...services, newService]

    setServices(updated)
    saveData("services", updated)
  }

  return (
    <div>

      <h2>Dịch vụ</h2>

      <input
        placeholder="Tên dịch vụ"
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Giá"
        onChange={(e) => setPrice(Number(e.target.value))}
      />

      <button onClick={addService}>
        Thêm
      </button>

      {services.map(service => (
        <p key={service.id}>
          {service.name} - {service.price}
        </p>
      ))}

    </div>
  )
}

export default ServiceManager