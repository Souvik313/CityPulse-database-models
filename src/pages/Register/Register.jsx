import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header/Header.jsx";
import Footer from '../../components/Footer/Footer.jsx';
import './Register.css';
import axios from 'axios';

const Register = () => {
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: ""
    });
    const navigate = useNavigate();

    return(
        <>
        <Header />
        <div className="register-container">
            <h2>Create your CityPulse account</h2>
            <label htmlFor="username" className="username-label"></label>
            <input
                type="text"
                className="username-input"
                id="username"
                name="username"
                value={formData.username}
                onChange={(e) => setFormData({...formData, username: e.target.value})}
                placeholder="Enter your username" />

            <label htmlFor="email" className="email-label"></label>
            <input
                type="email"
                className="email-input"
                id="email"
                name="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                placeholder="Enter your email" />

            <label htmlFor="password" className="password-label"></label>
            <input
                type="password"
                className="password-input"
                id="password"
                name="password"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                placeholder="Enter your password" />

            <button type="submit">Register</button>
            <span className="already-registered">Already have an account? <a href="/login">Login</a></span>
        </div>
        </>
    )
}

export default Register;
