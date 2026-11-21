import { NavLink } from "react-router-dom";
const links = [
  ["Home", "/"],
  ["Class", "/class"],
  ["Students", "/students"],
  ["Finance", "/finance"],
  ["Staff", "/staff"],
  ["Registration", "/registration"],
];
export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>Dashboard</h2>
      <nav>
        {links.map(([name, path]) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            className={({ isActive }) => (isActive ? "nav active" : "nav")}
          >
            {name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
