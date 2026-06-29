import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import Services from './pages/Services';
import Gallery from './pages/Gallery';
import Blog from './pages/Blog';
import Contact from './pages/Contact';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  React.useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Products', path: '/products' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <nav className="navbar">
        <div className="container">
          <Link to="/" className="nav-brand">🫧 Precy Shine</Link>
          <ul className="nav-links">
            {navItems.map((item) => (
              <li key={item.name}>
                <Link to={item.path} className={location.pathname === item.path ? 'active' : ''}>
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
          <button className="nav-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>
      {/* Mobile Drawer */}
      <ul className={`mobile-nav ${isOpen ? 'open' : ''}`}>
        {navItems.map((item) => (
          <li key={item.name}>
            <Link to={item.path} className={location.pathname === item.path ? 'active' : ''}>
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
};

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-content">
        <div>
          <h4>Precy Shine</h4>
          <p>Manufacturing high-quality, effective, and safe liquid soap and cleaning products for everyday use.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul style={{ listStyle: 'none', marginTop: '1rem' }}>
            <li style={{marginBottom: '0.5rem'}}><Link to="/about">About Us</Link></li>
            <li style={{marginBottom: '0.5rem'}}><Link to="/products">Our Products</Link></li>
            <li style={{marginBottom: '0.5rem'}}><Link to="/services">Services</Link></li>
            <li style={{marginBottom: '0.5rem'}}><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4>Contact Us</h4>
          <ul style={{ listStyle: 'none', marginTop: '1rem' }}>
            <li style={{marginBottom: '0.5rem'}}>Bonaberi, Douala, Cameroon</li>
            <li style={{marginBottom: '0.5rem'}}>Phone / WhatsApp: 677 20 34 99</li>
          </ul>
        </div>
        <div>
          <h4>Follow Us</h4>
          <ul style={{ listStyle: 'none', marginTop: '1rem' }}>
            <li style={{marginBottom: '0.75rem'}}>
              <a href="https://www.facebook.com/munji.precilia" target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.8)' }}>
                <span style={{ backgroundColor: '#1877F2', borderRadius: '4px', padding: '2px 6px', fontSize: '0.75rem', fontWeight: 700, color: 'white' }}>f</span>
                munji precilia
              </a>
            </li>
            <li style={{marginBottom: '0.75rem'}}>
              <a href="https://www.tiktok.com/@Precy" target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.8)' }}>
                <span style={{ backgroundColor: '#000', borderRadius: '4px', padding: '2px 6px', fontSize: '0.75rem', fontWeight: 700, color: 'white', border: '1px solid #69C9D0' }}>TT</span>
                Precy
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Precy Shine. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/services" element={<Services />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
