import { useState, useEffect } from 'react';
import { Phone, ShoppingCart, Search, User, Heart } from 'feather-icons-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [collapsed, setCollapsed] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const alpha = (window.scrollY / window.innerHeight) * 0.75;
      setScrolled(alpha > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navStyle = {
    backgroundColor: scrolled || !collapsed
      ? `rgba(255,255,255,${Math.min((window.scrollY / window.innerHeight) * 0.75, 0.75)})`
      : 'transparent',
    transition: 'background-color 0.35s ease',
  };

  const handleNavClick = (e) => {
    if (e.target.classList.contains('nav-link')) {
      setCollapsed(true);
    }
  };

  return (
    <nav
      className={`navbar navbar-expand-lg navbar-light fixed-top py-3 d-block ${scrolled || !collapsed ? 'backdrop shadow-transition' : ''}`}
      style={navStyle}
    >
      <div className="container">
        <a className="navbar-brand d-inline-flex align-items-center" href="#top">
          <img className="d-inline-block" src="/img/gallery/logo.png" alt="logo" height="36" />
          <span className="text-1000 fs-0 fw-bold ms-2 mb-0">Ephods</span>
        </a>
        <button
          className={`navbar-toggler ${collapsed ? 'collapsed' : ''}`}
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          aria-controls="navbarSupportedContent"
          aria-expanded={!collapsed}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className={`collapse navbar-collapse border-top border-lg-0 mt-4 mt-lg-0 ${!collapsed ? 'show' : ''}`} id="navbarSupportedContent" onClick={handleNavClick}>
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item px-2"><a className="nav-link fw-medium active" href="#categoryWomen">Women</a></li>
            <li className="nav-item px-2"><a className="nav-link fw-medium" href="#header">Men</a></li>
            <li className="nav-item px-2"><a className="nav-link fw-medium" href="#collection">Collection</a></li>
            <li className="nav-item px-2"><a className="nav-link fw-medium" href="#outlet">Outlet</a></li>
          </ul>
          <div className="d-flex">
            <a className="text-1000" href="#!"><Phone size={16} className="me-3" /></a>
            <a className="text-1000" href="#!"><ShoppingCart size={16} className="me-3" /></a>
            <a className="text-1000" href="#!"><Search size={16} className="me-3" /></a>
            <a className="text-1000" href="#!"><User size={16} className="me-3" /></a>
            <a className="text-1000" href="#!"><Heart size={16} className="me-3" /></a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
