
export interface Project {
  id: number;
  title: string;
  thumbnailUrl: string;
  description: string;
  technologies: string[];
  htmlUrl: string;
  longDescription: string;
  problemSolved: string;
  learnings: string;
}

export interface GithubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  topics: string[];
  created_at: string;
  updated_at: string;
}
