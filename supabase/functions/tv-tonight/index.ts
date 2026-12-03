// Tonight for TV Home: films and series streaming in India on the TV's apps, from TMDB, plus
// "For You" picks chosen by Claude from what the family liked before.
// Needs the TMDB_TOKEN secret (TMDB "API Read Access Token"); For You also uses ANTHROPIC_API_KEY.
import Anthropic from "npm:@anthropic-ai/sdk";

const TV_TOKEN = Deno.env.get("TV_TOKEN"); // same secret as tv-assistant; only the TV app knows it. Set it with: supabase secrets set TV_TOKEN=...
const REGION = "IN";
const IMG = "https://image.tmdb.org/t/p/";
// TMDB provider names -> the app labels the TV knows how to open
const APPS: [string, RegExp][] = [
  ["Netflix", /^netflix/i], ["Prime Video", /prime video/i], ["Hotstar", /hotstar/i],
  ["Apple TV", /^apple tv/i], ["SonyLIV", /sony ?liv/i], ["ZEE5", /zee5/i],
];
// Wheel genre -> [movie genre id, tv genre id]; null means that kind has no such genre
const GENRES: Record<string, [number | null, number | null]> = {
  Action: [28, 10759], Comedy: [35, 35], Drama: [18, 18], Thriller: [53, 9648], Romance: [10749, null],
  "Sci-Fi": [878, 10765], Horror: [27, null], Animation: [16, 16], Family: [10751, 10751], Crime: [80, 80],
  Documentary: [99, 99], War: [10752, 10768], Western: [37, 37],
};

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "content-type, x-tv-token, apikey, authorization",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { ...CORS, "Content-Type": "application/json" } });

type Kind = "movie" | "tv";
type Card = { id: number; tv: boolean; title: string; year: string; overview: string; poster: string | null;
  backdrop: string | null; genres: string[]; app: string | null; why?: string };

async function tmdb(path: string, params: Record<string, string> = {}) {
  const r = await fetch(`https://api.themoviedb.org/3${path}?${new URLSearchParams(params)}`, {
    headers: { Authorization: `Bearer ${Deno.env.get("TMDB_TOKEN")}`, accept: "application/json" },
  });
  if (r.status === 401) throw new Error("TMDB rejected the token.");
  if (!r.ok) throw new Error(`TMDB error ${r.status}`);
  return r.json();
}

// Cached for the life of the function instance.
const cache = new Map<string, Promise<any>>();
function once<T>(key: string, make: () => Promise<T>): Promise<T> {
  if (!cache.has(key)) cache.set(key, make().catch((e) => { cache.delete(key); throw e; }));
  return cache.get(key)!;
}
const genreNames = (kind: Kind) => once(`g-${kind}`, async () => {
  const d = await tmdb(`/genre/${kind}/list`);
  return new Map<number, string>(d.genres.map((g: any) => [g.id, g.name.replace(" & ", " / ")]));
});
// provider id -> app label, for the providers that stream in India and that the TV has an app for
const providerApps = (kind: Kind) => once(`p-${kind}`, async () => {
  const d = await tmdb(`/watch/providers/${kind}`, { watch_region: REGION });
  const map = new Map<number, string>();
  for (const p of d.results) {
    const app = APPS.find(([, re]) => re.test(p.provider_name));
    if (app) map.set(p.provider_id, app[0]);
  }
  return map;
});

function appFrom(providers: any, apps: Map<number, string>): string | null {
  for (const p of providers?.results?.[REGION]?.flatrate ?? []) if (apps.has(p.provider_id)) return apps.get(p.provider_id)!;
  return null;
}

async function card(r: any, kind: Kind, providers?: any): Promise<Card> {
  const [names, apps] = await Promise.all([genreNames(kind), providerApps(kind)]);
  if (!providers) providers = await tmdb(`/${kind}/${r.id}/watch/providers`);
  const ids: number[] = r.genre_ids ?? (r.genres ?? []).map((g: any) => g.id);
  return {
    id: r.id, tv: kind === "tv", title: r.title ?? r.name ?? "", year: (r.release_date ?? r.first_air_date ?? "").slice(0, 4),
    overview: r.overview ?? "", poster: r.poster_path ? IMG + "w342" + r.poster_path : null,
    backdrop: r.backdrop_path ? IMG + "w1280" + r.backdrop_path : null,
    genres: ids.map((id) => names.get(id)).filter(Boolean).slice(0, 3) as string[], app: appFrom(providers, apps),
  };
}

// Popular titles of one kind that stream on the TV's apps in India.
async function discover(kind: Kind, genre: number | null, page = 1) {
  const apps = await providerApps(kind);
  const params: Record<string, string> = {
    watch_region: REGION, with_watch_monetization_types: "flatrate", sort_by: "popularity.desc",
    with_watch_providers: [...apps.keys()].join("|"), page: String(page), "vote_count.gte": "50",
  };
  if (genre) params.with_genres = String(genre);
  return (await tmdb(`/discover/${kind}`, params)).results as any[];
}

async function list(genre: string | null) {
  const g = genre ? GENRES[genre] : undefined;
  const [series, films] = await Promise.all((["tv", "movie"] as Kind[]).map(async (kind) => {
    const id = g ? g[kind === "movie" ? 0 : 1] : null;
    if (g && id === null) return [];
    return Promise.all((await discover(kind, id)).slice(0, 9).map((r) => card(r, kind)));
  }));
  return { series, films };
}

