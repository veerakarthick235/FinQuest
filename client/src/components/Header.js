import React from 'react';
import { useNavigate } from 'react-router-dom';

const Header = () => {
    const navigate = useNavigate();
    
    const logoutHandler = () => {
        localStorage.removeItem('userInfo');
        navigate('/login');
    };

    return (
        <header className="app-header">
            <div className="header-main">
                <h1>💰 FinQuest</h1>
                <p>Your Gamified Journey to Financial Literacy</p>
            </div>
            <button onClick={logoutHandler} className="logout-button">
                Logout
            </button>
        </header>
    );
};

export default Header;