import { NavLink } from "react-router";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>Book a Taxi</h2>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/services">Services</NavLink>
      <NavLink to="/book">Book Ride</NavLink>
      <NavLink to="/contact">Contact</NavLink>
    </nav>
  );
}
