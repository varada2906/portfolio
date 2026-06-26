import React, { useState } from 'react';
import { Menu, X, Github, Linkedin, Mail, Phone, ExternalLink } from 'lucide-react';

export default function Portfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-gray-950/95 backdrop-blur-sm z-50 border-b border-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <button onClick={() => scrollToSection('home')} className="text-xl font-bold text-blue-400 hover:text-blue-300 transition">
            VK.
          </button>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            {['about', 'skills', 'projects', 'experience', 'education', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="text-sm text-gray-400 hover:text-white transition capitalize"
              >
                {item}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-gray-950 border-t border-gray-800">
            <div className="flex flex-col gap-4 p-4">
              {['about', 'skills', 'projects', 'experience', 'education', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="text-left text-sm text-gray-400 hover:text-white transition capitalize"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-start mb-12">
            <div className="flex-1">
              <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">
                Hi, I'm Varada. I build software that ships.
              </h1>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl leading-relaxed">
                Computer Engineering student crafting reliable backends with Java & Spring Boot, real-time systems, and cross-platform apps in Flutter.
              </p>
              <div className="flex gap-4 flex-wrap">
                <button
                  onClick={() => scrollToSection('projects')}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition font-medium"
                >
                  See my work
                </button>
                <a
                  href="https://linkedin.com/in/varada-korlahalli-17b427259"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 border-2 border-blue-500 text-blue-400 rounded-lg hover:bg-blue-950 transition font-medium"
                >
                  Connect on LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex gap-6 text-gray-500">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition">
              <Github size={24} />
            </a>
            <a href="https://linkedin.com/in/varada-korlahalli-17b427259" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition">
              <Linkedin size={24} />
            </a>
            <a href="mailto:varadakorlahalli@gmail.com" className="hover:text-blue-400 transition">
              <Mail size={24} />
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="flex gap-4 mb-12">
            <span className="text-blue-500 font-semibold">01</span>
            <div className="flex-1">
              <h2 className="text-4xl font-bold mb-8">A builder at heart.</h2>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                I'm a final-year Computer Science student at Sinhgad Academy of Engineering, Pune, fascinated by what happens between a request and a response — the systems, the data, the moment it all clicks.
              </p>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                I gravitate toward backend engineering with Java & Spring Boot, real-time communication over WebSockets, and clean REST API design. I also build mobile experiences in Flutter when an idea calls for a phone in someone's hand.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Outside of code, I led the Computer Department of NSS — two years of organizing, mentoring, and shipping things that aren't just lines in a repo.
              </p>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mt-12">
                <div>
                  <div className="text-3xl font-bold text-blue-400">8.10</div>
                  <div className="text-sm text-gray-400">CGPA</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-400">3+</div>
                  <div className="text-sm text-gray-400">Major Projects</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-400">2 yrs</div>
                  <div className="text-sm text-gray-400">NSS Service</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-400">2026</div>
                  <div className="text-sm text-gray-400">Graduation</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-950">
        <div className="max-w-6xl mx-auto">
          <div className="flex gap-4 mb-12">
            <span className="text-blue-500 font-semibold">02</span>
            <div className="flex-1">
              <h2 className="text-4xl font-bold mb-12">The toolbox.</h2>

              <div className="grid sm:grid-cols-2 gap-12">
                {[
                  { title: 'Languages', items: ['Java', 'Python', 'SQL'] },
                  { title: 'Frameworks', items: ['Spring Boot', 'Spring Data JPA', 'Flutter', 'JavaFX'] },
                  { title: 'Real-Time & APIs', items: ['WebSocket', 'REST APIs', 'Swagger'] },
                  { title: 'Databases', items: ['PostgreSQL', 'MySQL', 'Firebase/Firestore'] },
                  { title: 'AI/Dev Tools', items: ['GitHub Copilot', 'Claude Code', 'Cursor', 'Docker'] },
                  { title: 'Version Control', items: ['Git', 'GitHub', 'Maven'] },
                ].map((skillGroup, idx) => (
                  <div key={idx}>
                    <h3 className="font-semibold text-white mb-4">{skillGroup.title}</h3>
                    <div className="flex flex-wrap gap-2">
                      {skillGroup.items.map((skill, i) => (
                        <span key={i} className="px-3 py-1 bg-gray-800 text-blue-300 rounded-full text-sm">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="flex gap-4 mb-12">
            <span className="text-blue-500 font-semibold">03</span>
            <div className="flex-1">
              <h2 className="text-4xl font-bold mb-12">Things I've shipped.</h2>

              <div className="space-y-12">
                {[
                  {
                    num: '01',
                    title: 'Real-Time Order Tracking System',
                    description: 'A production-grade order pipeline that pushes status updates to clients the instant they happen — no polling, no stale UIs.',
                    highlights: [
                      'Designed CRUD REST APIs on Spring Boot with Spring Data JPA for the order lifecycle',
                      'Replaced polling with a WebSocket channel that streams status changes to a live dashboard',
                      'Documented and tested the full API surface with Swagger / OpenAPI',
                      'Persisted orders and users in PostgreSQL with a normalized relational schema',
                    ],
                    tags: ['Java', 'Spring Boot', 'WebSocket', 'PostgreSQL', 'Swagger'],
                  },
                  {
                    num: '02',
                    title: 'Raksha Kavach — Healthcare & Welfare Platform',
                    description: 'A desktop healthcare companion that brings government schemes, blood banks, organ donation, and hospital availability under one secure roof.',
                    highlights: [
                      'Built a JavaFX desktop app with a secure login flow and modular dashboard',
                      'Integrated Firestore REST APIs for real-time hospital bed, blood bank, and ambulance data',
                      'Surfaced welfare scheme links so users could reach government services in one click',
                      'Led a 4-member team through OOP-driven design and feature integration',
                    ],
                    tags: ['Java 8', 'JavaFX', 'Firebase', 'OOP'],
                  },
                  {
                    num: '03',
                    title: 'Smart Pune Commute — AI Transport Assistant',
                    description: 'A Flutter app that turns Pune\'s chaotic commute into a guided experience, with AI-suggested routes and live tracking.',
                    highlights: [
                      'Built cross-platform UI in Flutter with clean state management for live updates',
                      'Integrated Google Maps API for real-time tracking and turn-by-turn navigation',
                      'Layered AI-based route suggestions over historical and live travel data',
                      'Modeled drivers, riders, and routes on Firebase for fast iteration',
                    ],
                    tags: ['Flutter', 'Dart', 'Firebase', 'Google Maps API'],
                  },
                ].map((project, idx) => (
                  <div key={idx} className="border-b border-gray-700 pb-12 last:border-b-0">
                    <div className="flex gap-6">
                      <span className="text-blue-500 font-bold text-2xl flex-shrink-0">{project.num}</span>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold mb-3 text-white">{project.title}</h3>
                        <p className="text-gray-300 mb-6 text-lg">{project.description}</p>
                        <ul className="space-y-2 mb-6">
                          {project.highlights.map((highlight, i) => (
                            <li key={i} className="flex gap-3 text-gray-300">
                              <span className="text-blue-500 flex-shrink-0">•</span>
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="flex flex-wrap gap-2">
                          {project.tags.map((tag, i) => (
                            <span key={i} className="px-3 py-1 bg-gray-800 text-blue-300 rounded-full text-sm font-medium">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-950">
        <div className="max-w-6xl mx-auto">
          <div className="flex gap-4 mb-12">
            <span className="text-blue-500 font-semibold">04</span>
            <div className="flex-1">
              <h2 className="text-4xl font-bold mb-12">Leadership & service.</h2>

              <div className="space-y-8">
                {[
                  {
                    title: 'Head of Computer Department',
                    org: 'National Service Scheme (NSS)',
                    period: '3rd Year of Engineering',
                    points: [
                      'Led the Computer Department wing, organizing technical drives and digital outreach for student volunteers.',
                      'Coordinated cross-team initiatives across two years of active NSS service.',
                    ],
                  },
                  {
                    title: 'SuperX Project Program',
                    org: 'Core2Web',
                    period: 'Certification',
                    points: [
                      'Completed an intensive project-based program in Java and Flutter — building end-to-end applications under mentorship.',
                    ],
                  },
                ].map((exp, idx) => (
                  <div key={idx} className="border-l-4 border-blue-500 pl-6">
                    <h3 className="text-xl font-bold text-white">{exp.title}</h3>
                    <p className="text-gray-300 mb-2">{exp.org} · {exp.period}</p>
                    <ul className="space-y-2">
                      {exp.points.map((point, i) => (
                        <li key={i} className="text-gray-300 flex gap-3">
                          <span className="text-blue-500">•</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="flex gap-4 mb-12">
            <span className="text-blue-500 font-semibold">05</span>
            <div className="flex-1">
              <h2 className="text-4xl font-bold mb-12">Where I learned.</h2>

              <div className="space-y-8">
                {[
                  {
                    school: 'Sinhgad Academy of Engineering',
                    location: 'Pune, India',
                    degree: 'B.E. Computer Science & Engineering',
                    period: 'Nov 2022 — June 2026',
                    detail: 'CGPA 8.10',
                  },
                  {
                    school: 'Vishwakarma Junior College of Science',
                    location: 'Pune, India',
                    degree: 'XII (Maharashtra State Board)',
                    period: 'March 2022',
                    detail: '78%',
                  },
                  {
                    school: 'Vidya Niketan School',
                    location: 'Pune, India',
                    degree: 'X (Maharashtra State Board)',
                    period: 'March 2020',
                    detail: '87%',
                  },
                ].map((edu, idx) => (
                  <div key={idx} className="flex gap-6">
                    <span className="text-blue-500 font-bold flex-shrink-0">{idx + 1}.</span>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-1">{edu.school}</h3>
                      <p className="text-gray-300 mb-2">{edu.degree}</p>
                      <p className="text-sm text-gray-400">{edu.period} · {edu.location}</p>
                      <p className="text-blue-400 font-semibold mt-2">{edu.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-950">
        <div className="max-w-6xl mx-auto">
          <div className="flex gap-4 mb-12">
            <span className="text-blue-500 font-semibold">06</span>
            <div className="flex-1">
              <h2 className="text-4xl font-bold mb-8">Let's build something.</h2>
              <p className="text-xl text-gray-300 mb-12 max-w-2xl">
                I'm open to internships, full-time roles, and collaborative side projects. The quickest way to reach me is email.
              </p>

              <div className="space-y-4 mb-8">
                <a href="mailto:varadakorlahalli@gmail.com" className="flex items-center gap-3 text-lg text-white hover:text-blue-400 transition">
                  <Mail size={24} />
                  varadakorlahalli@gmail.com
                </a>
                <a href="tel:+917620816035" className="flex items-center gap-3 text-lg text-white hover:text-blue-400 transition">
                  <Phone size={24} />
                  +91 76208 16035
                </a>
                <a href="https://linkedin.com/in/varada-korlahalli-17b427259" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-lg text-white hover:text-blue-400 transition">
                  <Linkedin size={24} />
                  LinkedIn Profile
                </a>
              </div>

              <div className="flex gap-6 pt-8 border-t border-gray-700">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-400 transition">
                  <Github size={28} />
                </a>
                <a href="https://linkedin.com/in/varada-korlahalli-17b427259" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-400 transition">
                  <Linkedin size={28} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-700 py-8 px-4 sm:px-6 lg:px-8 bg-gray-950">
        <div className="max-w-6xl mx-auto text-center text-gray-400 text-sm">
          <p>© 2026 Varada Korlahalli. Crafted with care.</p>
          <p className="mt-2">Built with React · Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}