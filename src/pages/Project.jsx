import { useParams } from 'react-router-dom';
import projects from '../data/projects';

function Project() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) return <p>Project not found.</p>;

  return (
    <section>
      <h2>{project.title}</h2>
      <p>{project.description}</p>
      <p><strong>Tech:</strong> {project.tech}</p>
    </section>
  );
}

export default Project;
