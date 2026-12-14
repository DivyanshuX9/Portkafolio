import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

function parseEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return {};
  const content = fs.readFileSync(filePath, "utf-8");
  const env = {};
  for (const rawLine of content.split(/\r?\n/)) {
    let line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    if (line.startsWith("export ")) line = line.slice(7).trim();
    const eqIdx = line.indexOf("=");
    if (eqIdx !== -1) {
      const key = line.slice(0, eqIdx).trim();
      let val = line.slice(eqIdx + 1).trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      env[key] = val;
    }
  }
  return env;
}

const backendEnv = parseEnvFile(path.join(rootDir, "backend", ".env"));
const rootEnv = parseEnvFile(path.join(rootDir, ".env"));

// Load GITHUB_TOKEN and GITHUB_USERNAME from process.env, backend/.env, or root .env
let githubToken = (
  process.env.GITHUB_TOKEN ||
  process.env.GH_TOKEN ||
  backendEnv.GITHUB_TOKEN ||
  backendEnv.GH_TOKEN ||
  rootEnv.GITHUB_TOKEN ||
  rootEnv.VITE_GITHUB_TOKEN ||
  ""
).trim();

let githubUsername = (
  process.env.GITHUB_USERNAME ||
  process.env.VITE_GITHUB_USERNAME ||
  backendEnv.GITHUB_USERNAME ||
  rootEnv.VITE_GITHUB_USERNAME ||
  rootEnv.GITHUB_USERNAME ||
  "DivyanshuX9"
).trim();

const defaultBadges = [
  {
    id: "pull-shark",
    name: "Pull Shark",
    count: 2,
    description: "Merged pull requests",
    icon: "/assests/badges/pull-shark.png",
  },
  {
    id: "quickdraw",
    name: "Quickdraw",
    count: 1,
    description: "Closed an issue or pull request within 5 minutes of opening",
    icon: "/assests/badges/quickdraw--light-medium-.png",
  },
  {
    id: "yolo",
    name: "YOLO",
    count: 1,
    description: "Merged a pull request without code review",
    icon: "/assests/badges/yolo.png",
  },
];

