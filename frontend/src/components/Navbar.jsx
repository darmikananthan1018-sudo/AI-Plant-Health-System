import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <aside className="sidebar">
      <div className="logo">
        🌿
        <span>PlantCare AI</span>
      </div>

      <nav className="sidebar-menu">

        <NavLink to="/" className="nav-item">
          🏠
          <span>Home</span>
        </NavLink>

        <NavLink to="/people" className="nav-item">
          👥
          <span>People</span>
        </NavLink>

        <NavLink to="/my-plants" className="nav-item">
          🌱
          <span>My Plants</span>
        </NavLink>

        <NavLink to="/plant-check" className="nav-item">
          🔍
          <span>Plant Check</span>
        </NavLink>

      </nav>

      <div className="sidebar-footer">
        <p>🌿 Keep your plants healthy</p>
      </div>
    </aside>
  );
}

export default Navbar;