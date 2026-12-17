
import { Link } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <button className="mobile-menu" onClick={() => setOpen(!open)}>
        {open ? "✕" : "☰"}
      </button>

      <Link to="/" className="logo">AURVA<span>.</span></Link>

      <nav className={open ? "nav-links active" : "nav-links"}>
        <Link to="/" onClick={() => setOpen(false)}>Home</Link>
        <Link to="/products" onClick={() => setOpen(false)}>Collections</Link>
        <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
        <Link to="/login" onClick={() => setOpen(false)}>Login</Link>
      </nav>
    </header>
  );
}

export default Navbar;
