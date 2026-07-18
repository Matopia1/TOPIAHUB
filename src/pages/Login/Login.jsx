import "./Login.css";
import { Link } from "react-router-dom";
import { useState } from "react";
import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaGraduationCap,
  FaGoogle
} from "react-icons/fa";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="login-page">

      <div className="bg one"></div>
      <div className="bg two"></div>
      <div className="bg three"></div>

      <div className="login-wrapper">

        {/* LEFT */}

        <div className="left-panel">

          <div className="brand">

            <FaGraduationCap className="brand-icon"/>

            <h1>
              Topia<span>Hub</span>
            </h1>

          </div>

          <span className="badge">
            AI Powered Smart Campus
          </span>

          <h2>
            Welcome Back
          </h2>

          <p>
            Access your smart campus dashboard and continue learning with AI,
            attendance tracking, course management and academic analytics.
          </p>

          <div className="dashboard-preview">

            <div className="preview-top">
              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>
            </div>

            <div className="preview-card">
              <h3>Total Students</h3>
              <h1>20,540</h1>
            </div>

            <div className="mini-grid">

              <div className="mini-card">
                <strong>98%</strong>
                <span>Attendance</span>
              </div>

              <div className="mini-card">
                <strong>350+</strong>
                <span>Courses</span>
              </div>

              <div className="mini-card">
                <strong>24/7</strong>
                <span>AI Tutor</span>
              </div>

              <div className="mini-card">
                <strong>99%</strong>
                <span>Accuracy</span>
              </div>

            </div>

          </div>

        </div>

        {/* RIGHT */}

        <div className="login-card">

          <h2>Sign In</h2>

          <p>Welcome back to TopiaHub</p>

          <form>

            <div className="input-group">

              <FaEnvelope className="input-icon"/>

              <input
                type="email"
                placeholder="Email Address"
              />

            </div>

            <div className="input-group">

              <FaLock className="input-icon"/>

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
              />

              <button
                type="button"
                className="eye"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash/> : <FaEye/>}
              </button>

            </div>

            <div className="row">

              <label>

                <input type="checkbox"/>

                Remember me

              </label>

              <Link to="/forgot-password">
                Forgot Password?
              </Link>

            </div>

            <button className="login-button">
              Login
            </button>

          </form>

          <div className="divider">
            <span>OR</span>
          </div>

          <button className="google-button">

            <FaGoogle />

            Continue with Google

          </button>

          <div className="signup">

            Don't have an account?

            <Link to="/Signup">
              Sign Up
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;