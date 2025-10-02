
import { useState, useEffect, useCallback } from 'react';
import type { Project, GithubRepo } from '../types';
import { fetchGithubRepos } from '../services/githubService';
import { generateAllProjectCards } from '../services/geminiService';

export const usePortfolioData = (username: string) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const repos = await fetchGithubRepos(username);
      if (repos.length === 0) {
        throw new Error(`No public repositories found for user ${username}.`);
      }
      const generatedProjects = await generateAllProjectCards(repos);
      setProjects(generatedProjects);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An unknown error occurred.');
    } finally {
      setLoading(false);
    }
  }, [username]);

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetchData]);

  return { projects, loading, error };
};
