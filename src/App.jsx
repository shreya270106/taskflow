import { useState, useEffect } from "react"

function App() {

  const [task, setTask] = useState("")
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks")

    return savedTasks ? JSON.parse(savedTasks) : []
  })
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks])

  const addTask = () => {

    if(task.trim() === "") return

    const newTask = {
      id: Date.now(),
      text: task,
      completed: false
    }

    setTasks([...tasks, newTask])
    setTask("")
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id))
  }

  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id
          ? { ...t, completed: !t.completed }
          : t
      )
    )
  }

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-6">

      <div className="bg-gray-800 w-full max-w-xl p-8 rounded-3xl shadow-2xl">

        <h1 className="text-4xl font-bold text-white text-center mb-8">
          TaskFlow
        </h1>

        <div className="flex gap-3">

          <input
            type="text"
            placeholder="Enter a task..."
            className="text-white flex-1 p-4 rounded-xl outline-none"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          <button
            onClick={addTask}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 rounded-xl"
          >
            Add
          </button>

        </div>

        <div className="mt-8 space-y-4">

          {tasks.map((t) => (

            <div
              key={t.id}
              className="bg-gray-700 p-4 rounded-xl flex items-center justify-between"
            >

              <div className="flex items-center gap-3">

                <input
                  type="checkbox"
                  checked={t.completed}
                  onChange={() => toggleTask(t.id)}
                />

                <p
                  className={`text-white ${
                    t.completed ? "line-through opacity-50" : ""
                  }`}
                >
                  {t.text}
                </p>

              </div>

              <button
                onClick={() => deleteTask(t.id)}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
              >
                Delete
              </button>

            </div>

          ))}

        </div>

      </div>

    </div>
  )
}

export default App