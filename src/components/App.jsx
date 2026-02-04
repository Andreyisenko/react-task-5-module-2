import { useState } from "react";
import "./App.css";
import { AiFillCheckSquare } from "react-icons/ai";
import TaskList from "./TaskList/taskList";
import Counter from "./Counter/Counter";

function App() {
  const initialTasks = [
    { id: 1, title: "Вивчити React", completed: true },
    { id: 2, title: "Зробити домашку", completed: false },
    { id: 3, title: "Піти на прогулянку", completed: false },
    { id: 4, title: "Піти Спати", completed: true },
  ];

  const [tasks, setTasks] = useState(initialTasks);
  const [filter, setFilter] = useState("all");

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "active") return !task.completed;
    return true;
  });

  function changeCompleted(id) {
    setTasks((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      ),
    );
  }

  return (
    <div>
      <h1 style={{ color: "green" }}>
        {" "}
        <AiFillCheckSquare color="green" size={44} />
        react-task-5-module-2 <AiFillCheckSquare color="green" size={44} />
      </h1>
      <TaskList
        tasks={filteredTasks}
        onChange={changeCompleted}
        setFilter={setFilter}
      />
      <Counter tasks={tasks} />
    </div>
  );
}

export default App;
