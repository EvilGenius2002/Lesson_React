import { useState } from 'react'
import Dice from './components/Dice.jsx'

function App() {
  const [face, setFace] = useState(0)


  return (
    <Dice faces={["/images/1.png","/images/2.png","/images/3.png","/images/4.png","/images/5.png","/images/6.png",]}
    rollDIce={() => {
      const newFace = Math.floor(Math.random() * 6)
      setFace(newFace)
    }}
    currentFace={face}
    />
  )
}

export default App
