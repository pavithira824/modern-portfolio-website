function App() {
  return (
    <div className="container">

      {/* Navigation Bar */}
      <nav className="navbar">
        <h2 className="logo">Portfolio</h2>

        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#achievements">Achievements</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Main Heading */}
      <h1>Personal Portfolio Website</h1>

      {/* About Section */}
      <section id="about">
        <h2>About Me</h2>

        <p>
          Motivated full stack developer with interest in creating
          responsive web applications and solving real-world problems.
        </p>

        <p>
          Skilled in frontend and backend development with modern technologies.
        </p>
      </section>

      {/* Skills Section */}
      <section id="skills">
        <h2>Technical Skills</h2>

        <ul>
          <li>HTML5</li>
          <li>CSS3</li>
          <li>JavaScript</li>
          <li>React.js</li>
          <li>Node.js</li>
          <li>Express.js</li>
          <li>MongoDB</li>
        </ul>
      </section>

      {/* Projects Section */}
      <section id="projects">
        <h2>Projects</h2>

        <div className="project-card">
          <h3>E-Commerce Website</h3>

          <p>
            Developed a responsive online shopping platform using
            React.js and Node.js.
          </p>

          <p>
            <strong>Technologies:</strong> React, Node.js, MongoDB
          </p>

          <button className="btn">View Project</button>
        </div>

        <div className="project-card">
          <h3>Task Management System</h3>

          <p>
            Built a task tracking application with CRUD operations.
          </p>

          <p>
            <strong>Technologies:</strong> React, Express.js, MongoDB
          </p>

          <button className="btn">View Project</button>
        </div>

      </section>

      {/* Achievements Section */}
      <section id="achievements">
        <h2>Achievements</h2>

        <ul>
          <li>Participated in technical workshops</li>
          <li>Completed web development projects</li>
          <li>Built responsive frontend applications</li>
        </ul>
      </section>

      {/* Contact Section */}
      <section className="contact" id="contact">
        <h2>Contact</h2>

        <p>Email: developer@example.com</p>

        <p>LinkedIn: linkedin.com/in/developer</p>

        <p>GitHub: github.com/developer</p>
      </section>

    </div>
  );
}

export default App;