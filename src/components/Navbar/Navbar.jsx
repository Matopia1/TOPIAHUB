import "./Navbar.css";
import { FaGraduationCap } from "react-icons/fa";
import { Link } from "react-router-dom";

function Navbar() {
    return (
        <header className="header">

            <nav className="navbar">

                <div className="logo">

                    <FaGraduationCap className="logo-icon" />

                    <span>
                        Topia<span className="hub">Hub</span>
                    </span>

                </div>

                <ul className="nav-links">

                    <li>
                        <Link to="/">Home</Link>
                    </li>

                    <li>
                        <Link to="/about">About</Link>
                    </li>

                    <li>
                        <Link to="/features">Features</Link>
                    </li>

                    <li>
                        <Link to="/contact">Contact</Link>
                    </li>

                </ul>

                <div className="buttons">

                    <button className="login-btn">
                        Login
                    </button>

                    <button className="signup-btn">
                        Get Started
                    </button>

                </div>

            </nav>

        </header>
    );
}

export default Navbar;