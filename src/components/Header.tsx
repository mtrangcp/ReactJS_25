import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <div className="navbar">
      <span>
        <NavLink
          to={"/"}
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Home
        </NavLink>
      </span>
      <span>
        <NavLink
          to={"/product"}
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Product
        </NavLink>
      </span>
      <span>
        <NavLink
          to={"/detail"}
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Detail
        </NavLink>
      </span>
    </div>
  );
}
