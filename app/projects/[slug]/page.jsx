import { notFound } from 'next/navigation';
import CaseStudyDetail from '../../components/CaseStudyDetail';
import { projects } from '../../data/siteData';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return { title: 'Project Not Found | Brothers' };
  return {
    title: `${project.name} | Brothers Case Studies`,
    description: project.summary,
  };
}

export default function ProjectDetailPage({ params }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();

  const related = projects.filter((p) => p.slug !== project.slug);
  return <CaseStudyDetail project={project} related={related} />;
}
