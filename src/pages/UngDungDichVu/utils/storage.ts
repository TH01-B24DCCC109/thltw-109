export const getData = <T>(key: string): T[] => {
  const data = localStorage.getItem(key)
  return data ? JSON.parse(data) : []
}

export const saveData = (key: string, data: any) => {
  localStorage.setItem(key, JSON.stringify(data))
}