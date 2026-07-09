import useTheme from "../hooks/useTheme";

function About() {
  const { theme } = useTheme();

  return (
    <section className={`about ${theme}`}>
      <div className="container">
        <h1>About Me</h1>

        <p>
          Hello! I'm <strong>Vatsal solanki</strong>, a Computer Engineering
          student at V.V.P. Engineering College.
        </p>

        <p>
          I enjoy building web applications using HTML, CSS, JavaScript, and
          React.
        </p>

        <p>I like learning new technologies, improving my coding skill.</p>

        <h2>Education</h2>

        <p>Bachelor of Engineering (Computer Engineering)</p>

        <h2>Career Goal</h2>

        <p>
          My goal is to become a skilled Full Stack Developer and work on
          innovative software projects while continuously learning modern web
          technologies.
        </p>
      </div>
    </section>
  );
}

export default About;
