import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-scroll'
import { resumeData } from './data/resumeData'
import { Github, Linkedin, Mail, ExternalLink, Terminal, Database, Layout, BarChart, ChevronRight } from 'lucide-react'

// Typing Animation Component
const TypingText = ({ texts }) => {
    const [index, setIndex] = useState(0);
    const [subIndex, setSubIndex] = useState(0);
    const [blink, setBlink] = useState(true);
    const [reverse, setReverse] = useState(false);

    // Blink effect
    useEffect(() => {
        const timeout2 = setTimeout(() => {
            setBlink(!blink);
        }, 500);
        return () => clearTimeout(timeout2);
    }, [blink]);

    // Typing logic
    useEffect(() => {
        if (subIndex === texts[index].length + 1 && !reverse) {
            setTimeout(() => setReverse(true), 1000);
            return;
        }

        if (subIndex === 0 && reverse) {
            setReverse(false);
            setIndex((prev) => (prev + 1) % texts.length);
            return;
        }

        const timeout = setTimeout(() => {
            setSubIndex((prev) => prev + (reverse ? -1 : 1));
        }, reverse ? 75 : 150);

        return () => clearTimeout(timeout);
    }, [subIndex, index, reverse, texts]);

    return (
        <span className="mono" style={{ color: '#3b82f6' }}>
            {texts[index].substring(0, subIndex)}
            <span className="cursor">|</span>
        </span>
    );
};

