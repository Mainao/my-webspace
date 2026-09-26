export type TabType =
    "intro" | "education" | "experience" | "skills" | "contact";

export interface Project {
    id: string;
    title: string;
    coverImage: string;
    link?: string;
}

export interface GithubRepo {
    name: string;
    url: string;
    pushedAt: string;
}
