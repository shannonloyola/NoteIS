import React, { useState } from "react";
import { v4 as uuid } from "uuid";

export default function TaskList({ tasks = [], setTasks }) {
  const [text, setText] = useState("");

  function addTask(e) {
    e.preventDefault();
    if (!text.trim()) return;
    setTasks([...tasks, { id: uuid(), text: text.trim(), done: false }]);
    setText("");
  }

  function toggle(id) {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  }

  function remove(id) {
    setTasks(tasks.filter(t => t.id !== id));
  }

  return (
    <div>
      <form onSubmit={addTask} style={{display:'flex', gap:8, marginBottom:10}}>
        <input className="input" value={text} onChange={(e)=>setText(e.target.value)} placeholder="Add a task" />
        <button className="btn primary" type="submit">Add</button>
      </form>
      <div>
        {tasks.map(t => (
          <div key={t.id} className={`task ${t.done ? "done":""}`}>
            <input type="checkbox" checked={t.done} onChange={()=>toggle(t.id)} />
            <div style={{flex:1}}>{t.text}</div>
            <button className="btn ghost" onClick={()=>remove(t.id)}>x</button>
          </div>
        ))}
      </div>
    </div>
  );
}