function App() {
    return (
        <div className="app">
            <header>
                <div className="container nav-container">
                    <div className="logo">Fahad VB </div>
                    <nav>
                        <ul className="nav-links">
                            <li><Link to="about" smooth={true} duration={500} offset={-80}>About</Link></li>
                            <li><Link to="skills" smooth={true} duration={500} offset={-80}>Skills</Link></li>
                            <li><Link to="experience" smooth={true} duration={500} offset={-80}>Experience</Link></li>
                            <li><Link to="projects" smooth={true} duration={500} offset={-80}>Projects</Link></li>
                            <li><Link to="contact" smooth={true} duration={500} offset={-80}>Contact</Link></li>
                        </ul>
                    </nav>
                </div>
            </header>

            <main>
                {/* Hero Section */}
                <section id="about" className="hero">
                    <div className="container hero-grid">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="hero-tag">Available for Hire</div>
                            <h1 className="hero-title">
                                Building Insights <br />
                                with <TypingText texts={['Python.', 'SQL.', 'Power BI.', 'Data Science.']} />
                            </h1>
                            <p className="hero-desc">
                                Junior Data Analyst specializing in transforming complex datasets into actionable business intelligence.
                                Focused on clean code, automated pipelines, and strategic visualizations.
                            </p>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <a href="#projects" className="hero-btn" style={{ background: '#3b82f6', color: 'white', padding: '0.8rem 2rem', borderRadius: '4px', fontWeight: '500' }}>View Projects</a>
                                <Link to="contact" smooth={true} duration={500} offset={-80} style={{ border: '1px solid #334155', padding: '0.8rem 2rem', borderRadius: '4px', fontWeight: '500', color: '#94a3b8', cursor: 'pointer' }}>Contact Me</Link>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="profile-frame"
                        >
                            <img
                                src={resumeData.personal.images.profile.includes('placeholder') ? "https://ui-avatars.com/api/?name=Fahad+VB&background=0F172A&color=3B82F6&size=600" : "/assets/profile1.jpeg"}
                                alt="Profile"
                                className="profile-img"
                            />
                        </motion.div>
                    </div>
                </section>

                {/* Stats Grid */}
                <section className="section" style={{ padding: '2rem 0', border: 'none' }}>
                    <div className="container">
                        <div className="stats-grid">
                            <div className="stat-item">
                                <h4>10+</h4>
                                <p>Projects Completed</p>
                            </div>
                            <div className="stat-item">
                                <h4>84%</h4>
                                <p>Model Accuracy</p>
                            </div>
                            <div className="stat-item">
                                <h4>40%</h4>
                                <p>Efficiency Gain</p>
                            </div>
                            <div className="stat-item">
                                <h4>4+</h4>
                                <p>Certifications</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Skills Section - Data Driven */}
                <section id="skills" className="section">
                    <div className="container">
                        <h2 className="section-title">Technical Proficiency</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>

                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', color: '#3b82f6' }}>
                                    <Terminal size={20} />
                                    <h3 style={{ margin: 0 }}>Core Stack</h3>
                                </div>
                                {['Python (Pandas, NumPy)', 'SQL (Advanced Queries)', 'Power BI (DAX)', 'Machine Learning'].map((skill, i) => (
                                    <div key={i} className="skill-group">
                                        <div className="skill-header">
                                            <span>{skill}</span>
                                            <span style={{ color: '#3b82f6' }}>{95 - (i * 5)}%</span>
                                        </div>
                                        <div className="progress-track">
                                            <motion.div
                                                className="progress-bar"
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${95 - (i * 5)}%` }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 1, delay: 0.2 }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', color: '#10b981' }}>
                                    <Database size={20} />
                                    <h3 style={{ margin: 0 }}>Tools & Libraries</h3>
                                </div>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
                                    {resumeData.skills.tools.map(tool => (
                                        <span key={tool} style={{ border: '1px solid #334155', padding: '0.5rem 1rem', borderRadius: '4px', background: '#1e293b', fontSize: '0.9rem' }}>{tool}</span>
                                    ))}
                                    {resumeData.skills.dataScience.map(s => (
                                        <span key={s} style={{ border: '1px solid #334155', padding: '0.5rem 1rem', borderRadius: '4px', background: '#1e293b', fontSize: '0.9rem' }}>{s}</span>
                                    ))}
                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                {/* Experience - Commit History Style */}
                <section id="experience" className="section">
                    <div className="container">
                        <h2 className="section-title">Professional Trajectory</h2>
                        <div className="timeline">
                            {resumeData.experience.map((exp, idx) => (
                                <motion.div
                                    key={idx}
                                    className="timeline-item"
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                >
                                    <div className="timeline-node"></div>
                                    <span className="mono" style={{ color: '#94a3b8', fontSize: '0.9rem' }}>{exp.period}</span>
                                    <h3 className="role-title" style={{ marginTop: '0.5rem' }}>{exp.role}</h3>
                                    <span className="company-name">{exp.company} | {exp.location}</span>
                                    <ul style={{ paddingLeft: '1.2rem', color: '#cbd5e1', marginTop: '1rem' }}>
                                        {exp.achievements.map((item, i) => (
                                            <li key={i} style={{ marginBottom: '0.5rem' }}>{item}</li>
                                        ))}
                                    </ul>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Projects - Dashboard Cards */}
                <section id="projects" className="section">
                    <div className="container">
                        <h2 className="section-title">Featured Deployments</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
                            {resumeData.projects.map((project, index) => (
                                <motion.div
                                    key={index}
                                    className="project-card"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                >


                                    <div style={{ height: '200px', overflow: 'hidden', borderBottom: '1px solid #334155' }}>
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                            onError={(e) => { e.target.src = `https://placehold.co/600x400/1e293b/3b82f6?text=SYSTEM_DATA` }}
                                        />
                                    </div>
                                    <div className="card-body">
                                        <h3>{project.title}</h3>
                                        <div className="tech-stack">
                                            {project.tech.split('+').map(t => <span key={t} className="tech-badge">{t.trim()}</span>)}
                                        </div>
                                        <p style={{ color: '#94a3b8', fontSize: '0.95rem', margin: '1rem 0' }}>
                                            {project.description[0]}
                                        </p>
                                        <a href={project.link} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#3b82f6', fontWeight: '500' }}>
                                            View Repository <ExternalLink size={16} />
                                        </a>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Contact */}
                <section id="contact" className="section" style={{ border: 'none' }}>
                    <div className="container" style={{ textAlign: 'center', maxWidth: '600px' }}>
                        <div style={{ background: '#1e293b', padding: '3rem', borderRadius: '8px', border: '1px solid #334155' }}>
                            <h2 style={{ marginBottom: '1rem' }}>Initiate Connection</h2>
                            <p style={{ color: '#94a3b8', marginBottom: '2rem' }}>
                                Ready to discuss data strategy or analysis requirements?
                            </p>
                            <a
                                href={`mailto:${resumeData.personal.email}`}
                                onClick={(e) => {
                                    e.preventDefault();
                                    navigator.clipboard.writeText(resumeData.personal.email);
                                    alert("Email copied to clipboard!");
                                    window.location.href = `mailto:${resumeData.personal.email}`;
                                }}
                                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.8rem', background: '#3b82f6', color: 'white', padding: '1rem 2rem', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }}
                            >
                                <Mail size={18} /> {resumeData.personal.email}
                            </a>

                            <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginTop: '3rem' }}>
                                <a href={resumeData.personal.github} target="_blank" rel="noreferrer" className="mono" style={{ color: '#64748b', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Github size={18} /> /github
                                </a>
                                <a href={resumeData.personal.linkedin} target="_blank" rel="noreferrer" className="mono" style={{ color: '#64748b', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Linkedin size={18} /> /linkedin
                                </a>
                            </div>
                        </div>
                        <p className="mono" style={{ color: '#475569', fontSize: '0.8rem', marginTop: '2rem' }}>
                            TIMEOUT: SESSION_ACTIVE // &copy; {new Date().getFullYear()} Fahad VB
                        </p>
                    </div>
                </section>

            </main>
        </div>
    )
}

export default App
