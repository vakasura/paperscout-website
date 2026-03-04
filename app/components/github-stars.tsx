import { GitHub, Star } from "./icons";

async function getStarCount(): Promise<number | null> {
  try {
    const res = await fetch("https://api.github.com/repos/vakasura/paperscout", {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data.stargazers_count;
  } catch {
    return null;
  }
}

export default async function GitHubStars() {
  const stars = await getStarCount();

  return (
    <a
      href="https://github.com/vakasura/paperscout"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 text-sm text-fg border border-edge px-4 py-2 rounded-full no-underline transition-all hover:-translate-y-0.5 hover:border-muted"
    >
      <GitHub className="w-4 h-4" />
      <Star className="w-3.5 h-3.5" />
      {stars ? stars : "Star on GitHub"}
    </a>
  );
}
