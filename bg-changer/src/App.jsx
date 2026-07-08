import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [color, setColor] = useState("olive")

  return (
    <>
    <div className='flex justify-center items-center min-h-screen' style={{backgroundColor: color}}>
      <div className='bg-gray-500 m-2 p-2 border rounded-lg'>
      
      <button className="bg-green-500 text-white px-4 py-2 rounded-lg mr-2 h-10" onClick={() => setColor("green")}>Green</button>
      <button className="bg-blue-500 text-white px-4 py-2 rounded-lg mr-2 h-10" onClick={() => setColor("blue")}>Blue</button>
      <button className="bg-red-500 text-white px-4 py-2 rounded-lg mr-2 h-10" onClick={() => setColor("red")}>Red</button>
      <button className="bg-yellow-500 text-white px-4 py-2 rounded-lg mr-2 h-10" onClick={() => setColor("yellow")}>Yellow</button>
      <button className="bg-purple-500 text-white px-4 py-2 rounded-lg mr-2 h-10" onClick={() => setColor("purple")}>Purple</button>
      </div>
    </div>

    </>
  )
}

export default App
