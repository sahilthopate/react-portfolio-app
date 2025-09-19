import "bootstrap/dist/css/bootstrap.min.css";
import './Home.css';
import profile from '../assets/profile.jpg';
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope, FaPhone } from 'react-icons/fa';
import { useState } from "react";
import { Modal, Button } from "react-bootstrap";

const Home = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      title: "WanderLust Website",
      desc: "Wanderlust is a beautifully designed travel website that inspires users to explore the world. It allows visitors to discover popular destinations, read detailed travel guides, view stunning images, and plan their trips with ease.",
      tech: ["HTML","CSS","JavaScript", "Bootstrap","Node.js","Express.js","MongoDB","React.JS"],
      link: "https://your-portfolio-link.com",
      github: "https://github.com/sahilthopate/portfolio"
    },
    {
      title: "Movie App",
      desc: "A movie search app with React hooks and API integration for real-time results.",
      tech: ["HTML","CSS","JavaScript", "Bootstrap","Node.js","Express.js","MongoDB","React.JS"],
      link: "https://your-movie-app-link.com",
      github: "https://github.com/sahilthopate/movie-app"
    },
    {
      title: "Job Portal",
      desc: "Job portal with Firebase backend for authentication, job posting, and search.",
      tech: ["HTML","CSS","JavaScript","SQL"],
      link: "https://your-job-portal-link.com",
      github: "https://github.com/sahilthopate/job-portal"
    }
  ];

  return (
    <div className="container mt-5">

      {/* Hero / Profile Section */}
      <div className="text-center py-5 mb-5 hero-section" id="home">
        <img
          src={profile}
          width={200}
          height={200}
          alt="Profile"
          className="rounded-circle img-fluid mb-3 border border-white shadow"
        />
        <h1 className="fw-bold">Sahil Sanjay Thopate</h1>
        <p className="lead mb-3">
          Passionate Full-Stack Web Developer building responsive & user-friendly web apps.
        </p>

        {/* Contact Info under Profile */}
        <div className="mb-3">
          <p className="mb-1">
            <FaPhone className="me-2" /> <strong>+91 9876543210</strong>
          </p>
          <p className="mb-1">
            <FaEnvelope className="me-2" /> 
            <a href="mailto:sahilthopate03@gmail.com" className="text-white text-decoration-none">
              sahilthopate03@gmail.com
            </a>
          </p>
          <p className="mb-1">
            <FaGithub className="me-2" />
            <a href="https://github.com/sahilthopate" target="_blank" rel="noopener noreferrer" className="text-white text-decoration-none">
              github.com/sahilthopate
            </a>
          </p>
          <p className="mb-3">
            <FaLinkedin className="me-2" />
            <a href="https://linkedin.com/in/sahil-thopate03" target="_blank" rel="noopener noreferrer" className="text-white text-decoration-none">
              linkedin.com/in/sahil-thopate03
            </a>
          </p>
        </div>

        {/* Buttons */}
        <div className="mb-3">
          <a href="#project" className="btn btn-outline-light me-2">View Projects</a>
          <a href="#contact" className="btn btn-outline-light">Contact Me</a>
        </div>

        {/* Social Icons */}
        <div className="social-icons">
          <a href="https://github.com/sahilthopate" target="_blank" className="me-3 text-white">
            <FaGithub size={25} />
          </a>
          <a href="https://linkedin.com/in/sahil-thopate03" target="_blank" className="me-3 text-white">
            <FaLinkedin size={25} />
          </a>
          <a href="https://instagram.com/" target="_blank" className="text-white">
            <FaInstagram size={25} />
          </a>
        </div>
      </div>

      {/* Skills Section */}
      <section className="mt-5" id="skill">
        <h2 className="text-center mb-4">Skills</h2>
        <div className="row justify-content-center">
          {[
            { name: "HTML", percent: "95%", color: "bg-primary" },
            { name: "CSS", percent: "90%", color: "bg-success" },
            { name: "JavaScript", percent: "85%", color: "bg-warning text-dark" },
            { name: "Bootstrap", percent: "82%", color: "bg-danger" },
            { name: "React", percent: "80%", color: "bg-info text-dark" },
          ].map((skill, idx) => (
            <div key={idx} className="col-md-5 mb-4">
              <div className="skill-card p-3 shadow-sm rounded-3">
                <h5 className="fw-bold">{skill.name}</h5>
                <div className="progress" style={{ height: "20px" }}>
                  <div
                    className={`progress-bar ${skill.color}`}
                    style={{ width: skill.percent }}
                  >
                    {skill.percent}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section className="mt-5" id="project">
        <h2 className="text-center mb-4">Projects</h2>
        <div className="row">
          {projects.map((project, idx) => (
            <div className="col-md-4" key={idx}>
              <div
                className="card shadow-sm mb-4 project-card"
                onClick={() => setSelectedProject(project)}
              >
                <div className="card-body">
                  <h5 className="card-title">{project.title}</h5>
                  <p className="card-text">{project.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject && (
        <Modal
          show={true}
          onHide={() => setSelectedProject(null)}
          centered
        >
          <Modal.Header closeButton>
            <Modal.Title>{selectedProject.title}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <p>{selectedProject.desc}</p>
            <p><strong>Tech Stack:</strong> {selectedProject.tech.join(", ")}</p>
          </Modal.Body>
          <Modal.Footer>
            {selectedProject.link && (
              <Button
                variant="primary"
                onClick={() => window.open(selectedProject.link, "_blank")}
              >
                View Live
              </Button>
            )}
            {selectedProject.github && (
              <Button
                variant="dark"
                onClick={() => window.open(selectedProject.github, "_blank")}
              >
                GitHub
              </Button>
            )}
          </Modal.Footer>
        </Modal>
      )}

      {/* Contact Section */}
      <section className="mt-5" id="contact">
        <h2 className="text-center mb-4">Contact Me</h2>
        <div className="row justify-content-center">
          <div className="col-md-6">
            <form className="p-4 shadow rounded bg-light">
              <div className="form-floating mb-3">
                <input type="text" className="form-control" id="name" placeholder="Your Name" />
                <label htmlFor="name">Your Name</label>
              </div>
              <div className="form-floating mb-3">
                <input type="email" className="form-control" id="email" placeholder="Your Email" />
                <label htmlFor="email">Email address</label>
              </div>
              <div className="form-floating mb-3">
                <textarea className="form-control" placeholder="Leave a message" id="message" style={{ height: '100px' }}></textarea>
                <label htmlFor="message">Message</label>
              </div>
              <button type="submit" className="btn btn-primary w-100">Send Message</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
