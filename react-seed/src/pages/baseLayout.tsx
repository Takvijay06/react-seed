import { Outlet, NavLink } from "react-router-dom";

export default function BaseLayout() {
  return (
    <div>
      <nav style={{ display: "flex", gap: 12 }}>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/user/42">User 42</NavLink>
      </nav>
      <hr />
      <Outlet />
    </div>
  );
}
