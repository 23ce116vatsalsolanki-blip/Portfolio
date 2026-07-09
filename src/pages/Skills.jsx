import useTheme from "../hooks/useTheme";

function Skills() {
  const { theme } = useTheme();

  const skills = ["HTML", "CSS", "JavaScript", "React JS"];

  return (
    <section className={`skills ${theme}`}>
      <div className="container">
        <h1>My Skills</h1>

        <p className="section-text">
          Here are some technologies and tools that I use for developing modern
          and responsive websites.
        </p>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              <h3>{skill}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
