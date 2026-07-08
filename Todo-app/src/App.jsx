import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [task, settask] = useState('');
  const [tasks, settasks] = useState([]);


  const Addtask = () => {
    if (task.trim() === '') {
      alert('Please enter a task');
      return;
    }
    alert(`Task Added: ${task}`);
    settasks([...tasks, task]);
    settask('');
  }




  return (
    <>
      <div className="flex flex-col items-center justify-center min-h-screen bg-black">
        <div className="bg-gray-500 p-8 rounded shadow-md w-full max-w-md">
          <h1 className="text-2xl text-white font-bold text-center">
            Todo App
          </h1>

          <input
            value={task}
            onChange={(e) => settask(e.target.value)}
            type="text"
            placeholder="Type your task..."
            className="m-2 p-3 mt-6 px-4 border rounded text-white"
          />

          <button
            onClick={Addtask}
            className="bg-blue-800 m-5 p-3 border rounded text-white hover:bg-blue-900"
          >
            Add Task
          </button>

          <ul className="list-disc pl-5 bg-blue-500 text-white border rounded">
            {tasks.map((item, index) => (
              <li key={index} className="mb-2  list-none">
                {item}
                <button
                  onClick={() => {
                    const newTasks = tasks.filter((_, i) => i !== index);
                    settasks(newTasks);
                  }}
                className="ml-2 bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600">Delete</button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

export default App
