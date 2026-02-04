import React from "react";

const Counter = ({ tasks = [] }) => {
  const completedCount = tasks.filter((task) => task.completed).length;
  const activeCount = tasks.length - completedCount;
  return (
    <div>
      <h2 style={{ color: "blue" }}>Всього задач: {tasks.length}</h2>
      <h3 style={{ color: "green" }}>Виконаних задач: {completedCount}</h3>
      <h3 style={{ color: "red" }}>Не виконаних задач: {activeCount}</h3>
      {tasks.every((item) => item.completed === true) && (
        <p
          style={{
            color: "blue",
            fontSize: "42px",
            textAlign: "center",
          }}
        >
          “🎉 Всі задачі виконані!”
        </p>
      )}
    </div>
  );
};

export default Counter;
