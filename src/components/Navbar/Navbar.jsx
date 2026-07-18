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
                        <Link to="/home">Home</Link>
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

    <Link to="/login" className="login-btn">
        Login
    </Link>

    <Link to="/signup" className="signup-btn">
        Sign Up
    </Link>

</div>

            </nav>

        </header>
    );
}

export default Navbar;