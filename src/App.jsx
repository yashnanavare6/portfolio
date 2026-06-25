import "./App.css";
import profile from "./assets/profile.png";
import port from "./assets/port.jpg"
import food from "./assets/Food.jpg"
import about1 from "./assets/about1.png"

function App() {
  const skills = [
    "HTML5",
    "CSS3",
    "JavaScript",
    "React",
    "Node.js",
    "Express",
    "Supabase",
    "MySQL",
    "Git",
    "GitHub",
    "Responsive Design",
    "Figma",
  ];

  const projects = [
    {
      title: "FoodExpress",
      image: food,
      tech: "React • Supabase • CSS",
      desc: "A modern food delivery website with responsive UI and backend integration.",
    },
    {
      title: "Portfolio Website",
      image: port,
      tech: "React • CSS",
      desc: "Personal portfolio showcasing projects, skills and achievements.",
    },
  
  ];

  return (
    <div className="app">

      {/* NAVBAR */}

      <nav className="navbar">

        <div className="logo">YASH NANAVARE</div>

        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

      </nav>

      {/* HERO */}

      <section className="hero" id="home">

        <div className="hero-text">

          <h3>Hello 👋 I'm</h3>

          <h1>Yash Nanavare</h1>

          <br/>

          <h2>Website Developer</h2>

          <p>
            Passionate developer who loves creating beautiful,
            responsive and user-friendly web applications using
            modern technologies.
          </p>

          <div className="hero-buttons">

            <button>Download Resume</button>
            <a href="#contact">
            <button className="secondary">Contact Me</button>
           </a>
          </div>

        </div>

        <div className="hero-image">

          <img
            src={profile}
            alt="profile"
          />

        </div>

      </section>

      {/* ABOUT */}

      <section className="section" id="about">

        <h2>About Me</h2>

        <div className="about">

          <img
            src={about1}
            alt="about"
          />

          <div>

            <p>
              I'm currently pursuing Diploma in Cloud Computing and Big Data.
              I enjoy building responsive websites using React and
              continuously improving my frontend development skills.
            </p>

            <p>
              I love solving problems, learning new technologies,
              and creating projects that provide a great user experience.
            </p>

          </div>

        </div>

      </section>

      {/* SKILLS */}

      <section className="section" id="skills">

        <h2>Skills</h2>

        <div className="skills">

          {skills.map((skill) => (
            <div className="skill-card" key={skill}>
              {skill}
            </div>
          ))}

        </div>

      </section>

      {/* PROJECTS */}

      <section className="section" id="projects">

        <h2>Projects</h2>

        <div className="project-grid">

          {projects.map((project) => (

            <div className="project-card" key={project.title}>

              <img src={project.image} alt={project.title} />

              <div className="project-content">

                <h3>{project.title}</h3>

                <span>{project.tech}</span>

                <p>{project.desc}</p>

                <div className="project-buttons">

                  <button onClick={()=>
                  window.open("https://github.com/yashnanavare6/Food-Express-Website","_blank"

                  )
                  }
                  >GitHub</button>

                  <button className="secondary"
                  onClick={()=>
                    window.open("https://expressf.vercel.app/","_blank")
                  }>
                    Live Demo
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* EDUCATION */}

      <section className="section">

        <h2>Education</h2>

        <div className="education">

          <div className="edu-card">

            <h3>Diploma in Cloud Computing and Big Data</h3>

            <h4>2026 - Present</h4>

            <p>
              Learning Web Development, React,
              JavaScript, Node.js and Databases.
            </p>

          </div>

        </div>

      </section>

      {/* CONTACT */}

      <section className="section" id="contact">

        <h2>Contact Me</h2>

        <div className="contact">

          <div className="contact-box">

            <h3>Email</h3>

           <p>yashnanavare6@gmail.com</p>

          </div>

          <div className="contact-box">

            <h3>Phone</h3>

            <p>+91 77700 94116</p>

          </div>

          <div className="contact-box">

            <h3>Location</h3>

            <p>Virar, Maharashtra, India</p>

          </div>

        </div>

      </section>

      {/* FOOTER */}

      <footer>

        <h3>Yash Nanavare</h3>

        <p>
          React Developer | Web Designer | Learner
        </p>

        <p>
          © 2026 All Rights Reserved
        </p>

      </footer>

    </div>
  );
}

export default App;