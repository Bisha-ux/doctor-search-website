import { Link, useNavigate } from "react-router-dom";

function Navbar({ currentUser, onLogout }) {
  const navigate = useNavigate();
  const isLoggedIn = !!currentUser;
  const isAdmin = currentUser?.role === "admin";

  const handleLogout = () => {
    onLogout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <div className="logo-circle">MF</div>
        <div>
          <div className="logo-text-main">MediFindr</div>
          <div className="logo-text-sub">Smart Doctor Search</div>
        </div>
      </div>

      <div className="navbar-links">
        {isLoggedIn && (
          <Link to="/" className="navbar-link">
            Search Doctors
          </Link>
        )}

        {isAdmin && (
          <Link to="/admin/add-doctor" className="navbar-link">
            Add Doctor
          </Link>
        )}

        {!isLoggedIn && (
          <>
            <Link to="/login" className="navbar-link">
              Login
            </Link>
            <Link to="/register" className="navbar-link">
              Register
            </Link>
          </>
        )}

        {isLoggedIn && (
          <button
            onClick={handleLogout}
            style={{
              background: "transparent",
              border: "1px solid #e5e7eb",
              borderRadius: "20px",
              padding: "4px 12px",
              fontSize: "13px",
              cursor: "pointer",
              color: "#e5e7eb",
            }}
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
