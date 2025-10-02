
import React, { useState, useEffect } from 'react';
import { usePortfolioData } from './hooks/usePortfolioData';
import type { Project } from './types';
import Header from './components/Header';
import ProjectCard from './components/ProjectCard';
import LoadingSpinner from './components/LoadingSpinner';
import ProjectModal from './components/ProjectModal';
import ErrorDisplay from './components/ErrorDisplay';

const App: React.FC = () => {
  const [username, setUsername] = useState('moormaninmotion-byte');
  const [inputValue, setInputValue] = useState('moormaninmotion-byte');
  const { projects, loading, error } = usePortfolioData(username);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleCardClick = (project: Project) => {
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };
  
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      setUsername(inputValue.trim());
    }
  };

  // Add a keydown listener to close the modal with the Escape key
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleCloseModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div className="bg-gray-900 text-white min-h-screen font-sans">
      <Header username={username} />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <form onSubmit={handleFormSubmit} className="mb-12 max-w-lg mx-auto" aria-label="Portfolio Generator Form">
          <label htmlFor="github-username" className="block text-sm font-medium text-gray-300 mb-2 text-center">
            Enter a GitHub Username to Generate a Portfolio
          </label>
          <div className="flex gap-2 p-1 bg-gray-800/50 rounded-lg border border-gray-700 focus-within:ring-2 focus-within:ring-purple-500 transition-shadow">
            <input
              id="github-username"
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="flex-grow bg-transparent text-white rounded-md px-4 py-2 focus:outline-none placeholder-gray-500"
              placeholder="e.g., torvalds"
              aria-label="GitHub Username"
              disabled={loading}
            />
            <button
              type="submit"
              className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-6 rounded-md transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
              disabled={loading || !inputValue.trim()}
            >
              {loading ? 'Generating...' : 'Generate'}
            </button>
          </div>
        </form>

        {loading && <LoadingSpinner />}
        {error && <ErrorDisplay error={error} />}
        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {projects.map((project) => (
              <ProjectCard 
                key={project.id} 
                project={project} 
                onClick={() => handleCardClick(project)} 
              />
            ))}
          </div>
        )}
      </main>
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={handleCloseModal} />
      )}
    </div>
  );
};

export default App;
