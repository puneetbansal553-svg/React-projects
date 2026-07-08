import { useCallback, useEffect, useState, useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [length, setlength] = useState(4)
  const [characters, setcharacters] = useState(false)
  const [numbers, setnumbers] = useState(false)
  const [password, setpassword] = useState('')

  const passwordRef = useRef(null);


  const generatepassword = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    
    if (characters) {
      str += "!@#$%^&*()_+~`|}{[]:;?><,./-="
    }
    if (numbers) {
      str += "0123456789"
    }

    for(let i = 1; i <=length; i++){
      let char = Math.floor(Math.random()* str.length)
      pass += str.charAt(char)
      
    }
    setpassword(pass)
  }, [length, characters, numbers])

  const copyPasswordToClipboard = () => {
    window.navigator.clipboard.writeText(password);
    passwordRef.current?.select();
  }

  useEffect(() => {
    generatepassword()
  }, [length, characters, numbers])

  return (
    <>
      <div className="bg-gray-800 min-h-screen flex items-center justify-center">
        <div className="text-center text-white space-y-6 p-6 bg-gray-900 rounded-lg shadow-lg">
          <h1 className='text-2xl font-bold'>Password Generator</h1>
          <input
            type="text"
            value={password}
            readOnly
            placeholder="create your password here..."
            ref={passwordRef}
            className="p-2 border rounded-lg"
          />

          <button
            onClick={copyPasswordToClipboard}
            className="outline-none bg-blue-700 text-white  m-3 border rounded-lg px-2 py-2 shrink-0 hover:bg-blue-500 transition-colors duration-300"
          >
            copy
          </button>
          <div>
            <label>Password Length: {length}</label>
            <input
              type="range"
              min="4"
              max="20"
              value={length}
              onChange={(e) => setlength(Number(e.target.value))}
            />
          </div>
          <div>
            <label> Characters: </label>
            <input
              type="checkbox"
              checked={characters}
              onChange={(e) => setcharacters(e.target.checked)}
            />
          </div>
          <div>
            <label> Numbers: </label>
            <input
              type="checkbox"
              checked={numbers}
              onChange={(e) => setnumbers(e.target.checked)}
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default App
