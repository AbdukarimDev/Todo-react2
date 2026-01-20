import { useState } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  const addTodo = () => {
    if (newTask.trim() !== "") {
      setTasks([...tasks, newTask]);
      setNewTask("");
    }
  };

  return (
    <div style={styles.box}>
      <h2>Todo List 1</h2>

      <input
        style={styles.input}
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        placeholder="Yangi vazifa yoz..."
      />

      <button style={styles.button} onClick={addTodo}>
        ADD
      </button>

      <ul style={styles.list}>
        {tasks.map((task, index) => (
          <li key={index} style={styles.item}>
            {task}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

const styles = {
  box: {
    width: "300px",
    margin: "50px auto",
    padding: "20px",
    border: "2px solid #333",
    borderRadius: "10px",
    textAlign: "center",
    background: "#f9f9f9",
  },
  input: {
    width: "100%",
    padding: "8px",
    marginBottom: "10px",
  },
  button: {
    width: "100%",
    padding: "8px",
    background: "#4CAF50",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
  list: {
    marginTop: "15px",
    padding: 0,
  },
  item: {
    listStyle: "none",
    padding: "6px",
    marginTop: "5px",
    background: "#ddd",
    borderRadius: "5px",
  },
};

