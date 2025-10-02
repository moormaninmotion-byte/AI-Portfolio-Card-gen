
import React from 'react';
import type { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="bg-gray-800 rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 ease-in-out cursor-pointer group border border-gray-700 hover:border-purple-500"
    >
      <img className="w-full h-48 object-cover" src={project.thumbnailUrl} alt={project.title} />
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2 truncate group-hover:text-purple-400 transition-colors">
            {project.title}
        </h3>
        <p className="text-gray-400 text-sm mb-4 h-10 overflow-hidden">
            {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.technologies.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="bg-gray-700 text-purple-300 text-xs font-semibold px-2.5 py-1 rounded-full"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 3 && (
             <span className="bg-gray-700 text-purple-300 text-xs font-semibold px-2.5 py-1 rounded-full">
              +{project.technologies.length - 3} more
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
