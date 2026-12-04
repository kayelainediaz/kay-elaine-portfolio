import './App.css';

const projects = [
  ['School Library Log','Digital Logbook & Reporting','Records student library visits and organizes data by college for monitoring and reporting.',['Database','Reporting']],
  ['Hotel Booking','Booking Management System','Database-backed website for browsing hotels and submitting reservations.',['Web','Database']],
  ['Online Shop API','REST API Project','Backend CRUD endpoints for online shop records, including request and error-handling tests.',['REST API','Backend','Postman']],
  ['Lost & Found','Student Mobile Application','Allows students to post and browse lost or found items and coordinate claims.',['Mobile','Application']]
];
const skills = {
  Frontend: ['HTML','CSS','JavaScript','React','React Native'],
  Backend: ['Node.js','Express','Python','Java','REST APIs'],
  'Data & Tools': ['SQL','PostgreSQL','Supabase','MongoDB','Pentaho','Postman','Git','GitHub'],
  'Quality Assurance': ['Manual Testing','Regression Testing','Test Case Design','Defect Reporting','Jira','Excel']
};
const certificates = [
  ['SQL and Relational Databases 101','Cognitive Class · 2024'],
  ['Oracle Infrastructure 2024','Oracle · 2024'],
  ['Project Management 101: A Young Professional','Ask Lex PH · 2025'],
  ['30 Days to Learn HTML and CSS','Cursa / Envato TutsPlus · 2025'],
  ['HTML by EJ Media','Cursa · 2025'],
  ['Introduction to Front End Development','2025']
];
function Tags({items}) { return <div className="tags">{items.map(item => <span key={item}>{item}</span>)}</div>; }
function App() {
  return <div className="portfolio" id="home">
    <header className="navbar"><a className="logo" href="#home">KAY ELAINE DIAZ<span>.</span></a><nav aria-label="Main navigation"><a href="#about">About</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#skills">Skills</a><a href="#contact">Contact</a></nav></header>
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <div><p className="status"><span/> OPEN TO WORK & INTERNSHIPS</p><p className="eyebrow">HELLO, I'M KAY.</p><h1 id="hero-title">Building thoughtful systems.<br/><em>Delivering better quality.</em></h1><p className="intro">Aspiring software developer and BS Information Technology student with hands-on experience in application development, databases and software quality assurance.</p><div className="actions"><a className="button primary" href="#projects">Explore my work ↓</a><a className="button secondary" href="#contact">Let's connect ↗</a></div></div>
        <div className="portraitWrap"><img className="portrait" src="/media/profile.jpg" alt="Kay Elaine Diaz"/><div className="portraitLabel"><small>DEVELOPER IN THE MAKING</small><strong>BS Information Technology</strong><span>New Era University · Class of 2027</span></div></div>
      </section>
      <section className="aboutGrid" id="about">
        <article className="card"><p className="eyebrow">01 / ABOUT ME</p><h2>Turning ideas into useful digital solutions.</h2><p>I'm a fourth-year IT student with experience building mobile and web applications, from database design and API integration to frontend implementation. I enjoy solving problems and developing reliable, user-focused software.</p><p>My software QA internship strengthened my attention to detail, testing skills and understanding of software development workflows.</p></article>
        <article className="card"><p className="eyebrow">02 / EDUCATION</p><h2>New Era University</h2><p className="strong">BS Information Technology</p><p>2023 – 2027 (expected)</p><p>Database management, systems integration, web and mobile development.</p></article>
        <article className="card"><p className="eyebrow">03 / QUICK INFO</p><dl><dt>BASED IN</dt><dd>Quezon City, Philippines</dd><dt>CAREER FOCUS</dt><dd>Software Development</dd><dt>ADDITIONAL EXPERIENCE</dt><dd>Software Quality Assurance</dd><dt>AVAILABILITY</dt><dd>Work & internships</dd></dl></article>
      </section>
      <section className="card experience" id="experience"><p className="eyebrow">04 / EXPERIENCE</p><div className="sectionHead"><div><h2>Software QA Intern</h2><p className="strong">Highly Succeed Inc.</p></div><p className="date">October 13 – November 23, 2026</p></div><ul><li>Created and executed test cases to validate application functionality.</li><li>Performed regression testing to identify issues after software changes.</li><li>Documented defects and testing results using Jira and Excel.</li><li>Presented testing updates during team huddles.</li></ul><Tags items={skills['Quality Assurance']}/></section>
      <section className="card" id="projects"><p className="eyebrow">05 / SELECTED WORK</p><h2>Projects I've built</h2><article className="featured"><p className="eyebrow">FEATURED PROJECT / 01</p><h3>UniDiscipline</h3><p className="strong">Student Discipline Management Application</p><p>A student conduct management system for recording violations, assigning sanctions and tracking community service. My role includes project leadership, database design, authentication, role-based APIs and frontend development.</p><Tags items={['React Native','Node.js','Express','Supabase','SQL']}/><div className="screens"><figure><a href="/media/login.webp" target="_blank" rel="noreferrer"><img src="/media/login.webp" alt="UniDiscipline sign-in interface with example credentials" loading="lazy"/></a><figcaption>Sign-in interface</figcaption></figure><figure><a href="/media/dashboard.webp" target="_blank" rel="noreferrer"><img src="/media/dashboard.webp" alt="UniDiscipline administrative dashboard" loading="lazy"/></a><figcaption>Admin dashboard</figcaption></figure></div></article><div className="projectGrid">{projects.map(([name,subtitle,description,tags],i)=><article className="project" key={name}><p className="eyebrow">PROJECT / 0{i+2}</p><h3>{name}</h3><p className="strong">{subtitle}</p><p>{description}</p><Tags items={tags}/></article>)}</div></section>
      <section className="lowerGrid" id="skills"><article className="card"><p className="eyebrow">06 / TOOLKIT</p><h2>Technical skills</h2>{Object.entries(skills).map(([group,items])=><div className="skillGroup" key={group}><h3>{group}</h3><Tags items={items}/></div>)}</article><article className="card"><p className="eyebrow">07 / LEARNING</p><h2>Certifications</h2>{certificates.map(([name,issuer])=><div className="certificate" key={name}><strong>{name}</strong><p>{issuer}</p></div>)}</article></section>
      <section className="contact" id="contact"><div><p className="eyebrow">LET'S CONNECT</p><h2>Let's build something<br/><em>useful together.</em></h2></div><div><p>I'm open to software development opportunities and internships where I can contribute, learn and grow.</p><a href="mailto:dkayelaine@gmail.com">Email <span>↗</span></a><a href="https://github.com/kayelainediaz" target="_blank" rel="noreferrer">GitHub <span>↗</span></a><a href="https://www.linkedin.com/in/kay-elaine-diaz-416749221/" target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a></div></section>
      <footer><span>© 2026 Kay Elaine Diaz</span><a href="#home">Back to top ↑</a></footer>
    </main>
  </div>;
}
export default App;
