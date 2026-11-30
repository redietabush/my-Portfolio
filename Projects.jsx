import { useCallback, useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import ProjectCard, { FeaturedProjectCard } from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';
import { projects } from '../data/projects';

export default function Projects() {
  const [selected, setSelected] = useState(null);
  const close = useCallback(() => setSelected(null), []);

  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section section-alt">
      <div className="container-site">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects I've"
          highlight="designed & built."
          description="Websites and applications from my studies and independent work."
        />

        <div className="space-y-6">
          {featured.map((project, i) => (
            <FeaturedProjectCard key={project.id} project={project} index={i} onOpen={setSelected} />
          ))}
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {others.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={featured.length + i}
              delay={0.08 * (i % 2)}
              onOpen={setSelected}
            />
          ))}
        </div>
      </div>

      <ProjectModal project={selected} onClose={close} />
    </section>
  );
}
