import { Link } from 'react-router-dom';
import projects from '../data/projects';

function Work() {
  return (
    <section className="work">
      <h2>Our Work</h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.slug} className="project-card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <p><strong>Tech:</strong> {project.tech}</p>
            <Link to={`/work/${project.link}`} className="view-btn">View Project</Link>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Work;
