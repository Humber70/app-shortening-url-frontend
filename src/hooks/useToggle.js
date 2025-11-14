import { useState } from "react";

export const useToggle = (stateInitial = false) => {

  const [toggle, setToggle] = useState(stateInitial);

  const handleAlternate = () => {
    setToggle(!toggle)
  }

  return { toggle, handleAlternate }
}