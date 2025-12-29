import { NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.div
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <h1 className="logo">Novyrox</h1>

        {/* Burger */}
        <div className="burger" onClick={() => setOpen(!open)}>
          <span />
          <span />
          <span />
        </div>

        {/* Links */}
        <div className={`links ${open ? "open" : ""}`}>
          <NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink>
          <NavLink to="/services" onClick={() => setOpen(false)}>Services</NavLink>
          <NavLink to="/work" onClick={() => setOpen(false)}>Work</NavLink>
          <NavLink to="/pricing" onClick={() => setOpen(false)}>Pricing</NavLink>
          <NavLink to="/about" onClick={() => setOpen(false)}>About</NavLink>

          <NavLink
            to="/contact"
            className="cta-btn"
            onClick={() => setOpen(false)}
          >
            Get a quote
          </NavLink>
        </div>
      </nav>
    </motion.div>
  );
}

export default Navbar;
