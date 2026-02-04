import React from "react";
import { FcApproval, FcDisapprove } from "react-icons/fc";

import css from "./TaskList.module.css";
const TaskList = ({ tasks, onChange, setFilter }) => {
  return (
    <div className={css.wrap}>
      <h2 style={{ color: "green" }}>TaskList</h2>
      <ul className={css.list}>
        {tasks.map((task) => (
          <li className={css.listItem} key={task.id}>
            {task.completed ? (
              <p>
                <FcApproval size={34} /> {task.title}{" "}
                <FcApproval size={34} />{" "}
              </p>
            ) : (
              <p>
                <FcDisapprove size={34} /> {task.title}{" "}
                <FcDisapprove size={34} />{" "}
              </p>
            )}
            <p className={task.completed ? css.parDone : css.parNoDone}>
              Стан виконання: {task.completed ? "Виконано" : "Не виконано"}
            </p>
            <button onClick={() => onChange(task.id)} className={css.btn}>
              {task.completed ? "Потрібно виконати" : "Виконано"}
            </button>
          </li>
        ))}
      </ul>
      <div className={css.btnTask}>
        <button onClick={() => setFilter("completed")} className={css.onTask}>
          Виконані задачі
        </button>
        <button onClick={() => setFilter("active")} className={css.notOnTask}>
          {" "}
          Не виконані задачі
        </button>
        <button onClick={() => setFilter("all")} className={css.allTask}>
          {" "}
          Всі задачі
        </button>
      </div>
    </div>
  );
};

export default TaskList;
