import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const API = "http://localhost:5000/tasks";

  // GET tasks
  const fetchTasks = async () => {
    const res = await axios.get(API);
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // ADD task
  const addTask = async () => {
    await axios.post(API, { title });
    setTitle("");
    fetchTasks();
  };

  // DELETE task
  const deleteTask = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchTasks();
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1 style={{ fontSize: "50px" }}>Task Manager</h1>
      <input
        style={{ padding: "5px", width: "290px", fontSize: "16px", backgroundColor: "lightcyan",  border: "1px solid #0d6cfa" }}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter task"
      />
      <button
        style={{ width: "100px", padding: "5px", fontSize: "16px", marginLeft: "5px" ,backgroundColor: "lightcyan", border: "1px solid #0d6cfa"}}
        onClick={addTask}
      >
        Add
      </button>

      <div style={{ marginTop: "20px", backgroundColor:"cyan", paddingLeft: "6px",paddingRight: "6px", borderRadius: "5px", width : "400px", margin: "20px auto",  textAlign: "left",  border: "1px solid #0d6cfa" }}>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {tasks.map((task) => (
            <li key={task._id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "5px 0", borderBottom: "1px solid #0d6cfa" }}>
              {task.title}
              <button  onClick={() => deleteTask(task._id)}>❌</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
