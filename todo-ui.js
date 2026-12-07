"use client";

import { useState } from "react";

export default function TodoList({ prioritiesEnabled }) {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Submit the hackathon video" },
    { id: 2, title: "Review the pull request" },
  ]);
  const [inputValue, setInputValue] = useState("");

  const addTask = (e) => {
    e.preventDefault();
    if (inputValue.trim() === "") return;

    const newTask = {
      id: Date.now(),
      title: inputValue.trim(),
    };

    setTasks([...tasks, newTask]);
    setInputValue("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  if (prioritiesEnabled) {
    return (
      <main>
        <h1>Team Tasks</h1>
        <h2>High priority</h2>
        <p>Showing high-priority tasks only.</p>
        <ul>
          <li>Submit the hackathon video <span className="badge">High</span></li>
          <li>Review the pull request <span className="badge">High</span></li>
        </ul>
        <h2>Medium priority</h2>
        <ul>
          <li>Update the README <span className="badge">Medium</span></li>
        </ul>
      </main>
    );
  }

  return (
    <main>
      <h1>Team Tasks</h1>
      <form onSubmit={addTask}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="New task title"
        />
        <button type="submit">Add</button>
      </form>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            {task.title}{" "}
            <button onClick={() => deleteTask(task.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
