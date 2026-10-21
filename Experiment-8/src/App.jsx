import { useState } from "react";
import "./App.css";
import StatCard from "./components/StatCard";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const courses = [
    "Web Technology",
    "Database Management",
    "Machine Learning",
    "Computer Networks",
  ];

  function addTask(event) {
    event.preventDefault();

    if (task.trim() === "") return;

    setTasks([...tasks, task.trim()]);
    setTask("");
  }

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <header className="header">
        <h2>EduDashboard</h2>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#courses">Courses</a>
          <a href="#tasks">Tasks</a>
        </nav>

        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </header>

      <main className="dashboard">
        <section className="welcome" id="home">
          <h1>Welcome Back!</h1>
          <p>Here is your academic overview.</p>
        </section>

        <section className="cards">
          <StatCard title="Courses" value="6" />
          <StatCard title="Assignments" value="12" />
          <StatCard title="Attendance" value="92%" />
          <StatCard title="CGPA" value="8.7" />
        </section>

        <section className="course-section" id="courses">
          <h2>My Courses</h2>

          <div className="course-list">
            {courses.map((course) => (
              <div className="course-item" key={course}>
                {course}
              </div>
            ))}
          </div>
        </section>

        <section className="task-section" id="tasks">
          <h2>Add Task</h2>

          <form onSubmit={addTask}>
            <input
              type="text"
              placeholder="Enter a task"
              value={task}
              onChange={(event) => setTask(event.target.value)}
            />

            <button type="submit">Add Task</button>
          </form>

          <ul className="task-list">
            {tasks.map((item, index) => (
              <li key={`${item}-${index}`}>{item}</li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}

export default App;