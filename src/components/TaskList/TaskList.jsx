import React from "react";
import { FcApproval } from "react-icons/fc";
import { FcDisapprove } from "react-icons/fc";

import css from "./TaskList.module.css";
const TaskList = ({ tasks }) => {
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
            <button className={css.btn}>Виконано</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList;
