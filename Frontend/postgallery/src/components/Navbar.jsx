import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="nav">
      <NavLink to="/" className="nav-mark">
        Darkroom<span className="dot" />
      </NavLink>
      <nav className="nav-links">
        <NavLink
          to="/"
          end
          className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}
        >
          Develop
        </NavLink>
        <NavLink
          to="/gallery"
          className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}
        >
          Corkboard
        </NavLink>
      </nav>
    </header>
  );
}
