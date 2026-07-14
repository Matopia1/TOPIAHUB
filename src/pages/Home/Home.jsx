import Navbar from "../../components/Navbar/Navbar";
import "./Home.css";
import {
  FaUniversity,
  FaSchool,
  FaGraduationCap
} from "react-icons/fa";

function Home() {
  return (
    <div className="home">
      <Navbar />

      {/* ================= HERO ================= */}

      <section className="hero">

        <div className="hero-content">

          <span className="hero-tag">
            🚀 Next Generation Smart Campus Platform
          </span>

          <h1>
            Empowering <span>Education</span>
            <br />
            Through Technology.
          </h1>

          <p>
            TopiaHub Smart Campus helps institutions manage students,
            lecturers, attendance, results, AI learning and campus
            administration from one powerful platform.
          </p>

          <div className="hero-buttons">

            <button className="primary-btn">
              Get Started
            </button>

            <button className="secondary-btn">
              Watch Demo
            </button>

          </div>

          <div className="hero-info">

            <div>
              ⭐⭐⭐⭐⭐
              <p>4.9/5 Rating</p>
            </div>

            <div>
              🔒 Secure
            </div>

            <div>
              🤖 AI Powered
            </div>

          </div>

        </div>

        <div className="hero-image">

          <div className="dashboard">

            <div className="dash-top">

              <div className="circle red"></div>
              <div className="circle yellow"></div>
              <div className="circle green"></div>

            </div>

            <div className="dash-card">

              <h3>Total Students</h3>

              <h1>20,540</h1>

            </div>

            <div className="mini-cards">

              <div className="mini">
                👨‍🎓
                <span>Students</span>
              </div>

              <div className="mini">
                👨‍🏫
                <span>Lecturers</span>
              </div>

              <div className="mini">
                🤖
                <span>AI Tutor</span>
              </div>

              <div className="mini">
                📈
                <span>Analytics</span>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* TRUSTED BY */}

     <section className="trusted">

    <h3>Trusted by Modern Institutions</h3>

    

    <div className="logos">

        <div className="logo-card">
            <FaUniversity className="school-icon"/>
            <h4>UNILAG</h4>
        </div>

        <div className="logo-card">
            <FaGraduationCap className="school-icon"/>
            <h4>UNN</h4>
        </div>

        <div className="logo-card">
            <FaSchool className="school-icon"/>
            <h4>FUTA</h4>
        </div>

        <div className="logo-card">
            <FaUniversity className="school-icon"/>
            <h4>LASU</h4>
        </div>

        <div className="logo-card">
            <FaGraduationCap className="school-icon"/>
            <h4>OAU</h4>
        </div>

    </div>

</section>

<section className="why-us">

    <div className="section-title">

        <span>WHY CHOOSE US</span>

        <h2>Everything Your Institution Needs</h2>

        <p>
            TopiaHub combines administration, learning, communication,
            and AI into one seamless digital campus experience.
        </p>

    </div>

    <div className="feature-grid">

        <div className="feature-card">

            <div className="feature-icon">🎓</div>

            <h3>Student Management</h3>

            <p>
                Organize student records, enrollment,
                attendance and academic progress.
            </p>

        </div>

        <div className="feature-card">

            <div className="feature-icon">👨‍🏫</div>

            <h3>Lecturer Portal</h3>

            <p>
                Teachers can manage classes,
                upload results and interact with students.
            </p>

        </div>

        <div className="feature-card">

            <div className="feature-icon">🤖</div>

            <h3>AI Instructor</h3>

            <p>
                Students receive instant explanations,
                study help and intelligent recommendations.
            </p>

        </div>

        <div className="feature-card">

            <div className="feature-icon">📈</div>

            <h3>Analytics</h3>

            <p>
                Visualize performance,
                attendance and institutional growth.
            </p>

        </div>

        <div className="feature-card">

            <div className="feature-icon">🔒</div>

            <h3>Secure Platform</h3>

            <p>
                Modern authentication with role-based
                access and secure data handling.
            </p>

        </div>

        <div className="feature-card">

            <div className="feature-icon">☁️</div>

            <h3>Cloud Ready</h3>

            <p>
                Access your campus anywhere,
                anytime from any device.
            </p>

        </div>

    </div>

</section>
    </div>
  );
}

export default Home;