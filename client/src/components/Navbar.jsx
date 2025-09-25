

import React, { useState, useEffect } from 'react';
import { useSnackbar } from 'notistack';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  // Close mobile menu and reset body overflow on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    document.body.style.overflow = '';
  }, [location]);


  const handleToggle = (e) => {
    e.preventDefault();
    setMobileMenuOpen((open) => {
      const next = !open;
      if (next) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
      return next;
    });
  };

  const handleDropdown = (e) => {
    e.preventDefault();
    setDropdownOpen((open) => !open);
  };

  // Handler for Buy Property
  const handleBuyProperty = (e) => {
    if (!isAuthenticated) {
      e.preventDefault();
  enqueueSnackbar('You have to login first to buy property', { style: { background: '#FFD600', color: '#000' } });
      navigate('/login');
      setMobileMenuOpen(false);
    }
  };

  // Handler for Sell Property
  const handleSellProperty = (e) => {
    if (!isAuthenticated || (user && user.role !== 'agent')) {
      e.preventDefault();
  enqueueSnackbar('You have to become an agent to sell property', { style: { background: '#FFD600', color: '#000' } });
      navigate('/login?role=agent');
      setMobileMenuOpen(false);
    }
  };

  return (
    <>
      {/* Mobile Menu Overlay */}
      <div className={`site-mobile-menu site-navbar-target${mobileMenuOpen ? ' active' : ''}`}
        style={{ display: mobileMenuOpen ? 'block' : 'none' }}>
        <div className="site-mobile-menu-header">
          <div className="site-mobile-menu-close" onClick={() => {
            setMobileMenuOpen(false);
            document.body.style.overflow = '';
          }}>
            <span className="icofont-close js-menu-toggle"></span>
          </div>
        </div>
        <div className="site-mobile-menu-body">
          <ul className="site-menu text-start">
            <li><Link to="/" onClick={() => setMobileMenuOpen(false)}>Home</Link></li>
            <li className={`has-children${dropdownOpen ? ' open' : ''}`}>
              <button type="button" className="dropdown-toggle nav-link" onClick={handleDropdown} style={{background:'none',border:'none',padding:0}}>Properties</button>
              <ul className="dropdown" style={{ display: dropdownOpen ? 'block' : 'none' }}>
                <li><Link to="/properties?type=buy" onClick={handleBuyProperty}>Buy Property</Link></li>
                <li><Link to="/properties?type=sell" onClick={handleSellProperty}>Sell Property</Link></li>
              </ul>
            </li>
            <li><Link to="/services" onClick={() => setMobileMenuOpen(false)}>Services</Link></li>
            <li><Link to="/about" onClick={() => setMobileMenuOpen(false)}>About</Link></li>
            <li><Link to="/contact" onClick={() => setMobileMenuOpen(false)}>Contact Us</Link></li>
          </ul>
        </div>
      </div>
      <nav className="site-nav">
        <div className="container">
          <div className="menu-bg-wrap">
            <div className="site-navigation">
              <Link to="/" className="logo m-0 float-start">Property</Link>
              <ul className="js-clone-nav d-none d-lg-inline-block text-start site-menu float-end">
                <li className={location.pathname === '/' ? 'active' : ''}><Link to="/">Home</Link></li>
                <li className={`has-children${location.pathname.startsWith('/properties') ? ' active' : ''}`}
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <Link to="/properties">Properties</Link>
                  <ul className="dropdown" style={{ display: dropdownOpen ? 'block' : 'none' }}>
                    <li><Link to="/properties?type=buy" onClick={handleBuyProperty}>Buy Property</Link></li>
                    <li><Link to="/properties?type=sell" onClick={handleSellProperty}>Sell Property</Link></li>
                  </ul>
                </li>
                <li className={location.pathname === '/services' ? 'active' : ''}><Link to="/services">Services</Link></li>
                <li className={location.pathname === '/about' ? 'active' : ''}><Link to="/about">About</Link></li>
                <li className={location.pathname === '/contact' ? 'active' : ''}><Link to="/contact">Contact Us</Link></li>
                {/* Profile Navlink with dropdown, styled like Properties */}
                {/* Profile Navlink with dropdown, styled exactly like Properties, with avatar/initials and login/register or dashboard/logout */}
                <li
                  className={`has-children${profileDropdownOpen ? ' open' : ''}`}
                  onMouseEnter={() => setProfileDropdownOpen(true)}
                  onMouseLeave={() => setProfileDropdownOpen(false)}
                >
                  <a
                    href="#"
                    className="nav-link"
                    onClick={e => { e.preventDefault(); setProfileDropdownOpen(open => !open); }}
                    style={{ fontSize: '14px', padding: '10px 15px', display: 'inline-block', textDecoration: 'none', color: 'rgba(255,255,255,0.5)' }}
                  >
                    {isAuthenticated ? (
                      user.profileImage
                        ? (
                            <img
                              src={user.profileImage.startsWith('http')
                                ? user.profileImage
                                : `http://localhost:3005/${user.profileImage}`}
                              alt="Profile"
                              style={{ width: 28, height: 28, borderRadius: '50%', objectFit: 'cover', marginRight: 8 }}
                            />
                          )
                        : (
                            <span style={{
                              width: 28,
                              height: 28,
                              borderRadius: '50%',
                              background: 'transparent',
                              color: 'inherit',
                              border: '1px solid currentColor',
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontWeight: 'bold',
                              fontSize: 14,
                              marginRight: 8,
                              boxSizing: 'border-box'
                            }}>
                              {user.name ? user.name[0].toUpperCase() : ''}
                            </span>
                          )
                    ) : (
                      <>Profile</>
                    )}
                  </a>
                  <ul className="dropdown" style={{ display: profileDropdownOpen ? 'block' : 'none', right: 0, left: 'auto', minWidth: 150 }}>
                    {!isAuthenticated ? (
                      <>
                        <li>
                          <Link to="/login" onClick={() => setProfileDropdownOpen(false)} style={{ display: 'block', padding: '10px 15px', fontSize: 14, color: '#093430ff', textDecoration: 'none', textAlign: 'left', width: '100%' }}>
                            Login
                          </Link>
                        </li>
                        <li>
                          <Link to="/register" onClick={() => setProfileDropdownOpen(false)} style={{ display: 'block', padding: '10px 15px', fontSize: 14, color: '#093430ff', textDecoration: 'none', textAlign: 'left', width: '100%' }}>
                            Register
                          </Link>
                        </li>
                      </>
                    ) : (
                      <>
                        <li>
                          {user && user.role === 'buyer' && (
                            <Link to="/buyer/dashboard" onClick={() => setProfileDropdownOpen(false)} style={{ display: 'block', padding: '10px 15px', fontSize: 14, color: '#093430ff', textDecoration: 'none', textAlign: 'left', width: '100%' }}>
                              Dashboard
                            </Link>
                          )}
                          {user && user.role === 'agent' && (
                            <Link to="/agent/dashboard" onClick={() => setProfileDropdownOpen(false)} style={{ display: 'block', padding: '10px 15px', fontSize: 14, color: '#093430ff', textDecoration: 'none', textAlign: 'left', width: '100%' }}>
                              Dashboard
                            </Link>
                          )}
                        </li>
                        <li>
                          <button type="button" className="nav-link" style={{ display: 'block', padding: '10px 15px', fontSize: 14, color: '#093430ff', background: 'none', border: 'none', textAlign: 'left', width: '100%', cursor: 'pointer' }} onClick={() => { logout(); setProfileDropdownOpen(false); navigate('/'); }}>
                            Logout
                          </button>
                        </li>
                      </>
                    )}
                  </ul>
                </li>
              </ul>
              <button
                type="button"
                className="burger light me-auto float-end mt-1 site-menu-toggle js-menu-toggle d-inline-block d-lg-none"
                onClick={handleToggle}
                style={{background:'none',border:'none',padding:0}}
              >
                <span></span>
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;