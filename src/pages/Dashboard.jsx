import { Link, Outlet } from "react-router-dom";

function Dashboard() {
  return (
    <div className="container">

      <div className="page-card">

        <h1>Dashboard Admin</h1>

        <p>
          Halaman ini digunakan sebagai contoh Nested Route
          dan Protected Route pada React Router.
        </p>

        <br />

        <Link
          className="detail-btn"
          to="movies"
        >
          Dashboard Movies
        </Link>

        {" "}

        <Link
          className="detail-btn"
          to="users"
          style={{ marginLeft: "10px" }}
        >
          Dashboard Users
        </Link>

        <hr
          style={{
            margin: "25px 0"
          }}
        />

        <Outlet />

      </div>

    </div>
  );
}

export default Dashboard;