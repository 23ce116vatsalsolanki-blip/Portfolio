import { Link } from "react-router-dom";
import useTheme from "../hooks/useTheme";

function Home() {
  const { theme } = useTheme();

  return (
    <section className={`home ${theme}`}>
      <div className="home-container">
        <div className="home-text">
          <h4>Hello, I'm</h4>

          <h1>Vatsal solanki</h1>

          <h2>Frontend Developer</h2>

          <p>
            I am a Computer Engineering student passionate about creating web
            applications using React, JavaScript, HTML, and CSS.
          </p>

          <div className="home-buttons">
            <Link to="/projects" className="btn">
              View Projects
            </Link>

            <Link to="/contact" className="btn btn-outline">
              Contact Me
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
