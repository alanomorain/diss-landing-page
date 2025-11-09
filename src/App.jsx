import { useState } from "react";

export default function App() {
  const [role, setRole] = useState("lecturer");

  return (
    <div className="app">
      <header className="site-header">
        <h1 className="site-title">AnalogyLearn</h1>
      </header>

      <main className="main">
        <section className="intro">
          <h2>Learning via analogies for modern classrooms</h2>
          <p>
            This prototype web app is designed to help lecturers generate and manage analogies 
            for key lecture topics, and lets students practise questions that adapt to their performance.
          </p>
        </section>

        <section className="login-section">
          <h2>Log in</h2>

          {/* Role toggle */}
          <div className="role-toggle">
            <button
              type="button"
              className={
                role === "lecturer" ? "role-btn active" : "role-btn"
              }
              onClick={() => setRole("lecturer")}
            >
              Lecturer
            </button>
            <button
              type="button"
              className={role === "student" ? "role-btn active" : "role-btn"}
              onClick={() => setRole("student")}
            >
              Student
            </button>
          </div>

          {/* Login form */}
          <form className="login-form" onSubmit={(e) => e.preventDefault()}>
            <input type="hidden" name="role" value={role} />

            <div className="form-group">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                placeholder="bob@example.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="***************"
                required
              />
            </div>

            <button type="submit" className="btn-primary">
              Continue as {role === "lecturer" ? "lecturer" : "student"}
            </button>
          </form>

          <p className="hint">
            In the full system, lecturers and students will see different
            dashboards after logging in.
          </p>
        </section>
      </main>

      <footer className="footer">
        <p>MSc Dissertation</p>
        <p>Alan Moran</p>
      </footer>
    </div>
  );
}
  