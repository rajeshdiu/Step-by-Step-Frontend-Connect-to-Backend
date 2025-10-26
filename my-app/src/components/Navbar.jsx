import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">
        <Link to="/">Job Feed</Link>
      </h2>
      <div className="nav-links">
        <Link to="/">Job Feed</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/job">Add Job</Link>
      </div>
    </nav>
  );
}

export default Navbar;
