import { NavLink } from "react-router-dom";

export default function Navigation() {
  return (
    <nav>
      <NavLink
        to="/"
        className={({ isActive }) => (isActive ? "active-link" : undefined)}
      >
        Home
      </NavLink>

      <NavLink
        to="/catalog"
        className={({ isActive }) => (isActive ? "active-link" : undefined)}
      >
        Catalog
      </NavLink>
    </nav>
  );
}
