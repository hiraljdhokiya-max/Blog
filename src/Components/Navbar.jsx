import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../Services/Supabase";

export default function Navbar() {
  const user = true;

  const navigate = useNavigate();

  async function handleLogout() {
    await supabase.auth.signOut();

    navigate("/");
  }

  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">AuraBlog</Link>
      </div>

      <ul className="nav-links">
        <li>
          <Link to="/home">Home</Link>
        </li>

        <li>
          <Link to="/blogs">Blogs</Link>
        </li>

        <li>
          <Link to="/about">About</Link>
        </li>

        {user ? (
          <>
            <li>
              <Link to="/create">Create Blog</Link>
            </li>

            <li>
              <Link to="/dashboard">Dashboard</Link>
            </li>

            <li>
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </li>
          </>
        ) : (
          <li>
            <Link to="/">Login</Link>
          </li>
        )}
      </ul>
    </nav>
  );
}
