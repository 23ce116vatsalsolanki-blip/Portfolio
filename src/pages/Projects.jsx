import useTheme from "../hooks/useTheme";

function Projects() {
  const { theme } = useTheme();

  const projects = [
    {
      title: "Portfolio Website",
      description:
        "A responsive personal portfolio website developed using React and React Router.",
      technologies: "React, CSS, React Router",
    },
    {
      title: "React Profile Page",
      description:
        "A profile page created using React components and useState for interactive UI.",
      technologies: "React, JSX, CSS",
    },
  ];

  return (
    <section className={`projects ${theme}`}>
      <div className="container">
        <h1>My Projects</h1>

        <p className="section-text">
          These are some of the projects I have created during my learning
          journey.
        </p>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <h2>{project.title}</h2>

              <p>{project.description}</p>

              <h4>Technologies Used</h4>

              <p>{project.technologies}</p>

              <button className="btn">View Project</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
