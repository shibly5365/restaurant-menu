import { Link } from 'react-router-dom'
import './HomePage.css'

export default function HomePage() {
  return (
    <div className="home-page">
      <div className="home-hero">
        <div className="home-hero-content">
          <p className="home-subtitle">WELCOME TO</p>
          <h1 className="home-title">
            <span className="title-deep">DEEP</span>
            <span className="title-net">NET</span>
            <span className="title-soft">SOFT</span>
          </h1>
          <p className="home-description">
            Experience the finest dining with our curated menu of exquisite dishes,
            crafted with passion and served with elegance.
          </p>
          <Link to="/menu" className="home-cta">
            VIEW OUR MENU
          </Link>
        </div>
      </div>
    </div>
  )
}
