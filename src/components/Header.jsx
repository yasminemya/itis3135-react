import { useState } from "react";
import { NavLink } from "react-router-dom";

// Shared header for every page: site title, brand, mobile menu button and
// the main menu (shortened to the four pages in this React version).
function Header() {
    // the mobile menu is open or closed (replaces scripts/script.js)
    const [menuOpen, setMenuOpen] = useState(false);

    // NavLink adds "active" to the link for the page we're on
    const linkClass = ({ isActive }) => (isActive ? "active" : undefined);

    return (
        <header className="site-header">

            <h1 className="site-title">Yasmine's Yappy Cat | ITIS 3135</h1>

            <div className="brand">

                <div className="pixel-logo" aria-hidden="true">
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>

                <div>
                    <p className="eyebrow">ITIS 3135</p>
                    <p className="brand-name">Chiboub Web Solutions</p>
                </div>

            </div>

            <button
                className="menu-button"
                id="menuButton"
                type="button"
                aria-label={menuOpen ? "Close navigation" : "Open navigation"}
                onClick={() => setMenuOpen(!menuOpen)}
            >
                {menuOpen ? "×" : "☰"}
            </button>

            <nav id="mainNav" className={menuOpen ? "open" : undefined}>
                <NavLink to="/" end className={linkClass} onClick={() => setMenuOpen(false)}>Home</NavLink>
                <NavLink to="/contract" className={linkClass} onClick={() => setMenuOpen(false)}>Contract</NavLink>
                <NavLink to="/introduction" className={linkClass} onClick={() => setMenuOpen(false)}>Introduction</NavLink>
                <NavLink to="/about" className={linkClass} onClick={() => setMenuOpen(false)}>About</NavLink>
            </nav>

            <p className="site-tagline">
                <em>Building things one pixel at a time.</em>
            </p>

        </header>
    );
}

export default Header;
