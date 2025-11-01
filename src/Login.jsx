import "./login.css";
import { FaEnvelope, FaLock } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const navigate = useNavigate();

    const handleLogin = () => {
        const email = document.querySelector('input[type="email"]').value;
        const password = document.querySelector('input[type="password"]').value;

        if (email === "test@example.com" && password === "1234") {
            navigate("/welcome");
        } else {
            alert("Invalid credentials!");
        }
    };

    return (
        <div className="login-container">
            <div className="login-box">
                <div className="profile-pic">
                    <img src="https://www.w3schools.com/howto/img_avatar2.png" alt="Profile" />
                </div>

                <div className="input-wrapper">
                    <FaEnvelope className="input-icon" />
                    <input type="email" placeholder="Email Id" className="input-field" />
                </div>

                <div className="input-wrapper">
                    <FaLock className="input-icon" />
                    <input type="password" placeholder="Password" className="input-field" />
                </div>

                <div className="options">
                    <label>
                        <input type="checkbox" /> Remember Me
                    </label>
                    <a href="#" className="forgot-link"><i>Forgot Password?</i></a>
                </div>

                <button className="login-button" onClick={handleLogin}>Login</button>
            </div>
        </div>
    );
}