// Full cards for titles named by id (the Hall of Heroes lists).
async function titles(items: { id: number; tv: boolean }[]) {
  const cards = await Promise.all(items.slice(0, 12).map(async ({ id, tv }) => {
    const kind: Kind = tv ? "tv" : "movie";
    try {
      const d = await tmdb(`/${kind}/${Number(id)}`, { append_to_response: "watch/providers" });
      return card(d, kind, d["watch/providers"]);
    } catch { return null; }
  }));
  return cards.filter(Boolean);
}

const PICK_TOOL = {
  name: "pick_titles", strict: true,
  description: "Return the titles picked for tonight, best first.",
  input_schema: {
    type: "object", additionalProperties: false, required: ["picks"],
    properties: { picks: { type: "array", items: {
      type: "object", additionalProperties: false, required: ["key", "why"],
      properties: {
        key: { type: "string", description: "The candidate's key, exactly as given, such as tv:1399." },
        why: { type: "string", description: "Under 60 characters, starting 'Because you loved' when it follows a liked title." },
      },
    } } },
  },
};

async function forYou(taste: string[], recent: string[]) {
  const pools = await Promise.all((["tv", "movie"] as Kind[]).flatMap((kind) =>
    [1, 2].map(async (page) => (await discover(kind, null, page)).map((r) => ({ r, kind })))));
  const candidates = pools.flat();
  const byKey = new Map(candidates.map((c) => [`${c.kind}:${c.r.id}`, c]));
  let picks: { key: string; why: string }[] = [];
  if (Deno.env.get("ANTHROPIC_API_KEY")) {
    const lines = candidates.map((c) => `${c.kind}:${c.r.id} | ${c.r.title ?? c.r.name} (${(c.r.release_date ?? c.r.first_air_date ?? "").slice(0, 4)}) | ${String(c.r.overview).slice(0, 140)}`);
    try {
      const res = await new Anthropic().messages.create({
        model: "claude-opus-5-5", max_tokens: 2000,
        output_config: { effort: "low" },
        tool_choice: { type: "tool", name: "pick_titles" },
        tools: [PICK_TOOL],
        messages: [{ role: "user", content:
          `Pick 8 titles for a family in India to watch tonight, mixing series and films, from these candidates (all stream on their apps).\n` +
          `They liked: ${taste.length ? taste.join("; ") : "nothing recorded yet, so choose broadly loved titles"}.\n` +
          `Apps they opened lately: ${recent.join(", ") || "unknown"}.\n\nCandidates:\n${lines.join("\n")}` }],
      } as any);
      const use = res.content.find((b: any) => b.type === "tool_use") as any;
      picks = (use?.input?.picks ?? []).filter((p: any) => byKey.has(p.key)).slice(0, 10);
    } catch (e) { console.error("For You picks failed", e instanceof Error ? e.message : e); } // e.g. out of credit: popular titles below
  }
  // Without the assistant (or if it picked nothing usable), the most popular titles.
  if (!picks.length) picks = pools[0].slice(0, 6).concat(pools[2].slice(0, 6)).map((c) => ({ key: `${c.kind}:${c.r.id}`, why: "" }));
  const cards = await Promise.all(picks.map(async (p) => {
    const c = byKey.get(p.key)!;
    return { ...(await card(c.r, c.kind)), why: p.why };
  }));
  return { series: cards.filter((c) => c.tv), films: cards.filter((c) => !c.tv) };
}

// Top headlines for India from Google News' public RSS feed (no key): { title, source }.
async function news() {
  return once("news-" + Math.floor(Date.now() / 900000), async () => { // fresh every 15 minutes
    const r = await fetch("https://news.google.com/rss?hl=en-IN&gl=IN&ceid=IN:en", { headers: { "User-Agent": "Mozilla/5.0" } });
    if (!r.ok) throw new Error("News could not load.");
    const xml = await r.text();
    const text = (s = "") => s.replace(/<!\[CDATA\[|\]\]>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'")
      .replace(/&lt;/g, "<").replace(/&gt;/g, ">").trim();
    return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, 10).map((m) => {
      const source = text(m[1].match(/<source[^>]*>([\s\S]*?)<\/source>/)?.[1]);
      let title = text(m[1].match(/<title>([\s\S]*?)<\/title>/)?.[1]);
      if (source && title.endsWith(" - " + source)) title = title.slice(0, -source.length - 3); // Google appends " - Source"
      return { title, source };
    });
  });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
  if (req.method !== "POST") return json({ error: "Use POST." }, 405);
  if (!TV_TOKEN || req.headers.get("x-tv-token") !== TV_TOKEN) return json({ error: "Not allowed." }, 401); // no secret set: refuse everyone
  let body;
  try { body = await req.json(); } catch { return json({ error: "Bad request." }, 400); }
  if (body.action === "news") {
    try { return json({ headlines: await news() }); } catch { return json({ error: "News could not load." }, 502); }
  }
  if (!Deno.env.get("TMDB_TOKEN")) return json({ error: "Tonight needs a TMDB token. Add TMDB_TOKEN in Supabase, under Edge Functions, Secrets." }, 503);
  try {
    if (body.action === "list") return json(await list(typeof body.genre === "string" && GENRES[body.genre] ? body.genre : null));
    if (body.action === "titles" && Array.isArray(body.items)) return json({ titles: await titles(body.items) });
    if (body.action === "foryou") {
      const strings = (v: unknown) => (Array.isArray(v) ? v : []).filter((s) => typeof s === "string").map((s) => s.slice(0, 80)).slice(0, 20);
      return json(await forYou(strings(body.taste), strings(body.recent)));
    }
    return json({ error: "Unknown action." }, 400);
  } catch (e) {
    if (e instanceof Anthropic.APIError) return json({ error: "The picks could not be made (" + e.status + ")." }, 502);
    return json({ error: e instanceof Error ? e.message : "Tonight could not load." }, 502);
  }
});
