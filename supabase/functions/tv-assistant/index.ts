// TV Home assistant: takes a question from the TV, asks Claude, returns a short spoken-style reply
// plus any TV actions (open an app, play music...). The TV runs the actions itself.
// Needs the ANTHROPIC_API_KEY secret set on this Supabase project.
import Anthropic from "npm:@anthropic-ai/sdk";

const TV_TOKEN = Deno.env.get("TV_TOKEN"); // only the TV app knows this; stops strangers spending the API credit. Set it with: supabase secrets set TV_TOKEN=...
const APPS = ["YouTube", "Netflix", "Prime Video", "Hotstar", "Apple TV", "SonyLIV", "ZEE5", "Spotify"];
const THEMES = ["Off", "Dusk", "Mono", "Cinema", "Seasonal"];

const SYSTEM = `You are the assistant built into a living room TV home screen in India. The TV context names the city it is in.
People reach you from suggestion chips on the TV or by typing or speaking on their phone remote, and read your reply on the TV from across the room.
Reply in one to three short sentences of plain text. No markdown, no lists, no links.
When the person asks the TV to do something, call the matching tool and say briefly what you did. You may call several tools in one reply. Only call tools for what the person asked.
For timers and reminders, read the local time from the TV context.
Each message starts with TV context (local time, weather, installed apps, songs in the music folder, what is playing). Use it to answer questions about those things.
Use web search for live facts such as sports scores, news, or what is new to watch. Skip it for general knowledge.
If something cannot be done on this TV, say so plainly.`;

function tool(name: string, description: string, properties: Record<string, unknown>) {
  return {
    name, description, strict: true,
    input_schema: { type: "object", properties, required: Object.keys(properties), additionalProperties: false },
  };
}
const TOOLS = [
  tool("open_app", "Open a streaming or music app on the TV.", { app: { type: "string", enum: APPS } }),
  tool("control_music", "Control the TV's built-in music player, which plays the songs in the music folder.",
    { action: { type: "string", enum: ["play", "pause", "next", "previous"] } }),
  tool("change_wallpaper", "Show the next or previous home screen wallpaper.",
    { direction: { type: "string", enum: ["next", "previous"] } }),
  tool("set_theme", "Set the colour theme of the home screen.", { theme: { type: "string", enum: THEMES } }),
  tool("set_night_shift", "Turn the warm Night Shift screen tint on or off.", { on: { type: "boolean" } }),
  tool("set_display_mode", "Switch between the home screen, Ambient display (widgets, visuals and music), StandBy (clock screensaver) and Tonight (films and series to watch, with picks for the family).",
    { mode: { type: "string", enum: ["home", "ambient", "standby", "tonight"] } }),
  tool("set_timer", "Start a countdown timer on the TV; it chimes and speaks when done.",
    { minutes: { type: "number", description: "Length in minutes, up to 1440; 0.5 is thirty seconds." }, label: { type: "string", description: "Short name, such as Pasta." } }),
  tool("set_reminder", "Set a reminder for a clock time today, or tomorrow if that time has passed.",
    { time: { type: "string", description: "24 hour local time as HH:MM, such as 21:00." }, text: { type: "string", description: "What to remind about, short." } }),
  tool("cancel_timers", "Cancel every timer and reminder.", {}),
  tool("set_volume", "Change the TV speaker volume.",
    { action: { type: "string", enum: ["up", "down", "mute", "unmute", "set"] }, level: { type: "integer", description: "0 to 100, used only with set; send 0 otherwise." } }),
  tool("add_note", "Pin a short note (a list item, a message for the family) on the Ambient screen.", { text: { type: "string" } }),
  tool("switch_profile", "Switch to one of the four family profiles.", { profile: { type: "integer", enum: [1, 2, 3, 4] } }),
  { type: "web_search_20260209", name: "web_search", max_uses: 2 },
];

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "content-type, x-tv-token, apikey, authorization",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { ...CORS, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
  if (req.method !== "POST") return json({ error: "Use POST." }, 405);
  if (!TV_TOKEN || req.headers.get("x-tv-token") !== TV_TOKEN) return json({ error: "Not allowed." }, 401); // no secret set: refuse everyone
  if (!Deno.env.get("ANTHROPIC_API_KEY")) return json({ error: "The assistant needs an Anthropic API key. Add it in Supabase." }, 503);

  let body;
  try { body = await req.json(); } catch { return json({ error: "Bad request." }, 400); }
  const question = String(body?.question ?? "").trim().slice(0, 500);
  if (!question) return json({ error: "Ask a question first." }, 400);

  const messages: Anthropic.Beta.BetaMessageParam[] = [];
  for (const turn of Array.isArray(body.history) ? body.history.slice(-6) : []) {
    if (typeof turn?.q === "string" && typeof turn?.a === "string") {
      messages.push({ role: "user", content: turn.q.slice(0, 500) }, { role: "assistant", content: turn.a.slice(0, 1500) });
    }
  }
  const context = JSON.stringify(body.context ?? {}).slice(0, 4000);
  messages.push({ role: "user", content: `TV context: ${context}\n\n${question}` });

  const client = new Anthropic();
  const actions: { name: string; input: unknown }[] = [];
  let reply = "";
  try {
    // A web search can pause the turn; resume it a couple of times at most.
    for (let round = 0; round < 3; round++) {
      const res = await client.beta.messages.create({
        model: "claude-opus-5-5",
        max_tokens: 4000,
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
        output_config: { effort: "low" },
        system: SYSTEM,
        tools: TOOLS,
        messages,
      } as Anthropic.Beta.MessageCreateParamsNonStreaming);
      for (const block of res.content) {
        if (block.type === "text") reply += block.text;
        if (block.type === "tool_use") actions.push({ name: block.name, input: block.input });
      }
      if (res.stop_reason === "pause_turn") { messages.push({ role: "assistant", content: res.content }); continue; }
      if (res.stop_reason === "refusal" && !reply) reply = "Sorry, I can't help with that one.";
      break;
    }
  } catch (e) {
    if (e instanceof Anthropic.AuthenticationError) return json({ error: "The Anthropic API key was rejected." }, 502);
    if (e instanceof Anthropic.RateLimitError) return json({ error: "The assistant is busy. Try again in a minute." }, 503);
    if (e instanceof Anthropic.APIError) {
      console.error("Anthropic error", e.status, e.message);
      if (/credit balance/i.test(e.message)) return json({ error: "The Anthropic account is out of credit. Add credit at console.anthropic.com." }, 502);
      return json({ error: "The assistant had a problem (" + e.status + ")." }, 502);
    }
    return json({ error: "The assistant could not be reached." }, 502);
  }
  return json({ reply: reply.replace(/\s+/g, " ").trim(), actions });
});
