import React, { useState } from "react";

const TasksPage = () => {
  const [tasks, setTasks] = useState([
    { title: "Finish Notes", done: false, due: "2025-11-18" },
  ]);
  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    if (newTask) {
      setTasks([...tasks, { title: newTask, done: false, due: null }]);
      setNewTask("");
    }
  };

  const toggleDone = (index) => {
    const updated = [...tasks];
    updated[index].done = !updated[index].done;
    setTasks(updated);
  };

  return (
    <div className="container">
      <h2 className="header-title">Tasks</h2>
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          className="search"
          placeholder="New Task"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button className="btn primary" onClick={addTask}>Add</button>
      </div>
      <div className="flex flex-col gap-2">
        {tasks.map((task, idx) => (
          <div
            key={idx}
            className={`task ${task.done ? "done" : ""}`}
            onClick={() => toggleDone(idx)}
          >
            {task.title} {task.due && <span>- Due {task.due}</span>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TasksPage;
