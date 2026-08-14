export const generateStaticIndexHtml = () => `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Megha S R — Portfolio</title>
    <meta name="description" content="Static Portfolio Website of Megha S R — BCA Graduate & Aspiring IT Professional">
    <link rel="stylesheet" href="styles.css">
    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
</head>
<body>

    <!-- Header / Navbar -->
    <header class="navbar">
        <div class="nav-container">
            <a href="#home" class="logo">
                <span class="logo-name">Megha S R</span>
                <span class="logo-badge">BCA Graduate</span>
            </a>
            
            <nav class="nav-links" id="navLinks">
                <a href="#home" class="nav-link active">Home</a>
                <a href="#about" class="nav-link">About</a>
                <a href="#education" class="nav-link">Education</a>
                <a href="#skills" class="nav-link">Skills</a>
                <a href="#strengths" class="nav-link">Strengths</a>
                <a href="#interests" class="nav-link">Interests</a>
                <a href="#contact" class="nav-link btn-cta-sm">Contact Me</a>
            </nav>

            <button class="mobile-menu-btn" id="menuToggle" aria-label="Toggle navigation">
                <span></span>
                <span></span>
                <span></span>
            </button>
        </div>
    </header>

    <!-- Main Content -->
    <main>
        <!-- Hero Section -->
        <section id="home" class="hero-section">
            <div class="container hero-container">
                <div class="hero-text">
                    <div class="hero-badge">BCA Graduate • Aspiring IT Professional</div>
                    <h1 class="hero-heading">Hello, I’m <span class="highlight-text">Megha S R</span></h1>
                    <p class="hero-subtext">
                        I am a passionate and enthusiastic BCA graduate from Bengaluru University. I am interested in programming and technology, enjoy learning new skills, and have a strong interest in problem-solving.
                    </p>
                    <div class="hero-actions">
                        <a href="#skills" class="btn btn-primary">View My Skills</a>
                        <a href="#contact" class="btn btn-secondary">Contact Me</a>
                    </div>
                </div>

                <div class="hero-card-frame">
                    <div class="profile-card">
                        <div class="avatar-circle">M</div>
                        <h3>Megha S R</h3>
                        <p class="role-title">BCA Graduate (8.17 CGPA)</p>
                        <p class="university-name">Bengaluru University</p>
                        <div class="card-pills">
                            <span class="pill">Python</span>
                            <span class="pill">Java Fundamentals</span>
                            <span class="pill">SQL</span>
                            <span class="pill">HTML</span>
                        </div>
                        <div class="card-location">📍 Bengaluru, Karnataka &nbsp;|&nbsp; 📞 +91 6363888702 &nbsp;|&nbsp; 🔗 Megha Rajesh</div>
                    </div>
                </div>
            </div>

            <!-- Quick Highlights -->
            <div class="container">
                <div class="highlights-grid">
                    <div class="highlight-card">
                        <div class="highlight-icon">🎓</div>
                        <div>
                            <h4>BCA Graduate</h4>
                            <p>8.17 CGPA Aggregate</p>
                        </div>
                    </div>
                    <div class="highlight-card">
                        <div class="highlight-icon">💻</div>
                        <div>
                            <h4>Python & Java</h4>
                            <p>Core Fundamentals & OOP</p>
                        </div>
                    </div>
                    <div class="highlight-card">
                        <div class="highlight-icon">🗄️</div>
                        <div>
                            <h4>SQL & HTML</h4>
                            <p>Database & Web Design</p>
                        </div>
                    </div>
                    <div class="highlight-card">
                        <div class="highlight-icon">⚡</div>
                        <div>
                            <h4>Quick Learner</h4>
                            <p>Team Player & Enthusiastic</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- About Section -->
        <section id="about" class="section bg-card">
            <div class="container">
                <h2 class="section-title">About Me</h2>
                <div class="about-grid">
                    <div class="about-content">
                        <p class="lead-text">
                            Hello! I am Megha S R, a passionate and enthusiastic BCA graduate from Bengaluru University. I am interested in programming and technology and enjoy learning new skills. I am a quick learner with a positive attitude, good communication skills, and a strong interest in problem-solving.
                        </p>
                        
                        <div class="career-goal-box">
                            <div class="goal-tag">CAREER GOAL</div>
                            <p>
                                My goal is to begin my professional career in the IT field, where I can use my technical knowledge and continuously develop my skills. I want to work in a challenging environment, gain practical experience, and contribute positively to the organization.
                            </p>
                        </div>
                    </div>

                    <div class="about-stats">
                        <div class="stat-box">
                            <span class="stat-num">8.17</span>
                            <span class="stat-label">BCA CGPA</span>
                        </div>
                        <div class="stat-box">
                            <span class="stat-num">89.6%</span>
                            <span class="stat-label">PUC Result</span>
                        </div>
                        <div class="stat-box">
                            <span class="stat-num">5+</span>
                            <span class="stat-label">Core Technical Skills</span>
                        </div>
                        <div class="stat-box">
                            <span class="stat-num">2</span>
                            <span class="stat-label">Languages Known</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Education Section -->
        <section id="education" class="section">
            <div class="container">
                <h2 class="section-title">Education</h2>
                <p class="section-subtitle">Academic qualifications and results from Bengaluru University and Karnataka State Board.</p>
                
                <div class="education-grid">
                    <!-- BCA -->
                    <div class="education-card">
                        <div class="edu-badge">8.17 CGPA</div>
                        <h3>BCA (Bachelor of Computer Applications)</h3>
                        <div class="edu-institution">Bengaluru University</div>
                        <ul class="edu-highlights">
                            <li>Graduated with a strong 8.17 CGPA aggregate score.</li>
                            <li>Coursework in Object-Oriented Programming, Python, Java, Database Systems, and Web Technologies.</li>
                        </ul>
                    </div>

                    <!-- PUC -->
                    <div class="education-card">
                        <div class="edu-badge">89.6% Score</div>
                        <h3>PUC (Pre-University Course)</h3>
                        <div class="edu-institution">Karnataka State Board</div>
                        <ul class="edu-highlights">
                            <li>Secured distinction with 89.6% score.</li>
                            <li>Science background building solid mathematical and analytical reasoning.</li>
                        </ul>
                    </div>

                    <!-- SSLC -->
                    <div class="education-card">
                        <div class="edu-badge">80% Score</div>
                        <h3>SSLC (Secondary School)</h3>
                        <div class="edu-institution">Karnataka State Board</div>
                        <ul class="edu-highlights">
                            <li>Passed with 80% distinction score.</li>
                            <li>Foundational grounding in science, mathematics, and languages.</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>

        <!-- Technical Skills Section -->
        <section id="skills" class="section bg-card">
            <div class="container">
                <h2 class="section-title">Technical Skills</h2>
                <p class="section-subtitle">Core technologies and tools mastered during BCA studies.</p>

                <div class="skills-grid">
                    <div class="skill-card">
                        <div class="skill-header">
                            <div class="skill-icon">🐍</div>
                            <div>
                                <h3>Python</h3>
                                <span class="skill-category">Programming Languages</span>
                            </div>
                        </div>
                        <p>Core syntax, control flow, functions, file handling, and algorithmic logic.</p>
                    </div>

                    <div class="skill-card">
                        <div class="skill-header">
                            <div class="skill-icon">☕</div>
                            <div>
                                <h3>Fundamentals of Java</h3>
                                <span class="skill-category">Programming Languages</span>
                            </div>
                        </div>
                        <p>Object-Oriented Programming (OOP) principles, classes, objects, and basic syntax.</p>
                    </div>

                    <div class="skill-card">
                        <div class="skill-header">
                            <div class="skill-icon">🗄️</div>
                            <div>
                                <h3>SQL</h3>
                                <span class="skill-category">Databases</span>
                            </div>
                        </div>
                        <p>Relational queries, DDL/DML, table joins, data retrieval, and data manipulation.</p>
                    </div>

                    <div class="skill-card">
                        <div class="skill-header">
                            <div class="skill-icon">🌐</div>
                            <div>
                                <h3>HTML</h3>
                                <span class="skill-category">Web Technology</span>
                            </div>
                        </div>
                        <p>Semantic page layout, forms, structured elements, and clean document markup.</p>
                    </div>

                    <div class="skill-card">
                        <div class="skill-header">
                            <div class="skill-icon">📊</div>
                            <div>
                                <h3>MS Office</h3>
                                <span class="skill-category">Productivity Tools</span>
                            </div>
                        </div>
                        <p>MS Excel data analysis, MS Word documentation, and PowerPoint presentations.</p>
                    </div>
                </div>

                <div class="skill-note">
                    💬 "I am interested in improving my programming skills and learning new technologies that can help me build a successful career in the IT field."
                </div>
            </div>
        </section>

        <!-- Strengths Section -->
        <section id="strengths" class="section">
            <div class="container">
                <h2 class="section-title">Strengths & Qualities</h2>
                <p class="section-subtitle">Key interpersonal and professional attributes that drive consistent growth.</p>

                <div class="strengths-grid">
                    <div class="strength-card">
                        <div class="strength-icon">💬</div>
                        <h3>Good Communication Skills</h3>
                        <p>Expressing thoughts clearly, writing documentation, and presenting ideas structuredly.</p>
                    </div>

                    <div class="strength-card">
                        <div class="strength-icon">🧩</div>
                        <h3>Problem-solving Ability</h3>
                        <p>Breaking down complex tasks into step-by-step logical solutions.</p>
                    </div>

                    <div class="strength-card">
                        <div class="strength-icon">🎯</div>
                        <h3>Commitment to Work</h3>
                        <p>Dedicated to delivering quality results reliably and on schedule.</p>
                    </div>

                    <div class="strength-card">
                        <div class="strength-icon">✨</div>
                        <h3>Positive Attitude</h3>
                        <p>Optimistic mindset when approaching new technical challenges.</p>
                    </div>

                    <div class="strength-card">
                        <div class="strength-icon">🚀</div>
                        <h3>Quick Learner</h3>
                        <p>Rapidly acquiring new skills, tools, and technical concepts.</p>
                    </div>

                    <div class="strength-card">
                        <div class="strength-icon">🤝</div>
                        <h3>Teamwork</h3>
                        <p>Collaborating smoothly with peers to achieve group objectives.</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Interests & Languages Section -->
        <section id="interests" class="section bg-card">
            <div class="container">
                <div class="dual-grid">
                    <div>
                        <h2 class="section-title">Languages Known</h2>
                        <div class="languages-list">
                            <div class="lang-card">
                                <div>
                                    <h4 style="margin:0; font-size: 1.1rem; color: var(--primary);">Kannada</h4>
                                    <p style="margin: 4px 0 0; color: var(--muted); font-size:0.9rem;">Native / Fluent</p>
                                </div>
                                <span class="pill">Native</span>
                            </div>
                            <div class="lang-card">
                                <div>
                                    <h4 style="margin:0; font-size: 1.1rem; color: var(--primary);">English</h4>
                                    <p style="margin: 4px 0 0; color: var(--muted); font-size:0.9rem;">Professional Working Proficiency</p>
                                </div>
                                <span class="pill">Fluent</span>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h2 class="section-title">Interests</h2>
                        <div class="interests-list">
                            <div class="interest-item">
                                <span class="interest-icon">💻</span>
                                <div>
                                    <h4>Programming</h4>
                                    <p>Writing algorithms and developing software solutions.</p>
                                </div>
                            </div>
                            <div class="interest-item">
                                <span class="interest-icon">📚</span>
                                <div>
                                    <h4>Reading</h4>
                                    <p>Learning new topics and expanding general knowledge.</p>
                                </div>
                            </div>
                            <div class="interest-item">
                                <span class="interest-icon">🎵</span>
                                <div>
                                    <h4>Listening to Music</h4>
                                    <p>Improving focus, creativity, and mental concentration.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Contact Section -->
        <section id="contact" class="section">
            <div class="container">
                <h2 class="section-title">Let’s Connect</h2>
                <p class="section-subtitle">Open for entry-level IT roles, software graduate opportunities, and technical roles.</p>

                <div class="contact-grid">
                    <div class="contact-info">
                        <div class="info-card">
                            <div class="info-icon">✉️</div>
                            <div>
                                <h4>Email</h4>
                                <a href="mailto:megharajesh43@gmail.com">megharajesh43@gmail.com</a>
                            </div>
                        </div>

                        <div class="info-card">
                            <div class="info-icon">📞</div>
                            <div>
                                <h4>Phone</h4>
                                <a href="tel:6363888702">+91 6363888702</a>
                            </div>
                        </div>

                        <div class="info-card">
                            <div class="info-icon">🔗</div>
                            <div>
                                <h4>LinkedIn Profile</h4>
                                <p style="margin:0; font-weight:600; color: var(--text);">Megha Rajesh</p>
                            </div>
                        </div>

                        <div class="info-card">
                            <div class="info-icon">📍</div>
                            <div>
                                <h4>Location</h4>
                                <p style="margin:0; color: var(--text);">Bengaluru, Karnataka, India</p>
                            </div>
                        </div>
                    </div>

                    <form class="contact-form" id="contactForm">
                        <div class="form-group">
                            <label for="name">Your Name</label>
                            <input type="text" id="name" required placeholder="e.g., Recruiter / Hiring Manager">
                        </div>
                        <div class="form-group">
                            <label for="email">Your Email</label>
                            <input type="email" id="email" required placeholder="e.g., recruiter@company.com">
                        </div>
                        <div class="form-group">
                            <label for="subject">Subject</label>
                            <input type="text" id="subject" required placeholder="e.g., Opportunity for BCA Graduate">
                        </div>
                        <div class="form-group">
                            <label for="message">Message</label>
                            <textarea id="message" rows="4" required placeholder="Write your message here..."></textarea>
                        </div>
                        <button type="submit" class="btn btn-primary" style="width: 100%;">Send Message</button>
                    </form>
                </div>
            </div>
        </section>
    </main>

    <!-- Footer -->
    <footer class="footer">
        <div class="container footer-content">
            <p>Megha S R | <a href="mailto:megharajesh43@gmail.com">megharajesh43@gmail.com</a> | 📞 +91 6363888702 | LinkedIn: Megha Rajesh</p>
            <p>© 2026 Megha S R. All rights reserved. • Blue + Cyan + White Theme</p>
        </div>
    </footer>

    <script src="script.js"></script>
</body>
</html>`;

