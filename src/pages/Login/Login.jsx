import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from '../../components/Header/Header.jsx';
import './Login.css';
import axios from 'axios';

const Login = () => {
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });
    const navigate = useNavigate();
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const handleLogin = (e) => {
        e.preventDefault();
        setIsLoading(true);
        
    }

    return (
        <div className="login-container">
            <h2>Login to CityPulse</h2>
            <label htmlFor="email">Email:</label>
            <input 
                type="text"
                id="email"
                className="email-input"
                name="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})} />

            <label htmlFor="password">Password:</label>
            <input 
                type="password"
                id="password"
                className="password-input"
                name="password"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})} />
            {error && <p className="error-message">{error}</p>}
            <button type="submit" className="login-btn" onClick={(e) => handleLogin(e)}>Login</button>
        </div>
    )
}