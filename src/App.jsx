import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate,
} from "react-router-dom";

import Home from "./pages/Home";
import Movies from "./pages/Movies";
import MovieDetail from "./pages/MovieDetail";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Dashboard from "./pages/Dashboard";
import DashboardMovies from "./pages/DashboardMovies";
import DashboardUsers from "./pages/DashboardUsers";

import ProtectedRoute from "./components/ProtectedRoute";

// 🌟 Bagian import dashboard dan ProtectedRoute yang sudah dihapus kini disingkirkan

function App() {
  return (
    <BrowserRouter>

      <nav className="navbar">
        <div className="navbar-logo">
          <span>🎬</span> MovieList
        </div>
        <div className="navbar-links">
          <Link to="/" className="nav-item">Home</Link>
          <Link to="/movies" className="nav-item">Movies</Link>
          <Link to="/about" className="nav-item">About</Link>
          <Link to="/contact" className="nav-item">Contact</Link>
        </div>
      </nav>

      <hr />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/movies"
          element={<Movies />}
        />

        <Route
          path="/movies/:id"
          element={<MovieDetail />}
        />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

        <Route
          path="/home"
          element={<Navigate to="/" />}
        />

        <Route
          path="/dashboard"
          element={
         <ProtectedRoute>
            <Dashboard />
         </ProtectedRoute>
       }
       >

       <Route
         path="movies"
         element={<DashboardMovies />}
        />

       <Route
         path="users"
         element={<DashboardUsers />}
       />

      </Route>

        {/* 🌟 Rute /dashboard dan anak-anaknya sudah dihapus dari sini */}

        <Route
          path="*"
          element={<h1>404 Not Found</h1>}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;