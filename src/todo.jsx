import React,{useState} from "react";
function TodoApp() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  // Add Task
  const addTask = () => {
    if (task.trim() === "") return;
    const newTask = { id: Date.now(), text: task }; // use unique id
    setTasks([...tasks, newTask]);
    setTask("");
  };

  // Delete Task
  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <div>
      <nav className="navbar navbar-dark bg-dark">
        <div className="container-fluid">
          <a className="navbar-brand" href="/">
            My Todo App
          </a>
        </div>
      </nav>

      <div className="container mt-4">
        <h3 className="mb-3">Todo List</h3>

        <div className="input-group mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Enter a task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
          />
          <button className="btn btn-primary" onClick={addTask}>
            Add Task
          </button>
        </div>

        <ul className="list-group">
          {tasks.length === 0 ? (
            <li className="list-group-item text-muted">No tasks yet</li>
          ) : (
            tasks.map((t) => (
              <li
                key={t.id}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                {t.text}
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteTask(t.id)}
                >
                  Delete
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}

export default TodoApp