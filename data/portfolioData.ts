import { Project } from "./types";

export const GITHUB_USERNAME = "Mainao";

export const CURRENTLY_LEARNING = [
    "Python",
    "Prompt Engineering",
    "LLM Applications",
    "RAG (Retrieval-Augmented Generation)",
    "Anything thats interests me",
];

export const QUOTE = {
    lines: [
        "Cultivate your hunger before you idealize",
        "Motivate your anger to make them realize",
    ],
    attribution: "Wind · Akeboshi",
};

export const MAINAO_BIO = {
    name: "Mainao Baro",
    title: "Senior Software Engineer (Frontend)",
    tagline: "Welcome to my cozy corner on the internet :)",
    githubHandle: "@Mainao",
    email: "mainao1230@gmail.com",
    location: "Bangalore, India",
    introText:
        "Hey there! I’m Mainao — a Senior Software Engineer focused on frontend development with 8 years of experience building scalable React & TypeScript applications focused on performance, architecture, accessibility, and developer experience.",
    education: [
        {
            school: "Tezpur University",
            degree: "Master of Computer Applications (MCA)",
            year: "2014 - 2017",
            location: "Tezpur, Assam, India",
        },
    ],
    experience: [
        {
            role: "Senior Software Engineer",
            company: "CGI",
            year: "Apr 2023 - Present",
            desc: "Leading React & TypeScript modules for Ratabase insurance engine. Reduced page load times by 40% & cut duplicate code by 30%. CGI Bronze Award Winner (2025)!",
        },
        {
            role: "Software Engineer A2",
            company: "EPAM Systems",
            year: "Nov 2021 - Apr 2023",
            desc: "Built micro-frontend web applications for CoreLogic platforms with React, TypeScript & WCAG AA accessibility.",
        },
        {
            role: "Software Engineer (Frontend)",
            company: "Byond Travel",
            year: "Jul 2019 - Mar 2021",
            desc: "Crafted Next.js travel portals and PWAs. Boosted Lighthouse performance scores from 68% to 92%.",
        },
        {
            role: "Associate UI Developer",
            company: "Toolyt (Vahmine Tech)",
            year: "Jul 2017 - Jul 2019",
            desc: "Created responsive SaaS admin interfaces and introduced React components into legacy applications.",
        },
    ],
    skills: [
        "React.js",
        "Next.js",
        "TypeScript",
        "JavaScript (ES6+)",
        "Redux & Redux Saga",
        "Tailwind CSS",
        "Micro-Frontends",
        "Webpack & Vite",
        "Core Web Vitals & Perf",
        "Jest & RTL",
        "WCAG AA ARIA",
    ],
    socialLinks: [
        { name: "#github", url: "https://github.com/Mainao" },
        { name: "#linkedin", url: "https://linkedin.com/in/mainao-baro" },
        { name: "#email", url: "mailto:mainao1230@gmail.com" },
    ],
};

export const PROJECTS_DATA: Project[] = [
    {
        id: "project-1",
        title: "What's Bothering You?",
        coverImage: "/images/project1.webp",
        link: "https://whatsbotheringyou.space/",
    },
    {
        id: "project-2",
        title: "Crabby Bot",
        coverImage: "/images/crabby-bot.webp",
        link: "https://crabby-bot.pages.dev/",
    },
    {
        id: "project-3",
        title: "Github README widget",
        coverImage: "/images/github-readme-receipt.webp",
        link: "https://github.com/Mainao/browser-wrapped",
    },
    {
        id: "project-4",
        title: "Jumble Race",
        coverImage: "/images/jumble-race.webp",
        link: "https://github.com/Mainao/jumble-race",
    },
];
