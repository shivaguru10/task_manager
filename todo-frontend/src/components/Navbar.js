import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSun, FiMoon, FiUser, FiLogOut } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

function Navbar({ theme, toggleTheme }) {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleAuthClick = () => {
        if (user) {
            logout();
            navigate('/login');
        } else {
            navigate('/login');
        }
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                {/* Logo/Brand */}
                <div className="nav-brand" onClick={() => navigate('/')}>
                    
                    <span className="brand-text">Task Manager </span>
                </div>

                {/* Right side actions */}
                <div className="nav-actions">
                    {/* Theme Toggle */}
                    {/* <button
                        onClick={toggleTheme}
                        className="nav-btn theme-toggle"
                        title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
                    >
                        {theme === 'dark' ? (
                            <FiSun size={20} className="icon-sun" />
                        ) : (
                            <FiMoon size={20} className="icon-moon" />
                        )}
                    </button> */}

                    {/* User/Login Button */}
                    {user ? (
                        <div className="user-menu">
                            <div className="user-info">
                                <FiUser size={18} />
                                <span className="user-name">{user.name}</span>
                            </div>
                            <button onClick={handleAuthClick} className="nav-btn logout-btn" title="Logout">
                                <FiLogOut size={20} />
                            </button>
                        </div>
                    ) : (
                        <button onClick={handleAuthClick} className="nav-btn login-btn" title="Login">
                            <FiUser size={20} />
                            <span className="btn-text">Login</span>
                        </button>
                    )}
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
