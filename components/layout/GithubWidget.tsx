"use client";

import { GithubRepo } from "@/data/types";
import { useEffect, useState } from "react";

type Status = "loading" | "success" | "error";

function formatRelativeTime(iso: string): string {
    const diffMs = Date.now() - new Date(iso).getTime();
    const minutes = Math.floor(diffMs / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (minutes < 60) return `${Math.max(minutes, 1)}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 30) return `${days}d ago`;
    return new Date(iso).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
    });
}

export default function GithubWidget() {
    const [status, setStatus] = useState<Status>("loading");
    const [repos, setRepos] = useState<GithubRepo[]>([]);

    useEffect(() => {
        let cancelled = false;

        fetch("/api/github-repos")
            .then((res) => {
                if (!res.ok) throw new Error("Failed to load repos");
                return res.json() as Promise<GithubRepo[]>;
            })
            .then((data) => {
                if (!cancelled) {
                    setRepos(data);
                    setStatus("success");
                }
            })
            .catch(() => {
                if (!cancelled) setStatus("error");
            });

        return () => {
            cancelled = true;
        };
    }, []);

    return (
        <div className="border-outline shadow-retro-sm w-full overflow-hidden rounded-lg border-2 bg-stone-950">
            {/* Terminal title bar */}
            <div className="flex items-center gap-1.5 border-b border-stone-700 bg-stone-900 px-3 py-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                <span className="font-mono-custom ml-2 text-[10px] text-stone-400">
                    mainao@github:~
                </span>
            </div>

            {/* Terminal body */}
            <div className="font-mono-custom space-y-1.5 p-3 text-xs">
                <p className="text-stone-500">
                    <span className="text-emerald-400">$</span> gh repo list --sort
                    pushed --limit 3
                </p>

                {status === "loading" && (
                    <p className="text-stone-400">
                        Fetching latest repos
                        <span className="animate-pulse">...</span>
                    </p>
                )}

                {status === "error" && (
                    <p className="text-red-400">
                        bash: connection failed — couldn&apos;t reach github.com
                    </p>
                )}

                {status === "success" &&
                    repos.map((repo) => (
                        <p
                            key={repo.name}
                            className="flex items-baseline gap-1.5"
                        >
                            <span className="shrink-0 text-emerald-400">
                                ✦
                            </span>
                            <a
                                href={repo.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="min-w-0 truncate font-bold text-stone-100 transition-colors hover:text-pink-400"
                            >
                                {repo.name}
                            </a>
                            <span className="shrink-0 text-stone-500">
                                — updated {formatRelativeTime(repo.pushedAt)}
                            </span>
                        </p>
                    ))}

                {status !== "loading" && (
                    <p className="text-emerald-400">
                        $ <span className="animate-pulse">▋</span>
                    </p>
                )}
            </div>
        </div>
    );
}
