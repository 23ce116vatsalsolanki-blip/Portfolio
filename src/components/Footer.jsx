import useTheme from "../hooks/useTheme";

function Footer() {
  const { theme } = useTheme();

  return (
    <footer className={`footer ${theme}`}>
      <div className="footer-container">
        <h2>vatsal solanki</h2>

        <p>Computer Engineering Student</p>

        <p className="copyright">© 2026 vatsal solanki. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
