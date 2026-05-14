import { useState } from "react";

import { useDispatch } from "react-redux";

import { createTask } from "./tasksSlice";

function AddTask() {
  let [title, setTitle] = useState("");

  let dispatch = useDispatch();

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim()) return;

    dispatch(createTask(title));

    setTitle("");
  }

  return (
    <section className="add-task" aria-label="Add a new task">
      <form className="add-task__form" onSubmit={handleSubmit}>
        <input
          className="add-task__input"
          type="text"
          placeholder="What needs to be done?"
          value={title}
          aria-label="Task title"
          onChange={function (e) {
            setTitle(e.target.value);
          }}
        />

        <button className="add-task__submit" type="submit">
          Add task
        </button>
      </form>
    </section>
  );
}

export default AddTask;
