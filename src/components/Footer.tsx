export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-container">

        <div className="footer-top">
          <div>
            <a href="#home" className="footer-brand">
              ANITHA<span>.</span>
            </a> 

            <p>
              Building thoughtful digital experiences
              through clean code and creative thinking.
            </p>
          </div>

          <div className="footer-socials">
            <a
              href="https://github.com/Anitha-gitz"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/anitha-subburaj/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Anitha. All rights reserved.
          </span>

          <a href="#home">Back to top ↑</a>

          <span>Designed & Developed with React.</span>
        </div>

      </div>
    </footer>
  )
}
