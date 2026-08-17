import { NavLink } from "react-router-dom";

function Navbar() {
  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-blue-400"
      : "text-white hover:text-blue-300";

  return (
    <nav className="bg-slate-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        
        <NavLink
          to="/"
          className="text-2xl font-bold text-blue-400"
        >
          PrepGenius AI
        </NavLink>

        <ul className="flex gap-6 font-medium">
          <li>
            <NavLink to="/" className={navLinkClass}>
              Home
            </NavLink>
          </li>

          <li>
            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>
          </li>

          <li>
            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </li>
        </ul>

        <ul className="flex items-center gap-2">
          <li>
            <NavLink to="/login" className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg">
              Login
            </NavLink>
          </li>

          <li>
            <NavLink to="/register" className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg">
              Sign Up
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;