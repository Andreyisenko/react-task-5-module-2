import { useState } from "react";
import "./App.css";
import { AiFillCheckSquare } from "react-icons/ai";
import TaskList from "./TaskList/taskList";

function App() {
  const initialTasks = [
    { id: 1, title: "Вивчити React", completed: false },
    { id: 2, title: "Зробити домашку", completed: true },
    { id: 3, title: "Піти на прогулянку", completed: false },
    { id: 4, title: "Піти Спати", completed: true },
  ];

  const [tasks, setTasks] = useState(initialTasks);
  console.log(initialTasks);
  console.log(tasks);

  return (
    <div>
      <h1 style={{ color: "green" }}>
        {" "}
        <AiFillCheckSquare color="green" size={44} />
        react-task-5-module-2 <AiFillCheckSquare color="green" size={44} />
      </h1>
      <TaskList tasks={tasks} />
    </div>
  );
}

export default App;
