function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div>
          <a href="#home" className="logo">
            YourName<span>.</span>
          </a>

          <p>
            Full-Stack Developer building modern web experiences.
          </p>
        </div>

        <div className="footer-links">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>

          <a href="mailto:hello@example.com">
            Email
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} Your Name. All rights reserved.
        </span>

        <a href="#home">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}

export default Footer;