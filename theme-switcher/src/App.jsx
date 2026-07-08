import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { ThemeProvider } from './context/theme.js'
import ThemeBtn from './components/ThemeBtn.jsx'
import Card from './components/Card.jsx'

function App() {
  const [thememode, setthememode] = useState("light");

  const lighttheme = () => {
    setthememode("light");
  }

  const darktheme = () => {
    setthememode("dark");
  }

  useEffect(() => {
    document.querySelector("html").classList.remove("light", "dark");
    document.querySelector("html").classList.add(thememode);
  }, [thememode]);



  return (
    <ThemeProvider value={{ thememode, lighttheme, darktheme }}>
      <div className="flex flex-wrap min-h-screen items-center dark:bg-gray-900 dark:text-white">
        <div className="w-full">
          <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
            <ThemeBtn />
          </div>

          <div className="w-full max-w-sm mx-auto">
            <Card />
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App
