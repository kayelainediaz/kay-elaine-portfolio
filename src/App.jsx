import "./App.css";

function App() {
  return (
    <div className="portfolio">
      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#home" className="logo">
          KAY ELAINE DIAZ
        </a>

        <div className="navLinks">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#tech">Tech Stack</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <main className="page">
        {/* HERO */}
        <section className="hero" id="home">
          <div className="heroCopy">
            <div className="status">
              <span className="statusDot"></span>
              OPEN TO INTERNSHIP OPPORTUNITIES
            </div>

            <p className="eyebrow">HELLO, I'M KAY.</p>

            <h1>
              Exploring data,
              <br />
              building systems,
              <br />
              <span>solving real problems.</span>
            </h1>

            <p className="heroText">
              Information Technology student interested in data analytics,
              databases, and building practical technology solutions.
            </p>

            <div className="heroActions">
              <a href="#projects" className="primaryBtn">
                Explore my work ↓
              </a>

              <a href="#contact" className="outlineBtn">
                Let's connect
              </a>
            </div>
          </div>

          <div className="heroPortrait">
            <div className="portrait">
              <span>KE</span>
            </div>

            <div className="portraitLabel">
              <small>CURRENTLY</small>
              <strong>BS Information Technology</strong>
              <span>New Era University</span>
            </div>
          </div>
        </section>

        {/* ABOUT / EDUCATION / QUICK INFO */}
        <section className="bentoGrid" id="about">
          <article className="card aboutCard">
            <div className="cardHeading">
              <span className="cardIcon">01</span>
              <h2>About Me</h2>
            </div>

            <p className="largeCardText">
              I enjoy turning information and ideas into{" "}
              <strong>useful, structured solutions.</strong>
            </p>

            <p>
              I'm pursuing a Bachelor of Science in Information Technology at
              New Era University. Through my academic projects, I've worked
              with databases, APIs, backend development, and mobile
              applications.
            </p>

            <p>
              I'm especially interested in data analytics, databases, and
              understanding how technology can make information easier to use.
            </p>
          </article>

          <article className="card educationCard">
            <div className="cardHeading">
              <span className="cardIcon">02</span>
              <h2>Education</h2>
            </div>

            <div className="timeline">
              <div className="timelineItem">
                <span className="timelineDot"></span>

                <div>
                  <small>2023 — PRESENT</small>
                  <h3>BS Information Technology</h3>
                  <p>New Era University</p>
                </div>
              </div>

              <div className="timelineItem">
                <span className="timelineDot"></span>

                <div>
                  <small>FOCUS</small>
                  <h3>Data & Information Systems</h3>
                  <p>Databases · Analytics · Application Development</p>
                </div>
              </div>
            </div>
          </article>

          <article className="card quickCard">
            <div className="cardHeading">
              <span className="cardIcon">03</span>
              <h2>Quick Info</h2>
            </div>

            <div className="quickInfo">
              <div>
                <small>BASED IN</small>
                <strong>Quezon City, PH</strong>
              </div>

              <div>
                <small>INTERESTED IN</small>
                <strong>Data Analytics</strong>
              </div>

              <div>
                <small>ALSO BUILDING</small>
                <strong>Web & Mobile Systems</strong>
              </div>

              <div>
                <small>CURRENT GOAL</small>
                <strong>IT Internship</strong>
              </div>
            </div>
          </article>
        </section>

        {/* PROJECTS */}
        <section className="card projectsCard" id="projects">
          <div className="sectionTop">
            <div className="cardHeading">
              <span className="cardIcon">04</span>
              <h2>Selected Projects</h2>
            </div>

            <span className="sectionNote">Things I've built ↘</span>
          </div>

          <div className="projectsGrid">
            {/* FEATURED PROJECT */}
            <article className="project featuredProject">
              <div className="projectTop">
                <span>FEATURED PROJECT</span>
                <span>01</span>
              </div>

              <div>
                <h3>UniDiscipline</h3>

                <p className="projectSubtitle">
                  Student Discipline Management Application
                </p>

                <p>
                  A mobile system for recording student violations, assigning
                  sanctions, tracking community service, and allowing students
                  to view their discipline records.
                </p>
              </div>

              <div>
                <div className="tags">
                  <span>React Native</span>
                  <span>Node.js</span>
                  <span>Express</span>
                  <span>Supabase</span>
                  <span>SQL</span>
                </div>

                <p className="role">
                  Project Leader · Database · Backend · Frontend
                </p>
              </div>
            </article>

            {/* PROJECT 2 */}
            <article className="project">
              <div className="projectTop">
                <span>DATABASE</span>
                <span>02</span>
              </div>

              <div>
                <h3>School Library Log</h3>

                <p className="projectSubtitle">
                  Digital Logbook & Reporting
                </p>

                <p>
                  A digital logging system for organizing student library
                  visits and generating activity reports.
                </p>
              </div>

              <div className="tags">
                <span>Database</span>
                <span>Reporting</span>
              </div>
            </article>

            {/* PROJECT 3 */}
            <article className="project">
              <div className="projectTop">
                <span>WEB APPLICATION</span>
                <span>03</span>
              </div>

              <div>
                <h3>Hotel Booking</h3>

                <p className="projectSubtitle">
                  Booking Management System
                </p>

                <p>
                  A web application for browsing accommodation options and
                  managing booking information.
                </p>
              </div>

              <div className="tags">
                <span>Web</span>
                <span>Database</span>
              </div>
            </article>

            {/* PROJECT 4 */}
            <article className="project">
              <div className="projectTop">
                <span>BACKEND</span>
                <span>04</span>
              </div>

              <div>
                <h3>Online Shop API</h3>

                <p className="projectSubtitle">REST API Project</p>

                <p>
                  Backend CRUD operations and REST API endpoints for managing
                  online shop data.
                </p>
              </div>

              <div className="tags">
                <span>REST API</span>
                <span>Backend</span>
              </div>
            </article>

            {/* PROJECT 5 */}
            <article className="project">
              <div className="projectTop">
                <span>MOBILE</span>
                <span>05</span>
              </div>

              <div>
                <h3>Lost & Found</h3>

                <p className="projectSubtitle">
                  Student Mobile Application
                </p>

                <p>
                  An application where students can post and browse lost or
                  found items and contact one another for claiming.
                </p>
              </div>

              <div className="tags">
                <span>Mobile</span>
                <span>Application</span>
              </div>
            </article>
          </div>
        </section>

        {/* TECH STACK + CERTIFICATIONS */}
        <section className="lowerGrid" id="tech">
          {/* TECH STACK */}
          <article className="card techStackCard">
            <div className="cardHeading">
              <span className="cardIcon">&lt;/&gt;</span>
              <h2>Tech Stack</h2>
            </div>

            <div className="techCategory">
              <p className="category">FRONTEND</p>

              <div className="skillTags">
                <span>HTML</span>
                <span>CSS</span>
                <span>JavaScript</span>
                <span>React</span>
                <span>React Native</span>
              </div>
            </div>

            <div className="techCategory">
              <p className="category">BACKEND</p>

              <div className="skillTags">
                <span>Node.js</span>
                <span>Express</span>
                <span>Python</span>
                <span>Java</span>
              </div>
            </div>

            <div className="techCategory">
              <p className="category">DATA & TOOLS</p>

              <div className="skillTags">
                <span>SQL</span>
                <span>Supabase</span>
                <span>MongoDB</span>
                <span>Pentaho</span>
                <span>Postman</span>
                <span>Git</span>
                <span>GitHub</span>
              </div>
            </div>
          </article>

          {/* CERTIFICATIONS */}
          <article className="card certificatesCard">
            <div className="cardHeading">
              <span className="cardIcon">06</span>
              <h2>Certifications</h2>
            </div>

            <div className="certificate">
              <div>
                <strong>SQL and Relational Databases 101</strong>
                <p>Cognitive Class · 2024</p>
              </div>

              <span>↗</span>
            </div>

            <div className="certificate">
              <div>
                <strong>Oracle Infrastructure 2024</strong>
                <p>Oracle · 2024</p>
              </div>

              <span>↗</span>
            </div>

            <div className="certificate">
              <div>
                <strong>Project Management 101: A young Professional</strong>
                <p>Ask Lex PH · 2025</p>
              </div>

              <span>↗</span>
            </div>
          </article>
        </section>

        {/* CONTACT */}
        <section className="contactCard" id="contact">
          <div>
            <p className="eyebrow">LET'S CONNECT</p>

            <h2>
              Let's build something
              <br />
              <span>useful together.</span>
            </h2>
          </div>

          <div className="contactRight">
            <p>
              I'm currently open to internship opportunities where I can
              contribute, continue learning, and gain experience working on
              real projects.
            </p>

            <div className="contactLinks">
              <a href="mailto:dkayelaine@gmail.com">
                Email
                <span>↗</span>
              </a>

              <a
                href="https://github.com/kayelainediaz"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
                <span>↗</span>
              </a>

              <a href="#home">
                Back to top
                <span>↑</span>
              </a>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer>
          <span>© 2026 Kay Elaine Diaz</span>
          <span>Designed & built by Kay.</span>
        </footer>
      </main>
    </div>
  );
}

export default App;