async function fetchGitHubData() {
  console.log(`[GitHub Cache] Fetching data for user "${githubUsername}"...`);
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "Divyanshu-Portfolio-Cache/1.0",
  };
  if (githubToken) {
    headers.Authorization = `Bearer ${githubToken}`;
    console.log("[GitHub Cache] Using authenticated GitHub token.");
  } else {
    console.warn("[GitHub Cache] No token found, using unauthenticated requests.");
  }

  // Load existing cache snapshot if available
  const existingCachePath = path.join(rootDir, "src", "content", "github-cache.json");
  let existingCache = null;
  if (fs.existsSync(existingCachePath)) {
    try {
      existingCache = JSON.parse(fs.readFileSync(existingCachePath, "utf-8"));
    } catch {
      // ignore
    }
  }

  // 1. Profile
  let profile = existingCache?.profile || null;
  try {
    const profileRes = await fetch(`https://api.github.com/users/${githubUsername}`, { headers });
    if (profileRes.ok) {
      profile = await profileRes.json();
      console.log(`[GitHub Cache] Profile successfully fetched.`);
    } else {
      console.warn(`[GitHub Cache] Profile fetch status: ${profileRes.status}`);
    }
  } catch (err) {
    console.warn(`[GitHub Cache] Profile network fetch error: ${err.message}`);
  }

  // 2. Repositories
  let repos = null;
  try {
    const reposRes = await fetch(
      `https://api.github.com/users/${githubUsername}/repos?per_page=100&type=owner&sort=updated`,
      { headers },
    );
    if (reposRes.ok) {
      repos = await reposRes.json();
      console.log(`[GitHub Cache] Repositories successfully fetched (${repos.length} repos).`);
    } else {
      console.warn(`[GitHub Cache] Repos fetch status: ${reposRes.status}`);
    }
  } catch (err) {
    console.warn(`[GitHub Cache] Repositories network fetch error: ${err.message}`);
  }

  // 3. Contributions graph (prefer GitHub GraphQL when token available for accurate public+private counts)
  let contributions = existingCache?.contributions || null;
  let contribFetched = false;

  if (githubToken) {
    try {
      const levelMap = {
        NONE: 0,
        FIRST_QUARTILE: 1,
        SECOND_QUARTILE: 2,
        THIRD_QUARTILE: 3,
        FOURTH_QUARTILE: 4,
      };
      const now = new Date();
      const currentYear = now.getUTCFullYear();
      const createdYear = profile?.created_at
        ? new Date(profile.created_at).getUTCFullYear()
        : 2024;
      const years = [];
      for (let y = createdYear; y <= currentYear; y++) years.push(y);

      const yearAliases = years
        .map(
          (y) => `
          y${y}: contributionsCollection(from: "${y}-01-01T00:00:00Z", to: "${y}-12-31T23:59:59Z") {
            contributionCalendar {
              totalContributions
              weeks {
                contributionDays {
                  date
                  contributionCount
                  contributionLevel
                }
              }
            }
          }`,
        )
        .join("\n");

      const gqlRes = await fetch("https://api.github.com/graphql", {
        method: "POST",
        headers: {
          ...headers,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query: `query { user(login: "${githubUsername}") { ${yearAliases} } }`,
        }),
      });

      if (gqlRes.ok) {
        const gqlJson = await gqlRes.json();
        const userNode = gqlJson?.data?.user;
        if (userNode) {
          const total = {};
          const dayMap = new Map();
          for (const y of years) {
            const cal = userNode[`y${y}`]?.contributionCalendar;
            if (!cal) continue;
            total[String(y)] = cal.totalContributions ?? 0;
            for (const week of cal.weeks || []) {
              for (const day of week.contributionDays || []) {
                dayMap.set(day.date, {
                  date: day.date,
                  count: day.contributionCount ?? 0,
                  level: levelMap[day.contributionLevel] ?? 0,
                });
              }
            }
          }
          const mergedDays = Array.from(dayMap.values()).sort((a, b) =>
            a.date.localeCompare(b.date),
          );
          if (mergedDays.length > 0) {
            contributions = { total, contributions: mergedDays };
            contribFetched = true;
            console.log(
              `[GitHub Cache] GraphQL contributions fetched (${JSON.stringify(total)}).`,
            );
          }
        }
      }
    } catch (err) {
      console.warn(`[GitHub Cache] GraphQL contributions error: ${err.message}`);
    }
  }

  if (!contribFetched) {
    try {
      const contribRes = await fetch(
        `https://github-contributions-api.jogruber.de/v4/${githubUsername}`,
      );
      if (contribRes.ok) {
        contributions = await contribRes.json();
        contribFetched = true;
        console.log(`[GitHub Cache] Contributions successfully fetched via fallback API.`);
      } else {
        console.warn(`[GitHub Cache] Contributions fetch status: ${contribRes.status}`);
      }
    } catch (err) {
      console.warn(`[GitHub Cache] Contributions network fetch error: ${err.message}`);
    }
  }

  // 4. Badges / Achievements data
  let badges =
    Array.isArray(existingCache?.badges) && existingCache.badges.length > 0
      ? [...existingCache.badges]
      : [...defaultBadges];

  try {
    let pullSharkMultiplier = 2; // Default for DivyanshuX9
    if (githubToken) {
      try {
        const prSearchRes = await fetch(
          `https://api.github.com/search/issues?q=type:pr+is:merged+author:${githubUsername}`,
          { headers },
        );
        if (prSearchRes.ok) {
          const prData = await prSearchRes.json();
          const totalMerged = prData.total_count ?? 0;
          if (totalMerged >= 128) pullSharkMultiplier = 4;
          else if (totalMerged >= 64) pullSharkMultiplier = 3;
          else if (totalMerged >= 16) pullSharkMultiplier = 2;
          else if (totalMerged >= 2) pullSharkMultiplier = 1;
        }
      } catch {
        // ignore
      }
    }

    const pullSharkBadge = badges.find(
      (b) => b.id === "pull-shark" || b.name?.toLowerCase() === "pull shark",
    );
    if (pullSharkBadge) {
      pullSharkBadge.count = pullSharkMultiplier;
    } else {
      badges.unshift({
        id: "pull-shark",
        name: "Pull Shark",
        count: pullSharkMultiplier,
        description: "Merged pull requests",
        icon: "/assests/badges/pull-shark.png",
      });
    }

    // Try scraping public achievements page for any additional badges
    try {
      const achievementsRes = await fetch(`https://github.com/${githubUsername}?tab=achievements`, {
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
          ...(githubToken ? { Authorization: `Bearer ${githubToken}` } : {}),
        },
      });
      if (achievementsRes.ok) {
        const html = await achievementsRes.text();
        const badgeRegex = /alt="Achievement:\s*([^"]+)"/gi;
        let match;
        while ((match = badgeRegex.exec(html)) !== null) {
          const rawName = match[1].trim();
          const multMatch = rawName.match(/^(.*?)\s+x(\d+)$/i);
          const name = multMatch ? multMatch[1].trim() : rawName;
          const count = multMatch ? parseInt(multMatch[2], 10) : 1;
          const existing = badges.find((b) => b.name?.toLowerCase() === name.toLowerCase());
          if (existing) {
            existing.count = Math.max(existing.count || 1, count);
          } else {
            badges.push({
              id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
              name,
              count,
              description: `GitHub ${name} achievement`,
            });
          }
        }
      }
    } catch {
      // ignore
    }
  } catch (err) {
    console.warn(`[GitHub Cache] Badges fetch error: ${err.message}`);
  }

  const stars = Array.isArray(repos)
    ? repos.reduce((acc, r) => acc + (r.stargazers_count || 0), 0)
    : (existingCache?.stars ?? 15);

  const reposCount = Array.isArray(repos) ? repos.length : (existingCache?.reposCount ?? 33);

  const anyFetched = Boolean(contribFetched || Array.isArray(repos));
  const payload = {
    updatedAt: anyFetched
      ? new Date().toISOString()
      : (existingCache?.updatedAt ?? new Date().toISOString()),
    timestamp: anyFetched ? Date.now() : (existingCache?.timestamp ?? Date.now()),
    username: githubUsername,
    profile: profile ||
      existingCache?.profile || {
        login: githubUsername,
        name: "Divyanshu Sharma",
        avatar_url: "https://avatars.githubusercontent.com/u/155464075?v=4",
        html_url: `https://github.com/${githubUsername}`,
        bio: "AI & Full-Stack Systems Engineer",
        location: "Chennai",
        public_repos: reposCount,
        followers: 23,
        following: 29,
        created_at: "2024-01-02T15:25:16Z",
      },
    stars,
    reposCount,
    contributions: contributions ||
      existingCache?.contributions || {
        total: { 2024: 5, 2025: 137, 2026: 656 },
        contributions: [],
      },
    badges,
  };

  const targetDirs = [path.join(rootDir, "src", "content"), path.join(rootDir, "public")];

  for (const dir of targetDirs) {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    const filePath = path.join(dir, "github-cache.json");
    fs.writeFileSync(filePath, JSON.stringify(payload, null, 2), "utf-8");
    console.log(`[GitHub Cache] Successfully written: ${filePath}`);
  }

  console.log(
    `[GitHub Cache] Snapshot saved! Stars: ${stars}, Repos: ${payload.reposCount}, Badges: ${badges.length}`,
  );
}

fetchGitHubData();
