import { useEffect } from "react";

import { useDispatch, useSelector } from "react-redux";

import { fetchTasks, deleteTask } from "./tasksSlice";

function TasksList() {
  let dispatch = useDispatch();

  let tasks = useSelector(function (state) {
    return state.tasks.items;
  });

  let loading = useSelector(function (state) {
    return state.tasks.loading;
  });

  useEffect(function () {
    dispatch(fetchTasks());
  }, [dispatch]);

  if (loading) {
    return (
      <section className="tasks-section" aria-busy="true" aria-live="polite">
        <h2 className="tasks-section__title">Your tasks</h2>
        <div className="tasks-loading">
          <div className="tasks-loading__spinner" aria-hidden />
          <span>Loading tasks…</span>
        </div>
      </section>
    );
  }

  return (
    <section className="tasks-section" aria-labelledby="tasks-heading">
      <h2 id="tasks-heading" className="tasks-section__title">
        Your tasks
      </h2>

      {tasks.length === 0 ? (
        <p className="tasks-empty">
          No tasks yet. Add one above to get started.
        </p>
      ) : (
        <ul className="tasks-grid" role="list">
          {tasks.map(function (task) {
            return (
              <li key={task.id} className="task-card" role="listitem">
                <h3 className="task-card__title">{task.title}</h3>
                <div className="task-card__actions">
                  <button
                    type="button"
                    className="task-card__delete"
                    onClick={function () {
                      dispatch(deleteTask(task.id));
                    }}
                  >
                    Delete
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

export default TasksList;
