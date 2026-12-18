
import "./Footer.scss";

const Footer = () => {
  return (
    <footer className="home-footer" id="privacy">
      <div className="home-footer__content">
        <span className="home-footer__brand">
          PACKLY · CLIENT-SIDE FILE COMPRESSION
        </span>

        <div className="home-footer__links">
          <a href="#privacy">PRIVACY</a>
          <a href="#formats">FORMATS</a>
          <span>© 2026 PACKLY</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
