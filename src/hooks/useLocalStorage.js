import { useEffect, useState } from "react"

export const useLocalStorage = (key, initialValue) => {

  const [data, setData] = useState(() => {
    try {
      const storaged = localStorage.getItem(key);
      return storaged ? JSON.parse(storaged) : initialValue
    }
    catch(error) {
      return initialValue
    }
  })

  useEffect(() => {

    try {
      localStorage.setItem(key, JSON.stringify(data))
    }
    catch(error) {
      console.log(error)
    }

  }, [key, data])

  return { data, setData}
}