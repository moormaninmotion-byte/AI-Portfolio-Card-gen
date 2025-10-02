
import { GoogleGenAI, Type } from "@google/genai";
import type { Project, GithubRepo } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const cardSchema = {
    type: Type.OBJECT,
    properties: {
        id: { type: Type.NUMBER },
        title: { type: Type.STRING, description: "A catchy, descriptive title for the project." },
        thumbnailUrl: { type: Type.STRING, description: "A placeholder image URL from picsum.photos with a unique seed based on the project ID. e.g., https://picsum.photos/seed/{id}/600/400" },
        description: { type: Type.STRING, description: "A concise, one-sentence summary of the project." },
        technologies: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "A list of 3-5 key technologies, languages, and frameworks used, in lowercase."
        },
        htmlUrl: { type: Type.STRING, description: "The direct URL to the GitHub repository." },
        longDescription: { type: Type.STRING, description: "A more detailed paragraph describing the project's purpose and functionality." },
        problemSolved: { type: Type.STRING, description: "A sentence explaining the problem this project aims to solve." },
        learnings: { type: Type.STRING, description: "A sentence describing what a developer likely learned from building this project." }
    },
    required: ["id", "title", "thumbnailUrl", "description", "technologies", "htmlUrl", "longDescription", "problemSolved", "learnings"]
};

const fullResponseSchema = {
    type: Type.ARRAY,
    items: cardSchema
};


export const generateAllProjectCards = async (repos: GithubRepo[]): Promise<Project[]> => {
    const simplifiedRepos = repos.map(repo => ({
        id: repo.id,
        name: repo.name,
        description: repo.description,
        language: repo.language,
        topics: repo.topics,
        html_url: repo.html_url
    }));

    const prompt = `
        You are an expert software engineer and technical writer creating a portfolio.
        Analyze the following list of GitHub repository data. For each repository, generate a unique portfolio card object.
        - The title should be engaging and descriptive.
        - The description should be a concise summary.
        - The technologies list should be relevant and lowercase.
        - Infer the 'problemSolved' and 'learnings' from the project's details.
        - For 'thumbnailUrl', use 'https://picsum.photos/seed/{id}/600/400', replacing {id} with the repo's actual id.
        Return a single JSON array containing an object for each repository provided.
        Do not include any other text, markdown, or explanations in your response. Your entire response must be only the raw JSON array.

        Repository Data:
        ${JSON.stringify(simplifiedRepos, null, 2)}
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: fullResponseSchema,
                temperature: 0.5,
            },
        });

        const jsonText = response.text.trim();
        const generatedProjects: Project[] = JSON.parse(jsonText);
        
        if (!Array.isArray(generatedProjects) || generatedProjects.length !== repos.length) {
            throw new Error('Gemini API returned an invalid data structure or incorrect number of projects.');
        }

        return generatedProjects;

    } catch (error: any) {
        console.error("Error calling Gemini API:", error);
        throw new Error(`Failed to generate project cards from Gemini API: ${error.message}`);
    }
};