export const generateStaticStylesCss = () => `/* CSS Stylesheet — Megha S R Static Portfolio */
:root {
  --primary: #0F2B46;
  --accent: #2563EB;
  --accent-hover: #1D4ED8;
  --accent-cyan: #2563EB;
  --bg: #FFFFFF;
  --card: #EFF6FF;
  --text: #1F2937;
  --muted: #4B5563;
  --border: #BFDBFE;
  --radius: 12px;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  background-color: var(--bg);
  color: var(--text);
  line-height: 1.6;
  scroll-behavior: smooth;
}

a {
  color: inherit;
  text-decoration: none;
}

/* Container */
.container {
  max-width: 1140px;
  margin: 0 auto;
  padding: 0 20px;
}

.section {
  padding: 80px 0;
}

.bg-card {
  background-color: var(--card);
}

.section-title {
  font-size: 2rem;
  font-weight: 700;
  color: var(--primary);
  margin-bottom: 12px;
  text-align: center;
}

.section-subtitle {
  text-align: center;
  color: var(--muted);
  max-width: 600px;
  margin: 0 auto 40px;
  font-size: 1rem;
}

/* Navbar */
.navbar {
  position: sticky;
  top: 0;
  background-color: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border);
  z-index: 1000;
}

.nav-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 70px;
  max-width: 1140px;
  margin: 0 auto;
  padding: 0 20px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 700;
  color: var(--primary);
  font-size: 1.25rem;
}

.logo-badge {
  font-size: 0.75rem;
  background-color: #EFF6FF;
  color: var(--accent);
  padding: 2px 8px;
  border-radius: 999px;
  border: 1px solid #BFDBFE;
}

.nav-links {
  display: flex;
  gap: 24px;
  align-items: center;
}

.nav-link {
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--muted);
  transition: color 0.2s;
}

.nav-link:hover, .nav-link.active {
  color: var(--accent);
}

.btn-cta-sm {
  background-color: var(--accent);
  color: #fff !important;
  padding: 8px 16px;
  border-radius: 8px;
}

.btn-cta-sm:hover {
  background-color: var(--accent-hover);
}

.mobile-menu-btn {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  flex-direction: column;
  gap: 5px;
}

.mobile-menu-btn span {
  width: 24px;
  height: 2px;
  background-color: var(--primary);
}

/* Hero Section */
.hero-section {
  padding: 80px 0 60px;
}

.hero-container {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 40px;
  align-items: center;
  margin-bottom: 50px;
}

.hero-badge {
  display: inline-block;
  background-color: #EFF6FF;
  color: var(--accent);
  border: 1px solid #BFDBFE;
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 600;
  margin-bottom: 20px;
}

.hero-heading {
  font-size: 3rem;
  font-weight: 800;
  color: var(--primary);
  line-height: 1.15;
  margin-bottom: 20px;
}

.highlight-text {
  color: var(--accent);
}

.hero-subtext {
  font-size: 1.1rem;
  color: var(--muted);
  margin-bottom: 30px;
}

.hero-actions {
  display: flex;
  gap: 16px;
}

.btn {
  display: inline-block;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  border: none;
  transition: all 0.2s;
}

.btn-primary {
  background-color: var(--accent);
  color: #fff;
}

.btn-primary:hover {
  background-color: var(--accent-hover);
}

.btn-secondary {
  background-color: var(--card);
  color: var(--primary);
  border: 1px solid var(--border);
}

.btn-secondary:hover {
  background-color: #F1F5F9;
}

/* Profile Card */
.profile-card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 30px;
  text-align: center;
  box-shadow: 0 10px 25px -5px rgba(0,0,0,0.05);
}

.avatar-circle {
  width: 90px;
  height: 90px;
  background: linear-gradient(135deg, var(--primary), var(--accent));
  color: white;
  font-size: 2.5rem;
  font-weight: 700;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
}

.profile-card h3 {
  font-size: 1.4rem;
  color: var(--primary);
}

.role-title {
  color: var(--accent);
  font-weight: 600;
  font-size: 0.95rem;
}

.university-name {
  color: var(--muted);
  font-size: 0.85rem;
  margin-bottom: 16px;
}

.card-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  justify-content: center;
  margin-bottom: 16px;
}

.pill {
  background-color: #F1F5F9;
  color: var(--primary);
  font-size: 0.75rem;
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid var(--border);
}

.card-location {
  font-size: 0.85rem;
  color: var(--muted);
}

/* Highlights Grid */
.highlights-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px;
}

.highlight-card {
  background-color: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
}

.highlight-icon {
  font-size: 1.8rem;
  background: #EFF6FF;
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
}

.highlight-card h4 {
  font-size: 1rem;
  color: var(--primary);
}

.highlight-card p {
  font-size: 0.85rem;
  color: var(--muted);
}

/* About Section */
.about-grid {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 40px;
  align-items: start;
}

.lead-text {
  font-size: 1.1rem;
  color: var(--text);
  margin-bottom: 24px;
}

.career-goal-box {
  background-color: #EFF6FF;
  border-left: 4px solid var(--accent);
  padding: 20px;
  border-radius: 0 var(--radius) var(--radius) 0;
}

.goal-tag {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--accent);
  letter-spacing: 1px;
  margin-bottom: 8px;
}

.about-stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.stat-box {
  background-color: var(--bg);
  border: 1px solid var(--border);
  padding: 20px;
  border-radius: var(--radius);
  text-align: center;
}

.stat-num {
  display: block;
  font-size: 1.8rem;
  font-weight: 800;
  color: var(--accent);
}

.stat-label {
  font-size: 0.85rem;
  color: var(--muted);
}

/* Education Cards */
.education-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
}

.education-card {
  background-color: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 28px;
  position: relative;
}

.edu-badge {
  position: absolute;
  top: 24px;
  right: 24px;
  background-color: #DCFCE7;
  color: #15803D;
  font-size: 0.8rem;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 999px;
}

.education-card h3 {
  font-size: 1.2rem;
  color: var(--primary);
  margin-bottom: 6px;
  padding-right: 80px;
}

.edu-institution {
  color: var(--accent);
  font-weight: 600;
  font-size: 0.9rem;
  margin-bottom: 16px;
}

.edu-highlights {
  list-style: none;
}

.edu-highlights li {
  font-size: 0.9rem;
  color: var(--muted);
  margin-bottom: 8px;
  position: relative;
  padding-left: 16px;
}

.edu-highlights li::before {
  content: "•";
  color: var(--accent);
  font-weight: bold;
  position: absolute;
  left: 0;
}

/* Skills Grid */
.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.skill-card {
  background-color: var(--bg);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 20px;
  transition: transform 0.2s;
}

.skill-card:hover {
  transform: translateY(-4px);
}

.skill-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.skill-icon {
  font-size: 1.5rem;
}

.skill-card h3 {
  font-size: 1.05rem;
  color: var(--primary);
}

.skill-category {
  font-size: 0.75rem;
  color: var(--muted);
  display: block;
}

.skill-card p {
  font-size: 0.85rem;
  color: var(--muted);
}

.skill-note {
  text-align: center;
  font-style: italic;
  color: var(--muted);
  font-size: 0.95rem;
  max-width: 800px;
  margin: 0 auto;
}

/* Strengths Grid */
.strengths-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
}

.strength-card {
  background-color: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 24px;
}

.strength-icon {
  font-size: 2rem;
  margin-bottom: 12px;
}

.strength-card h3 {
  font-size: 1.1rem;
  color: var(--primary);
  margin-bottom: 8px;
}

.strength-card p {
  font-size: 0.9rem;
  color: var(--muted);
}

/* Dual Grid */
.dual-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
}

.languages-list, .interests-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.lang-card {
  background-color: var(--bg);
  border: 1px solid var(--border);
  padding: 16px 20px;
  border-radius: var(--radius);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.interest-item {
  display: flex;
  gap: 16px;
  align-items: center;
  background-color: var(--bg);
  border: 1px solid var(--border);
  padding: 16px 20px;
  border-radius: var(--radius);
}

.interest-icon {
  font-size: 1.8rem;
}

.interest-item h4 {
  font-size: 1.05rem;
  color: var(--primary);
}

.interest-item p {
  font-size: 0.85rem;
  color: var(--muted);
}

/* Contact Grid */
.contact-grid {
  display: grid;
  grid-template-columns: 0.8fr 1.2fr;
  gap: 40px;
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.info-card {
  background-color: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
}

.info-icon {
  font-size: 1.5rem;
  background: #EFF6FF;
  width: 48px;
  height: 48px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.info-card h4 {
  font-size: 0.9rem;
  color: var(--muted);
}

.info-card a {
  color: var(--accent);
  font-weight: 600;
}

.contact-form {
  background-color: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 30px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-group label {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--primary);
}

.form-group input, .form-group textarea {
  padding: 10px 14px;
  border: 1px solid var(--border);
  border-radius: 8px;
  font-family: inherit;
  font-size: 0.95rem;
}

.form-group input:focus, .form-group textarea:focus {
  outline: none;
  border-color: var(--accent);
}

/* Footer */
.footer {
  background-color: var(--primary);
  color: #94A3B8;
  padding: 40px 0;
  font-size: 0.9rem;
  border-top: 1px solid rgba(255,255,255,0.1);
}

.footer-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  text-align: center;
}

.footer a {
  color: #38BDF8;
}

/* Mobile Responsiveness */
@media (max-width: 868px) {
  .hero-container, .about-grid, .dual-grid, .contact-grid {
    grid-template-columns: 1fr;
  }
  
  .hero-heading {
    font-size: 2.2rem;
  }

  .nav-links {
    display: none;
    position: absolute;
    top: 70px;
    left: 0;
    right: 0;
    background-color: var(--card);
    flex-direction: column;
    padding: 20px;
    border-bottom: 1px solid var(--border);
  }

  .nav-links.show {
    display: flex;
  }

  .mobile-menu-btn {
    display: flex;
  }
}
`;

export const generateStaticScriptJs = () => `// JavaScript — Megha S R Portfolio Interactive Script
document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation Toggle
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('show');
    });
  }

  // Active Navigation Link on Scroll
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 100;
      const sectionId = section.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        current = sectionId;
      }
    });

    navItems.forEach(item => {
      item.classList.remove('active');
      if (item.getAttribute('href') === \`#\${current}\`) {
        item.classList.add('active');
      }
    });
  });

  // Contact Form Submission Handling
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const subject = document.getElementById('subject').value;
      const message = document.getElementById('message').value;

      // Construct mailto link
      const mailtoUrl = \`mailto:megharajesh43@gmail.com?subject=\${encodeURIComponent(subject)}&body=\${encodeURIComponent('Name: ' + name + '\\nEmail: ' + email + '\\n\\nMessage:\\n' + message)}\`;
      
      alert(\`Thank you, \${name}! Your message has been prepared. Opening your email client to send to megharajesh43@gmail.com.\`);
      window.location.href = mailtoUrl;
    });
  }
});
`;
