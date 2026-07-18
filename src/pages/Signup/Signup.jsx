import "./Signup.css";
import { Link } from "react-router-dom";
import { useState } from "react";
import {
  FaGraduationCap,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaUniversity,
  FaBook,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaGoogle
} from "react-icons/fa";

function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="signup-page">

      {/* Background Blobs */}
      <div className="blob blob1"></div>
      <div className="blob blob2"></div>
      <div className="blob blob3"></div>

      <div className="signup-wrapper">

        {/* ================= LEFT SIDE ================= */}

        <div className="signup-left">

          <div className="brand">

            <FaGraduationCap className="brand-icon"/>

            <h1>
              Topia<span>Hub</span>
            </h1>

          </div>

          <span className="badge">
            Smart Campus Platform
          </span>

          <h2>
            Join The Future Of Education
          </h2>

          <p>
            Create your account and access AI-powered learning,
            attendance management, results, analytics and much more.
          </p>

          <div className="preview-card">

            <div className="preview-top">

              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>

            </div>

            <div className="preview-content">

              <div className="stat-box">

                <h3>20K+</h3>

                <p>Students</p>

              </div>

              <div className="stat-box">

                <h3>850+</h3>

                <p>Lecturers</p>

              </div>

              <div className="stat-box">

                <h3>350+</h3>

                <p>Courses</p>

              </div>

              <div className="stat-box">

                <h3>99%</h3>

                <p>AI Accuracy</p>

              </div>

            </div>

          </div>

        </div>

        {/* ================= RIGHT SIDE ================= */}

        <div className="signup-card">

          <h2>Create Account</h2>

          <p>
            Start your journey with TopiaHub
          </p>

          <form>

            <div className="double-input">

              <div className="input-box">

                <FaUser className="icon"/>

                <input
                  type="text"
                  placeholder="First Name"
                />

              </div>

              <div className="input-box">

                <FaUser className="icon"/>

                <input
                  type="text"
                  placeholder="Last Name"
                />

              </div>

            </div>

            <div className="input-box">

              <FaEnvelope className="icon"/>

              <input
                type="email"
                placeholder="Email Address"
              />

            </div>

            <div className="input-box">

              <FaPhone className="icon"/>

              <input
                type="text"
                placeholder="Phone Number"
              />

            </div>

            <div className="input-box">

              <FaUniversity className="icon"/>

              <input
                type="text"
                placeholder="Institution"
              />

            </div>

            <div className="input-box">

              <FaBook className="icon"/>

              <input
                type="text"
                placeholder="Department"
              />

            </div>

            <select className="role-select">

              <option>Select Role</option>

              <option>Student</option>

              <option>Lecturer</option>

              

            </select>

            <div className="input-box">

              <FaLock className="icon"/>

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
              />

              <button
                type="button"
                className="eye-btn"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash/> : <FaEye/>}
              </button>

            </div>

            <div className="input-box">

              <FaLock className="icon"/>

              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm Password"
              />

              <button
                type="button"
                className="eye-btn"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
              >
                {showConfirmPassword ? <FaEyeSlash/> : <FaEye/>}
              </button>

            </div>

            <label className="terms">

              <input type="checkbox"/>

              I agree to the Terms & Conditions

            </label>

            <button className="signup-btn">

              Create Account

            </button>

          </form>

          <div className="divider">

            <span>OR</span>

          </div>

          <button className="google-btn">

            <FaGoogle />

            Continue with Google

          </button>

          <p className="login-link">

            Already have an account?

            <Link to="/login">
              Login
            </Link>

          </p>

        </div>

      </div>

    </div>
  );
}

export default Signup;