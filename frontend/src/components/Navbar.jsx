import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LayoutDashboard, LogOut } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="navbar glass">
      <div className="container nav-container">
        <Link to="/" className="nav-brand">
          <div className="logo-icon"></div>
          TaskFlow
        </Link>
        
        {user && (
          <div className="nav-links">
            <span className="welcome-text">Welcome, {user.username}</span>
            <Link to="/dashboard" className="nav-item">
              <LayoutDashboard size={18} />
              Dashboard
            </Link>
            <button onClick={logout} className="btn-logout">
              <LogOut size={18} />
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
