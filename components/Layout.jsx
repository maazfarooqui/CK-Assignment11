import { Link, Outlet } from "react-router-dom";

function Layout() {
  return (
    <>
      <h2>Dashboard Layout</h2>

      <nav style={{ display: "flex", gap: "20px" }}>
        <Link to="/dashboard/counter">Counter</Link>
        <Link to="/dashboard/watch">Digital Watch</Link>
      </nav>

      <hr />

      <Outlet /> 
    </>
  );
}

export default Layout;
