import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(15)

  function addcount() {
    setCount(count + 1)
  }


  return (
    <>
    <div className='min-h-screen flex flex-col justify-center items-center gap-4 bg-gray-500'>
      <div className='bg-gray-800 m-2 p-4 border rounded-lg '>

      <h1 className='text-2xl font-bold text-white text-center'>Counter App</h1>
      <p className='text-xl text-white'>Count: {count}</p>
      <button className="bg-blue-500 text-white px-4 py-2 m-2 rounded hover:bg-blue-600" onClick={addcount}>Increment</button>
      <button className="bg-red-500 text-white px-4 py-2 m-2 rounded hover:bg-red-600" onClick={() => setCount(count - 1)}>Decrement</button>
      </div>
    </div>
    </>
  )
}

export default App
