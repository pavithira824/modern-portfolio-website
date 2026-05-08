const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

/* Home Route */
app.get("/", (req, res) => {
  res.send("Backend Running Successfully");
});

/* Projects API */
app.get("/projects", (req, res) => {

  const projects = [

    {
      id: 1,
      title: "E-Commerce Website",
      description:
        "Developed a responsive online shopping platform using React.js and Node.js.",
      technologies: "React, Node.js, MongoDB"
    },

    {
      id: 2,
      title: "Task Management System",
      description:
        "Built a task tracking application with CRUD operations and database integration.",
      technologies: "React, Express.js, MongoDB"
    },

    {
      id: 3,
      title: "Portfolio Website",
      description:
        "Designed and developed a modern portfolio website to showcase projects and technical skills.",
      technologies: "React.js, CSS"
    }

  ];

  res.json(projects);
});

/* Contact API */
app.post("/contact", (req, res) => {

  const { name, email, message } = req.body;

  console.log("Contact Form Data:");
  console.log(name, email, message);

  res.json({
    success: true,
    message: "Message received successfully"
  });
});

/* Server */
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});