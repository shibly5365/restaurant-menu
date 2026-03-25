import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        {/* Connect With Us */}
        <div className="footer-col">
          <h4 className="footer-col-title">CONNECT WITH US</h4>
          <div className="footer-contact-item">
            <span className="footer-icon">📞</span>
            <span>+91 840 061 3433</span>
          </div>
          <div className="footer-contact-item">
            <span className="footer-icon">✉</span>
            <span>info@deepnetsoft.com</span>
          </div>
        </div>

        {/* Center Brand */}
        <div className="footer-brand">
          <div className="footer-logo-icon">
            <svg width="48" height="48" viewBox="0 0 50 50" fill="none">
              <polygon points="25,4 46,16 46,34 25,46 4,34 4,16" fill="none" stroke="#c9a84c" strokeWidth="1.5"/>
              <polygon points="25,10 40,19 40,31 25,40 10,31 10,19" fill="#c9a84c" opacity="0.15"/>
              <text x="25" y="30" textAnchor="middle" fill="#c9a84c" fontSize="14" fontFamily="Cinzel" fontWeight="700">D</text>
            </svg>
          </div>
          <div className="footer-brand-name">
            <span className="footer-deep">DEEP</span>
            <span> </span>
            <span className="footer-net">NET</span>
            <span> </span>
            <span className="footer-soft">SOFT</span>
          </div>
          <div className="footer-social">
            <a href="#" className="social-link">f</a>
            <a href="#" className="social-link">t</a>
            <a href="#" className="social-link">in</a>
            <a href="#" className="social-link">yt</a>
          </div>
        </div>

        {/* Find Us */}
        <div className="footer-col footer-col-right">
          <h4 className="footer-col-title">FIND US</h4>
          <div className="footer-contact-item">
            <span className="footer-icon">📍</span>
            <span>First floor, Geo Infopark,<br/>Infopark EXPY, Kakkanad</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 Deepnetsoft. All rights reserved.</span>
        <div className="footer-bottom-links">
          <a href="#">Terms & Conditions</a>
          <span className="separator">|</span>
          <a href="#">Privacy Policy</a>
        </div>
      </div>
    </footer>
  )
}
