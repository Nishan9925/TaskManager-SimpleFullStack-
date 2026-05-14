import "./App.css";

import AddTask from "./features/tasks/AddTask";

import TasksList from "./features/tasks/tasksList";

function App() {
  return (
    <div className="app">
      <header className="app__header">
        <h1>Task Manager</h1>
        <p className="app__subtitle">
          Capture what you need to do, keep it in sync with your API, and clear
          items when you are done.
        </p>
      </header>

      <AddTask />

      <TasksList />
    </div>
  );
}

export default App;
