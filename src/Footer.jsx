import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-meta">
        <p>Designed &amp; built with purpose.</p>
        <p>© {new Date().getFullYear()} SPLANJOX · Sivaraja Pratheep</p>
      </div>
    </footer>
  );
}
export default Footer;
