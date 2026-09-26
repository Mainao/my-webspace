import { GITHUB_USERNAME } from "@/data/portfolioData";
import { GithubRepo } from "@/data/types";
import { NextResponse } from "next/server";

interface GithubApiRepo {
    name: string;
    html_url: string;
    pushed_at: string;
}

export async function GET() {
    let response: Response;
    try {
        response = await fetch(
            `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=pushed&per_page=3`,
            {
                headers: {
                    Accept: "application/vnd.github+json",
                    "User-Agent": "my-webspace-portfolio",
                },
                next: { revalidate: 3600 },
            },
        );
    } catch {
        return NextResponse.json({ error: true }, { status: 502 });
    }

    if (!response.ok) {
        return NextResponse.json({ error: true }, { status: 502 });
    }

    const repos: GithubApiRepo[] = await response.json();
    const data: GithubRepo[] = repos.map((repo) => ({
        name: repo.name,
        url: repo.html_url,
        pushedAt: repo.pushed_at,
    }));

    return NextResponse.json(data);
}
