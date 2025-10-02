
import type { GithubRepo } from '../types';

const REPO_COUNT = 16;
const GITHUB_API_BASE_URL = 'https://api.github.com';

export const fetchGithubRepos = async (username: string): Promise<GithubRepo[]> => {
  const url = `${GITHUB_API_BASE_URL}/users/${username}/repos?sort=updated&per_page=${REPO_COUNT}&direction=desc`;
  const response = await fetch(url, {
      headers: {
        'Accept': 'application/vnd.github.v3+json',
      }
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(`GitHub API error: ${errorData.message || response.statusText}`);
  }

  const data: GithubRepo[] = await response.json();
  return data;
};
