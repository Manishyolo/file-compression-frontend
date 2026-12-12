import { Link } from "react-router";
import "./navbar.scss";

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar__content">
        <Link className="navbar__brand" to="/" aria-label="Packly home">
          <span className="navbar__brand-icon" aria-hidden="true">
            *
          </span>
          <span>PACKLY</span>
        </Link>

        <nav className="navbar__navigation" aria-label="Primary">
          <a href="/#tools">TOOLS</a>
          <a href="/#formats">FORMATS</a>
          <a href="/#privacy">PRIVACY</a>
        </nav>

        <div className="navbar__actions">
          <a className="navbar__sign-in" href="#signin">
            SIGN IN
          </a>
          <Link className="navbar__compress" to="/Compress">
            COMPRESS FILES
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
