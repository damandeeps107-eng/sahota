import { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { EstimatorSection } from './components/EstimatorSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProjectLightbox } from './components/ProjectLightbox';
import { ServicesSection } from './components/ServicesSection';
import { ArchitecturalProject, PROJECTS } from './data/studioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ArchitecturalProject | null>(null);
  const [prefilledService, setPrefilledService] = useState('');
  const [prefilledNotes, setPrefilledNotes] = useState('');

  const scrollToContact = useCallback(() => {
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleNavigateProject = useCallback(
    (direction: 'prev' | 'next') => {
      if (!selectedProject) return;
      const idx = PROJECTS.findIndex((p) => p.id === selectedProject.id);
      const nextIdx =
        direction === 'next'
          ? (idx + 1) % PROJECTS.length
          : (idx - 1 + PROJECTS.length) % PROJECTS.length;
      setSelectedProject(PROJECTS[nextIdx]);
    },
    [selectedProject],
  );

  const handleDiscussSimilar = useCallback(
    (project: ArchitecturalProject) => {
      const serviceMap: Record<ArchitecturalProject['category'], string> = {
        Elevations: '3D Exterior Elevation',
        Interiors: 'Interior Design',
        'Floor Plans': 'Map Planning',
      };
      setPrefilledService(serviceMap[project.category]);
      setPrefilledNotes(
        `Interested in a similar style to "${project.title}" (${project.style}, ${project.plotSize}).`,
      );
      setSelectedProject(null);
      setTimeout(() => {
        scrollToContact();
      }, 60);
    },
    [scrollToContact],
  );

  const handleClearPrefill = useCallback(() => {
    setPrefilledService('');
    setPrefilledNotes('');
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#141413]">
      <Header onBookClick={scrollToContact} />

      <main>
        <HeroSection onBookClick={scrollToContact} />
        <PortfolioSection onSelectProject={setSelectedProject} />
        <ServicesSection />
        <EstimatorSection />
        <AboutSection />
        <ContactSection
          prefilledService={prefilledService}
          prefilledNotes={prefilledNotes}
          onClearPrefill={handleClearPrefill}
        />
      </main>

      <Footer />

      <ProjectLightbox
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNavigate={handleNavigateProject}
        onDiscussSimilar={handleDiscussSimilar}
      />
    </div>
  );
}
