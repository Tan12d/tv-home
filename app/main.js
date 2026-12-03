// ---- Settings you may want to change ----
var CITY = (typeof window !== 'undefined' && window.HOME_CITY) || 'Mumbai'; // weather location; set yours in lib/secret.js
var WALLPAPERS = (typeof window !== 'undefined' && window.WALLPAPER_FILES) || []; // listed by wallpapers/list.js
var WALLPAPER_SECONDS = 60;            // time each wallpaper stays up
var STANDBY_MINUTES = 10;              // idle time before Ambient display starts
var PROFILES = [{ name: 'Person 1', color: '#ff9f0a' }, { name: 'Person 2', color: '#5e5ce6' },
                { name: 'Person 3', color: '#30d158' }, { name: 'Person 4', color: '#ff375f' }];
var THEMES = ['Off', 'Dusk', 'Mono', 'Cinema', 'Seasonal'];
var MUSIC = (typeof window !== 'undefined' && window.MUSIC_FILES) || []; // listed by music/list.js
var REMOTE_URL = 'https://tan12d.github.io/tv-remote/'; // phone remote page; the room code goes after #
var ASSISTANT_URL = 'https://nbysaadvkviuaakpizaf.supabase.co/functions/v1/tv-assistant';
// Festival days (first and last day, inclusive): a festive greeting and effects on Home. Add your own; fx is
// diwali (diyas and marigold petals), snow, tricolour or newyear.
var FESTIVALS = [
  { name: 'Diwali', from: '2026-11-07', to: '2026-11-09', greeting: 'Happy Diwali', fx: 'diwali' },
  { name: 'Christmas', from: '2026-12-24', to: '2026-12-25', greeting: 'Merry Christmas', fx: 'snow' },
  { name: 'New Year', from: '2026-12-31', to: '2027-01-01', greeting: 'Happy New Year', fx: 'newyear' },
  { name: 'Republic Day', from: '2027-01-26', to: '2027-01-26', greeting: 'Happy Republic Day', fx: 'tricolour' },
  { name: 'Independence Day', from: '2027-08-15', to: '2027-08-15', greeting: 'Happy Independence Day', fx: 'tricolour' }
];
// Genre icons for the Tonight dial (24 x 24); anything not listed, such as a hero's name, gets the star.
var TN_ICONS = {
  'For You': '<path stroke="none" d="M12 2.5l2.4 6.1 6.1 2.4-6.1 2.4L12 19.5l-2.4-6.1L3.5 11l6.1-2.4Z"/>',
  'Everything': '<g stroke="none"><rect x="3.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.8"/></g>',
  'Action': '<path stroke="none" d="M2.5 7h15.5l.8-1.5h2.7V10h-3.2l-1.3 2.2h-4.8L11 14.5V18H6.2l1.3-6.2H2.5Z"/>',
  'Comedy': '<g fill="none" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M8 14.2c2.2 2.5 5.8 2.5 8 0"/></g><circle stroke="none" cx="9" cy="9.8" r="1.3"/><circle stroke="none" cx="15" cy="9.8" r="1.3"/>',
  'Drama': '<path stroke="none" d="M3 4h9v5.5a4.5 4.5 0 0 1-9 0Zm9.5 5.5h8.5v5.5a4.25 4.25 0 0 1-8.5 0Z"/><g fill="none" stroke="#1a1a1d" stroke-width="1.2" stroke-linecap="round"><path d="M5.3 8h1.4M8.6 8H10M5.8 11.3c.8.8 2.6.8 3.4 0M14.6 13.4h1.2M17.9 13.4h1.2M14.8 17.2c.8-.9 3.3-.9 4.1 0"/></g>',
  'Thriller': '<g fill="none" stroke-width="1.6" stroke-linecap="round"><path d="M6.5 18c-1-1.8-1.5-3.9-1.5-6a7 7 0 0 1 14 0c0 1.2-.1 2.3-.4 3.4"/><path d="M9.6 19.5c-.8-2.2-1.1-4.6-1.1-7a3.5 3.5 0 0 1 7 0c0 2.6-.4 5-1.3 7.2"/><path d="M12 12.5v8"/></g>',
  'Romance': '<path stroke="none" d="M12 20.5S3.5 15.4 3.5 9.3A4.6 4.6 0 0 1 12 6.9a4.6 4.6 0 0 1 8.5 2.4c0 6.1-8.5 11.2-8.5 11.2Z"/>',
  'Sci-Fi': '<g fill="none" stroke-width="1.4"><ellipse cx="12" cy="12" rx="9.5" ry="3.8"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(-60 12 12)"/></g><circle stroke="none" cx="12" cy="12" r="1.8"/>',
  'Horror': '<path stroke="none" d="M12 2.8a7.5 7.5 0 0 0-7.5 7.5c0 2.6 1.2 4.3 2.7 5.4v3.6h9.6v-3.6c1.5-1.1 2.7-2.8 2.7-5.4A7.5 7.5 0 0 0 12 2.8Z"/><g stroke="none" fill="#1a1a1d"><circle cx="9.2" cy="10.6" r="1.9"/><circle cx="14.8" cy="10.6" r="1.9"/><path d="M11 15.2l1-1.8 1 1.8Z"/></g>',
  'Animation': '<path stroke="none" d="M12 3l2.5 5.3 5.8.7-4.3 4 1.1 5.7L12 15.9l-5.1 2.8 1.1-5.7-4.3-4 5.8-.7Z"/><g fill="#1a1a1d" stroke="none"><circle cx="10.2" cy="10.7" r=".9"/><circle cx="13.8" cy="10.7" r=".9"/></g>',
  'Family': '<path stroke="none" d="M12 3.2 2.8 11h2.7v9h5v-5.5h3V20h5v-9h2.7Z"/>',
  'Crime': '<g fill="none" stroke-width="1.8"><circle cx="7" cy="15.5" r="4"/><circle cx="17" cy="15.5" r="4"/><path d="M10 12.5l2-5 2 5"/></g>',
  'Documentary': '<path stroke="none" d="M3 7.5A1.5 1.5 0 0 1 4.5 6h10A1.5 1.5 0 0 1 16 7.5v9a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 3 16.5Zm14 3 4-2.5v8l-4-2.5Z"/>',
  'War': '<path stroke="none" d="M3.5 15a8.5 8 0 0 1 17 0Zm-1.5 1.5h20v2.2H2Z"/>',
  'Western': '<path stroke="none" d="M7.5 14.5l1.4-7c.4-1.8 2.3-1.9 3.1-.6.8-1.3 2.7-1.2 3.1.6l1.4 7Zm-5.5 0c2.6 1.3 5.8 2 10 2s7.4-.7 10-2c-.6 2.6-4.6 4-10 4s-9.4-1.4-10-4Z"/>',
  star: '<path stroke="none" d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z"/>'
};
var TONIGHT_URL = 'https://nbysaadvkviuaakpizaf.supabase.co/functions/v1/tv-tonight';
var AI_CHIPS = ['What should I watch tonight?', 'Will it rain tomorrow?', 'Play some music', 'Turn on Ambient', 'Latest cricket score'];

var WANTED = [
  { label: 'YouTube', short: '▶', logo: 'youtube', match: /^youtube$/i, prefer: /^tizentube/i }, // ad-free TizenTube when installed
  { label: 'Netflix', short: 'N', logo: 'netflix', match: /^netflix/i },
  { label: 'Prime Video', short: 'prime', logo: 'primevideo', match: /prime video/i },
  { label: 'Hotstar', short: 'hotstar', match: /hotstar/i },
  { label: 'Apple TV', short: 'tv', logo: 'appletv', match: /^apple ?tv/i },
  { label: 'SonyLIV', short: 'LIV', logo: 'sonyliv', match: /sony ?liv/i },
  { label: 'ZEE5', short: 'ZEE5', match: /zee5/i },
  { label: 'Spotify', short: 'Spotify', logo: 'spotify', match: /^spotify/i }
];

// Remote key codes (laptop keys in brackets): CH+ (PageUp), CH- (PageDown), Red (C), Green (S), Back (Esc).
// Music: Play/Pause keys, Next/Previous keys, FF/Rewind skip too; laptop P plays or pauses.
var KEY = { left: 37, up: 38, right: 39, down: 40, chUp: 427, chDown: 428, red: 403, green: 404, back: 10009,
            pgUp: 33, pgDown: 34, c: 67, s: 83, esc: 27, p: 80, yellow: 405, a: 65, blue: 406, i: 73,
            playPause: 10252, play: 415, pause: 19, next: 10233, prev: 10232, ff: 417, rew: 412 };

var ICONS = {
  sun: '<circle cx="12" cy="12" r="5"/><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z"/>',
  cloud: '<path d="M7 19a5 5 0 0 1-.5-10A6.5 6.5 0 0 1 19 9.5 4.75 4.75 0 0 1 18 19Z"/>',
  rain: '<path d="M7 15a4.5 4.5 0 0 1-.5-9A6 6 0 0 1 18 6.5 4.25 4.25 0 0 1 17.5 15Z"/><path d="M8 18l-1 3M12 18l-1 3M16 18l-1 3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  snow: '<path d="M7 15a4.5 4.5 0 0 1-.5-9A6 6 0 0 1 18 6.5 4.25 4.25 0 0 1 17.5 15Z"/><circle cx="8" cy="19" r="1.3"/><circle cx="12" cy="21" r="1.3"/><circle cx="16" cy="19" r="1.3"/>',
  storm: '<path d="M7 15a4.5 4.5 0 0 1-.5-9A6 6 0 0 1 18 6.5 4.25 4.25 0 0 1 17.5 15Z"/><path d="M13 14l-3 5h3l-2 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'
};

// Open-Meteo weather code -> [description, icon, screensaver effect]
function weatherInfo(code, isDay) {
  if (code === 0) return ['Clear', isDay ? 'sun' : 'moon', null];
  if (code <= 2) return ['Partly cloudy', 'cloud', null];
  if (code === 3) return ['Cloudy', 'cloud', null];
  if (code <= 48) return ['Fog', 'cloud', 'fog'];
  if (code <= 67) return ['Rain', 'rain', 'rain'];
  if (code <= 77) return ['Snow', 'snow', 'snow'];
  if (code <= 82) return ['Showers', 'rain', 'rain'];
  if (code <= 86) return ['Snow showers', 'snow', 'snow'];
  return ['Thunderstorm', 'storm', 'storm'];
}

// Seasons as they run in India; used by the Seasonal theme.
function seasonFor(month) {
  if (month === 11 || month <= 1) return 'winter';
  if (month <= 4) return 'spring';
  if (month <= 8) return 'monsoon';
  return 'autumn';
}

function themeClass(theme, month) {
  if (theme === 'Off') return '';
  return 'theme-' + (theme === 'Seasonal' ? seasonFor(month) : theme.toLowerCase());
}

function greeting(hour) {
  if (hour >= 5 && hour < 12) return 'Good morning';
  if (hour >= 12 && hour < 17) return 'Good afternoon';
  if (hour >= 17 && hour < 21) return 'Good evening';
  return 'Good night';
}

// "2026-12-03T06:05" -> minutes after midnight
function minutesOf(iso) { return Number(iso.slice(11, 13)) * 60 + Number(iso.slice(14, 16)); }
function duration(mins) { return Math.floor(mins / 60) + 'h ' + (mins % 60) + 'm'; }

// US AQI bands
function aqiLabel(v) {
  return v <= 50 ? 'Good' : v <= 100 ? 'Fair' : v <= 150 ? 'Poor for some' : v <= 200 ? 'Unhealthy' : v <= 300 ? 'Very unhealthy' : 'Hazardous';
}

// "music/Artist - Title.mp3" -> { artist, title }
function trackInfo(file) {
  var name = file.split('/').pop().replace(/\.[^.]+$/, ''), parts = name.split(' - ');
  return parts.length > 1 ? { artist: parts[0], title: parts.slice(1).join(' - ') } : { artist: 'Unknown artist', title: name };
}

// "HH:MM" -> the next moment the clock shows that time, in epoch ms
function reminderAt(hhmm, now) {
  var d = new Date(now);
  d.setHours(Number(hhmm.slice(0, 2)), Number(hhmm.slice(3, 5)), 0, 0);
  if (d.getTime() <= now) d.setDate(d.getDate() + 1);
  return d.getTime();
}
// Milliseconds left -> "4:05" or "1:02:03"
function countdown(ms) {
  var s = Math.max(0, Math.ceil(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), two = function (n) { return ('0' + n).slice(-2); };
  return (h ? h + ':' + two(m) : m) + ':' + two(s % 60);
}

// "YYYY-MM-DD" -> the festival on that day, or null
function festivalOn(iso, list) { return list.filter(function (f) { return iso >= f.from && iso <= f.to; })[0] || null; }

// Milliseconds -> "2d 4h", "3h 12m" or "12m"
function untilText(ms) {
  var m = Math.max(0, Math.round(ms / 60000)), d = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60);
  return d ? d + 'd ' + h + 'h' : h ? h + 'h ' + (m % 60) + 'm' : (m % 60) + 'm';
}

// An F1 race from the Jolpica (Ergast) API -> what the race-weekend card shows at `now`, or null when no race is near.
// The card opens three days before the first session and closes four hours after the race starts.
function raceSessions(race) {
  var parts = [['FP1', 'Practice 1', 'FirstPractice'], ['FP2', 'Practice 2', 'SecondPractice'], ['FP3', 'Practice 3', 'ThirdPractice'],
               ['SQ', 'Sprint qualifying', 'SprintQualifying'], ['SPRINT', 'Sprint', 'Sprint'], ['QUALI', 'Qualifying', 'Qualifying']];
  var sessions = parts.filter(function (p) { return race[p[2]] && race[p[2]].time; }).map(function (p) {
    return { name: p[0], title: p[1], at: Date.parse(race[p[2]].date + 'T' + race[p[2]].time) };
  });
  sessions.push({ name: 'RACE', title: 'Race', at: Date.parse(race.date + 'T' + race.time) });
  sessions.sort(function (a, b) { return a.at - b.at; });
  return sessions;
}
function raceWeekend(race, now) {
  var sessions = raceSessions(race), race_ = sessions[sessions.length - 1];
  if (now < sessions[0].at - 3 * 864e5 || now > race_.at + 4 * 36e5) return null;
  var live = null, next = null;
  sessions.forEach(function (s) {
    var len = s.name === 'RACE' ? 2 * 36e5 : 36e5;
    if (now < s.at) { s.status = next ? 'later' : 'next'; next = next || s; }
    else if (now < s.at + len) { s.status = 'live'; live = s; }
    else s.status = 'done';
  });
  return { name: race.raceName, round: race.round, sessions: sessions, live: live, next: next };
}

// "YYYY-MM-DD" -> local midnight, in epoch ms
function dayStart(iso) { return new Date(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10)).getTime(); }

// Timers, reminders, the next F1 weekend and festivals -> what is coming up, soonest first. Ongoing ones stay, marked live.
function agendaItems(now, alarms, race, festivals) {
  var items = alarms.map(function (a) { return { title: a.label, kind: a.kind, at: a.at, end: a.at }; });
  if (race) raceSessions(race).forEach(function (s) {
    items.push({ title: s.title, kind: 'F1', place: race.raceName, at: s.at, end: s.at + (s.name === 'RACE' ? 2 : 1) * 36e5 });
  });
  festivals.forEach(function (f) { items.push({ title: f.name, kind: 'Festival', at: dayStart(f.from), end: dayStart(f.to) + 864e5, allDay: true }); });
  return items.filter(function (i) { return i.end > now; })
    .map(function (i) { i.live = i.at <= now; return i; })
    .sort(function (a, b) { return a.at - b.at; });
}

// Numbers -> a small filled line graph for a 100 x 30 SVG (empty when there are fewer than two numbers)
// Coarse land mask for the World Clock: 64 columns (longitude -180 to 180) by 20 rows (latitude 75 to -55).
var WORLD_MAP = ['0001111000111011110000111111100000010000000011111111111111100000',
  '0111111111111110011100111100100000111111111111111111111111111111',
  '0001111111111100011110000000001011111111111111111111111100001000',
  '0000000011111111111111000000011111111111111111111111111110010000',
  '0000000001111111111111000000000111111111011111111111111111000000',
  '0000000001111111111000000000001110111111011111111111111010000000',
  '0000000000111111110000000000001111111111111111111111110100000000',
  '0000000000001110010000000000111111111111111111111111110000000000',
  '0000000000000111010100000000111111111111110011101110010000000000',
  '0000000000000001100000000000111111111111100011000110010000000000',
  '0000000000000000001111100000011111111111100001000100001000000000',
  '0000000000000000011111100000000011111110000000001111110000000000',
  '0000000000000000011111111100000000111110000000000011000111100000',
  '0000000000000000001111111100000000111110100000000000001001000000',
  '0000000000000000000111111000000000111101100000000000011111100000',
  '0000000000000000000111110000000000111101000000000001111111100000',
  '0000000000000000000111100000000000111000000000000000111111100000',
  '0000000000000000001110000000000000000000000000000000000001000010',
  '0000000000000000001100000000000000000000000000000000000000000100',
  '0000000000000000001100000000000000000000000000000000000000000000'];

// Is the sun up at this place at time t? Declination from the day of the year, the subsolar longitude from UTC time.
function sunlit(lat, lon, t) {
  var d = new Date(t), r = Math.PI / 180, day = (t - Date.UTC(d.getUTCFullYear(), 0, 0)) / 864e5;
  var decl = -23.44 * Math.cos(2 * Math.PI / 365 * (day + 10)) * r, subLon = (12 - d.getUTCHours() - d.getUTCMinutes() / 60) * 15;
  return Math.sin(lat * r) * Math.sin(decl) + Math.cos(lat * r) * Math.cos(decl) * Math.cos((lon - subLon) * r) > 0;
}

function sparkPath(values, id, color) {
  values = values.filter(function (v) { return typeof v === 'number'; });
  if (values.length < 2) return '';
  var lo = Math.min.apply(null, values), hi = Math.max.apply(null, values), n = values.length - 1;
  var line = values.map(function (v, i) {
    return (i ? 'L' : 'M') + (i / n * 100).toFixed(1) + ' ' + (27 - (v - lo) / (hi - lo || 1) * 22).toFixed(1);
  }).join(' ');
  return '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + color + '" stop-opacity=".45"/>' +
    '<stop offset="1" stop-color="' + color + '" stop-opacity="0"/></linearGradient></defs>' +
    '<path d="' + line + ' L100 30 L0 30Z" fill="url(#' + id + ')"/>' +
    '<path d="' + line + '" fill="none" stroke="' + color + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/>';
}

// Ambient's sun path on a 430 x 155 SVG: t is how far through the daylight (0 sunrise, 1 sunset), or with night set, how far
// through the night, and the moon rides the arc instead.
function sunPath(t, night) {
  var arc = 'M60 100 A155 72 0 0 1 370 100';
  var out = '<defs><linearGradient id="arcG" gradientUnits="userSpaceOnUse" x1="60" y1="0" x2="370" y2="0">' +
    '<stop offset="0" stop-color="#ff9f43" stop-opacity=".35"/><stop offset="1" stop-color="#ffd27a"/></linearGradient>' +
    '<radialGradient id="sunG"><stop offset="0" stop-color="#fff2c4"/><stop offset=".3" stop-color="#ffd166"/>' +
    '<stop offset=".6" stop-color="#ff9f43" stop-opacity=".4"/><stop offset="1" stop-color="#ff9f43" stop-opacity="0"/></radialGradient></defs>' +
    '<path d="' + arc + '" fill="none" stroke="rgba(255,222,180,.4)" stroke-width="1.5" stroke-dasharray="2 5" stroke-linecap="round"/>';
  [60, 370].forEach(function (x) {
    out += '<path d="M' + (x - 7) + ' 100 A7 7 0 0 1 ' + (x + 7) + ' 100Z" fill="#ffb347"/>';
    for (var k = 0; k < 5; k++) {
      var a = Math.PI * k / 4, c = Math.cos(a), s = Math.sin(a);
      out += '<line x1="' + (x + 10 * c).toFixed(1) + '" y1="' + (100 - 10 * s).toFixed(1) + '" x2="' + (x + 14 * c).toFixed(1) + '" y2="' +
        (100 - 14 * s).toFixed(1) + '" stroke="#ffb347" stroke-width="1.6" stroke-linecap="round"/>';
    }
  });
  t = Math.max(0, Math.min(1, t));
  var th = Math.PI * (1 - t), x = (215 + 155 * Math.cos(th)).toFixed(1), y = (100 - 72 * Math.sin(th)).toFixed(1);
  if (night) return out + '<circle cx="' + x + '" cy="' + y + '" r="22" fill="#c9d0ff" opacity=".12"/><circle cx="' + x + '" cy="' + y + '" r="8" fill="#eef0ff"/>' +
    '<circle cx="' + (+x + 3.5) + '" cy="' + (y - 2.5) + '" r="7" style="fill:var(--s2)"/>';
  return out + '<path d="' + arc + '" fill="none" stroke="url(#arcG)" stroke-width="2.5" stroke-linecap="round" pathLength="1" stroke-dasharray="' +
    t.toFixed(3) + ' 2"/><ellipse cx="' + x + '" cy="110" rx="24" ry="2.5" fill="#ffc46b" opacity=".4"/>' +
    '<circle class="glow" cx="' + x + '" cy="' + y + '" r="28" fill="url(#sunG)"/><circle cx="' + x + '" cy="' + y + '" r="8.5" fill="#fff3cc"/>';
}

// Hall of Heroes service code (D Disney+, P Prime, N Netflix) -> the app that streams it in India
function heroApp(s) { return { D: 'Hotstar', P: 'Prime Video', N: 'Netflix' }[(s || '')[0]] || null; }

// An assistant tool call -> the same command the phone remote sends, or null when nothing needs doing.
function aiCommand(action, playing) {
  var i = action.input || {};
  switch (action.name) {
    case 'open_app': return { cmd: 'open', label: i.app };
    case 'control_music':
      if (i.action === 'next') return { cmd: 'music', action: 'next' };
      if (i.action === 'previous') return { cmd: 'music', action: 'prev' };
      return (i.action === 'play') !== playing ? { cmd: 'music', action: 'toggle' } : null;
    case 'change_wallpaper': return { cmd: 'wallpaper', step: i.direction === 'previous' ? -1 : 1 };
    case 'set_theme': return { cmd: 'setTheme', theme: i.theme };
    case 'set_night_shift': return { cmd: 'setNight', on: i.on === true };
    case 'set_display_mode': return { cmd: 'mode', mode: i.mode };
    case 'switch_profile': return { cmd: 'profile', i: i.profile - 1 };
    case 'set_timer': return { cmd: 'timer', minutes: i.minutes, label: i.label };
    case 'set_reminder': return { cmd: 'remind', time: i.time, text: i.text };
    case 'cancel_timers': return { cmd: 'cancelTimers' };
    case 'set_volume': return { cmd: 'volume', action: i.action, level: i.level };
    case 'add_note': return { cmd: 'note', text: i.text };
  }
  return null;
}

// App IDs differ by region, so find them by name. null means no TV (laptop preview): show every tile.
function pickApps(installed) {
  var list = installed || [];
  function find(re) { return re && list.filter(function (a) { return re.test(a.name); })[0]; }
  return WANTED.map(function (w) {
    var app = find(w.prefer) || find(w.match);
    return { label: w.label, short: w.short, logo: w.logo, id: app ? app.id : null, icon: app ? app.iconPath : null };
  }).filter(function (a) { return !installed || a.id; });
}

function addRecent(list, entry) {
  return [entry].concat(list.filter(function (r) { return r.label !== entry.label; })).slice(0, 2);
}

// Remote arrows: index of the closest box in that direction, or -1. Boxes are {x, y} centres.
function nearest(from, boxes, dx, dy) {
  var best = -1, bestScore = Infinity;
  boxes.forEach(function (b, i) {
    var along = (b.x - from.x) * dx + (b.y - from.y) * dy;
    var across = Math.abs((b.x - from.x) * dy) + Math.abs((b.y - from.y) * dx);
    if (along > 1 && along + across * 2 < bestScore) { best = i; bestScore = along + across * 2; }
  });
  return best;
}

// Month grid starting Monday: weeks of { day, inMonth }.
function monthGrid(year, month) {
  var first = (new Date(year, month, 1).getDay() + 6) % 7, weeks = [], d = 1 - first;
  while (weeks.length < 6) {
    var week = [];
    for (var i = 0; i < 7; i++, d++) {
      var date = new Date(year, month, d);
      week.push({ day: date.getDate(), inMonth: date.getMonth() === month });
    }
    weeks.push(week);
    if (new Date(year, month, d).getMonth() !== month) break;
  }
  return weeks;
}

function start() {
  var $ = function (s) { return document.querySelector(s); };
  var alertBox = $('#alert'), ai = $('#ai'), nav = $('#apps'), all = $('#all'), cc = $('#cc'), wx = $('#wx'), standby = $('#standby'), msg = $('#msg');
  var profile = Number(load('profile')) || 0;
  var installed = null, weather = null, opener = null;
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function load(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }
  function el(tag, text, cls) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  }
  function svgIcon(name) {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.innerHTML = ICONS[name];
    return svg;
  }
  function two(n) { return ('0' + n).slice(-2); }
  function clock(date) { return (date.getHours() % 12 || 12) + ':' + two(date.getMinutes()); }
  function hourLabel(h) { return (h % 12 || 12) + (h < 12 ? 'AM' : 'PM'); }
  function fail(text) {
    msg.textContent = '';
    msg.appendChild(el('span', text));
    clearTimeout(fail.timer);
    fail.timer = setTimeout(function () { msg.textContent = ''; }, 4000);
  }

  // ---- Wallpaper: cross-fade, auto-advance, CH+/CH- ----
  var layers = document.querySelectorAll('#wall div'), shown = 0, wallIndex = 0, wallTimer = null, waves = $('#waves');
  // Background -1 is the Midnight waves video; 0.. are the photos in app/wallpapers.
  function showWallpaper(i) {
    waves.hidden = i >= 0;
    $('#ccWall small').textContent = i < 0 ? 'Waves' : 'Photos';
    if (i < 0) { layers[0].className = layers[1].className = ''; return waves.play && waves.play().catch(function () {}); }
    waves.pause();
    var src = WALLPAPERS[i], img = new Image();
    img.onload = function () {
      var next = layers[1 - shown];
      next.style.backgroundImage = 'url("' + src + '")';
      next.className = img.naturalHeight > img.naturalWidth ? 'show portrait' : 'show';
      layers[shown].className = '';
      shown = 1 - shown;
    };
    img.src = src;
  }
  function stepWallpaper(step) {
    var n = WALLPAPERS.length + 1;
    wallIndex = (wallIndex + 1 + step + n) % n - 1;
    save('wall', wallIndex);
    showWallpaper(wallIndex);
    clearInterval(wallTimer);
    // Photos rotate on their own; the waves stay until you change them.
    if (wallIndex >= 0 && WALLPAPERS.length > 1) wallTimer = setInterval(function () { stepWallpaper(WALLPAPERS.length - 1 === wallIndex ? 2 : 1); }, WALLPAPER_SECONDS * 1000);
  }
  function startWallpapers() {
    var saved = load('wall');
    wallIndex = (typeof saved === 'number' && saved < WALLPAPERS.length ? saved : 0) - 1;
    stepWallpaper(1);
  }

  // ---- Weather ----
  function fillIcon(svg, name) { svg.innerHTML = ICONS[name]; }
  function loadWeather() {
    var place = load('place');
    var getPlace = place && place.query === CITY ? Promise.resolve(place) :
      fetch('https://geocoding-api.open-meteo.com/v1/search?count=1&name=' + encodeURIComponent(CITY))
        .then(function (r) { return r.json(); })
        .then(function (d) {
          var p = d.results && d.results[0];
          if (!p) throw new Error('City not found');
          p = { query: CITY, name: p.name, lat: p.latitude, lon: p.longitude };
          save('place', p);
          return p;
        });
    getPlace.then(function (p) {
      $('#wCity').textContent = $('#xCity').textContent = p.name;
      loadAir(p);
      return fetch('https://api.open-meteo.com/v1/forecast?timezone=auto&forecast_days=6' +
        '&latitude=' + p.lat + '&longitude=' + p.lon +
        '&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,is_day,wind_speed_10m,wind_gusts_10m' +
        '&hourly=temperature_2m,weather_code,is_day,precipitation_probability,wind_speed_10m' +
        '&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset')
        .then(function (r) { return r.json(); });
    }).then(function (d) {
      if (!d.current) throw new Error('No data');
      weather = d;
      renderWeather();
    }).catch(function () { $('#wDesc').textContent = 'Weather unavailable'; });
  }

  function loadAir(p) {
    fetch('https://air-quality-api.open-meteo.com/v1/air-quality?current=us_aqi&hourly=us_aqi&forecast_days=2&timezone=auto&latitude=' + p.lat + '&longitude=' + p.lon)
      .then(function (r) { return r.json(); })
      .then(function (d) {
        var v = Math.round(d.current.us_aqi);
        $('#aqi').textContent = v;
        $('#aqiText').textContent = aqiLabel(v);
      })
      .catch(function () { $('#aqiText').textContent = 'Unavailable'; });
  }

  // Daylight ring: midnight at the bottom, noon at the top, the sun dot at the time now.
  function renderSun() {
    var day = weather.daily, rise = minutesOf(day.sunrise[0]), set = minutesOf(day.sunset[0]);
    var now = new Date(), mins = now.getHours() * 60 + now.getMinutes();
    function angle(m) { return m / 1440 * 360 + 90; }
    function hm(m) { return (Math.floor(m / 60) % 12 || 12) + ':' + two(m % 60) + (m < 720 ? ' AM' : ' PM'); }
    var a = angle(mins) * Math.PI / 180, up = mins >= rise && mins <= set;
    $('#sRise').textContent = hm(rise);
    $('#sSet').textContent = hm(set);
    $('#sunRing').innerHTML =
      '<defs><linearGradient id="dayGrad"><stop offset="0" stop-color="#ffd60a"/><stop offset="1" stop-color="#ff9f0a"/></linearGradient></defs>' +
      '<circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,.16)" stroke-width="6"/>' +
      '<circle cx="50" cy="50" r="40" fill="none" stroke="url(#dayGrad)" stroke-width="6" stroke-linecap="round" pathLength="1440"' +
      ' stroke-dasharray="' + (set - rise) + ' 1440" transform="rotate(' + angle(rise) + ' 50 50)"/>' +
      '<circle cx="' + (50 + 40 * Math.cos(a)).toFixed(2) + '" cy="' + (50 + 40 * Math.sin(a)).toFixed(2) + '" r="5" fill="' +
      (up ? '#ffd60a' : '#9aa4b1') + '" stroke="#fff" stroke-width="1.5"/>' +
      '<text x="50" y="52" text-anchor="middle" fill="#fff" font-size="15" font-weight="600">' + duration(set - rise) + '</text>' +
      '<text x="50" y="65" text-anchor="middle" fill="#fff" opacity=".65" font-size="7.5">of daylight</text>';
    // Ambient: the sun on its arc, and the sky colours for the time of day.
    var phase = up ? (mins - rise < 50 ? 'dawn' : set - mins < 75 ? 'golden' : 'day')
                   : (mins > set && mins - set < 50 ? 'dusk' : mins < rise && rise - mins <= 50 ? 'dawn' : 'night');
    $('#amWidgets').setAttribute('data-sky', phase);
    $('#sunArc').innerHTML = up ? sunPath((mins - rise) / (set - rise)) : sunPath(((mins - set + 1440) % 1440) / (1440 - set + rise), true);
    $('#dayLen').textContent = up ? 'Day · ' + duration(set - rise) : 'Sunrise in ' + untilText(((rise - mins + 1440) % 1440) * 60000);
  }

  function hourCell(h, i, isNow, withRain) {
    var cell = el('span', null, 'hour');
    cell.appendChild(el('span', isNow ? 'Now' : hourLabel(Number(h.time[i].slice(11, 13)))));
    cell.appendChild(svgIcon(weatherInfo(h.weather_code[i], h.is_day[i])[1]));
    cell.appendChild(el('span', Math.round(h.temperature_2m[i]) + '°'));
    if (withRain) cell.appendChild(el('small', h.precipitation_probability[i] + '%'));
    return cell;
  }

  function renderWeather() {
    var d = weather, c = d.current, h = d.hourly, day = d.daily, info = weatherInfo(c.weather_code, c.is_day);
    var first = Math.max(h.time.indexOf(c.time.slice(0, 13) + ':00'), 0);
    var range = 'H:' + Math.round(day.temperature_2m_max[0]) + '°  L:' + Math.round(day.temperature_2m_min[0]) + '°';
    $('#wTemp').textContent = $('#xTemp').textContent = Math.round(c.temperature_2m) + '°';
    $('#wDesc').textContent = info[0];
    $('#wMeta').textContent = 'Feels ' + Math.round(c.apparent_temperature) + '°  ·  ' + range.replace(/:/g, ' ') +
      '\n' + c.relative_humidity_2m + '% humidity';
    fillIcon($('#wIcon'), info[1]);
    $('#weather').className = 'card wx-' + info[1] + (c.is_day ? '' : ' night');
    $('#wHL').textContent = 'H ' + Math.round(day.temperature_2m_max[0]) + '°  L ' + Math.round(day.temperature_2m_min[0]) + '°';
    $('#wFeel').textContent = 'Feels like ' + Math.round(c.apparent_temperature) + '°  ·  ' + c.relative_humidity_2m + '% humidity';
    fillIcon($('#xIcon'), info[1]);
    renderSun();

    $('#wind').textContent = Math.round(c.wind_speed_10m) + ' km/h';
    $('#gust').textContent = 'gusts ' + Math.round(c.wind_gusts_10m) + ' km/h';
    $('#rain').textContent = Math.max.apply(null, h.precipitation_probability.slice(first, first + 3)) + '%';

    var hours = $('#hours'), xHours = $('#xHours'), i;
    hours.textContent = xHours.textContent = '';
    for (i = first; i < first + 6 && i < h.time.length; i++) hours.appendChild(hourCell(h, i, i === first, false));
    for (i = first; i < first + 7 && i < h.time.length; i++) xHours.appendChild(hourCell(h, i, i === first, true));

    var meta = $('#xMeta');
    meta.textContent = '';
    [info[0] + '  ·  ' + range, 'Feels like ' + Math.round(c.apparent_temperature) + '°  ·  Humidity ' + c.relative_humidity_2m + '%',
     'Sunrise ' + day.sunrise[0].slice(11, 16) + '  ·  Sunset ' + day.sunset[0].slice(11, 16)]
      .forEach(function (t) { meta.appendChild(el('span', t)); });

    var days = $('#xDays'), lo = Math.min.apply(null, day.temperature_2m_min), hi = Math.max.apply(null, day.temperature_2m_max);
    days.textContent = '';
    day.time.forEach(function (t, n) {
      var row = el('span', null, 'day'), bar = el('span', null, 'bar'), fill = el('i');
      var min = day.temperature_2m_min[n], max = day.temperature_2m_max[n];
      row.appendChild(el('span', n ? new Date(t + 'T12:00').toLocaleDateString('en-GB', { weekday: 'long' }) : 'Today'));
      row.appendChild(svgIcon(weatherInfo(day.weather_code[n], 1)[1]));
      row.appendChild(el('span', Math.round(min) + '°', 'lo'));
      fill.style.left = ((min - lo) / (hi - lo || 1) * 100) + '%';
      fill.style.right = ((hi - max) / (hi - lo || 1) * 100) + '%';
      bar.appendChild(fill);
      row.appendChild(bar);
      row.appendChild(el('span', Math.round(max) + '°', 'hi'));
      days.appendChild(row);
    });
  }

  // ---- Apps ----
  // The TV's own app icon when it loads, otherwise a coloured text tile (All apps sheet).
  function icon(app, cls) {
    var box = el('span', app.short, cls);
    box.setAttribute('data-app', app.label);
    if (app.icon) {
      var img = el('img');
      img.alt = '';
      img.onload = function () { box.textContent = ''; box.appendChild(img); };
      img.src = app.icon;
    }
    return box;
  }

  function launch(app) {
    function remember() {
      var key = 'recent' + profile;
      save(key, addRecent(load(key) || [], { label: app.label, at: clock(new Date()) }));
      renderContinue();
    }
    if (!window.tizen) { remember(); return fail(app.label + ' opens only on the TV.'); }
    if (!app.id) return fail(app.label + ' was not found on this TV.');
    tizen.application.launch(app.id, remember,
      function (e) { fail('Could not open ' + app.label + ': ' + e.message); });
  }

  function button(app) {
    var b = el('button');
    b.setAttribute('aria-label', app.label);
    b.onclick = function () { launch(app); };
    return b;
  }

  // ---- Profiles, theme, Night Shift (saved per profile) ----
  function renderProfiles() {
    ['#profiles', '#ccProfiles'].forEach(function (sel) {
      var box = $(sel);
      box.textContent = '';
      PROFILES.forEach(function (p, i) {
        var b = el('button', String(i + 1));
        b.setAttribute('aria-label', p.name);
        b.setAttribute('aria-pressed', i === profile);
        b.style.background = p.color;
        b.onclick = function () { setProfile(i); b.focus(); };
        box.appendChild(b);
      });
    });
  }

  function applyLook() {
    var theme = load('theme' + profile) || 'Off', night = !!load('night' + profile);
    document.body.className = themeClass(theme, new Date().getMonth());
    $('#nightShift').hidden = !night;
    $('#ccTheme small').textContent = theme;
    $('#ccTheme').classList.toggle('on', theme !== 'Off');
    $('#ccNight small').textContent = night ? 'On' : 'Off';
    $('#ccNight').classList.toggle('on', night);
    $('#ccVoice small').textContent = voiceOn() ? 'On' : 'Off';
    $('#ccVoice').classList.toggle('on', voiceOn());
  }

  function setProfile(i) {
    profile = i;
    save('profile', i);
    renderProfiles();
    renderContinue();
    applyLook();
  }

  // ---- Overlays ----
  function topLayer() { return [alertBox, ai, wx, cc, all, tonight].filter(function (l) { return !l.hidden; })[0] || null; }
  function openLayer(layer, focus) {
    if (topLayer()) return;
    opener = document.activeElement;
    layer.hidden = false;
    focus.focus();
  }
  function closeLayer() {
    var layer = topLayer();
    if (!layer) return false;
    layer.hidden = true;
    if (opener && opener.focus) opener.focus();
    return true;
  }

  function showAll() {
    var grid = $('#allGrid');
    grid.textContent = '';
    var list = installed
      ? installed.filter(function (a) { return a.show !== false; })
          .map(function (a) { return { label: a.name, id: a.id, icon: a.iconPath, short: a.name.slice(0, 2) }; })
          .sort(function (a, b) { return a.label.localeCompare(b.label); })
      : pickApps(null);
    list.forEach(function (app) {
      var b = button(app);
      b.appendChild(icon(app, 'icon'));
      b.appendChild(el('span', app.label));
      grid.appendChild(b);
    });
    if (grid.firstChild) openLayer(all, grid.firstChild);
  }

  // An app icon for the dock: the TV's own icon, else the white logo on the app's colour, else its short name.
  function dockIcon(app) {
    var box = icon(app, 'icon');
    if (!app.icon && app.logo) { box.textContent = ''; var img = el('img', null, 'logo'); img.alt = ''; img.src = 'halo/logos/' + app.logo + '.svg'; box.appendChild(img); }
    return box;
  }
  // Large card: the last app this person opened, or the first app as a starting point.
  function renderContinue() {
    var card = $('#continue'), apps = pickApps(installed);
    var last = (load('recent' + profile) || [])[0];
    var app = (last && apps.filter(function (a) { return a.label === last.label; })[0]) || apps[0];
    card.textContent = '';
    if (!app) return;
    card.setAttribute('aria-label', 'Continue with ' + app.label);
    card.onclick = function () { launch(app); };
    card.appendChild(dockIcon(app));
    card.appendChild(el('span', last ? 'Continue' : 'Start with', 'label'));
    card.appendChild(el('b', app.label));
    card.appendChild(el('small', last ? 'Opened at ' + last.at : 'Your first app'));
  }
  function render() {
    nav.textContent = '';
    pickApps(installed).forEach(function (app) {
      var b = button(app);
      b.appendChild(dockIcon(app));
      nav.appendChild(b);
    });
    var amb = el('button');
    amb.setAttribute('aria-label', 'Ambient');
    amb.onclick = openAmbient;
    amb.appendChild(el('span', 'AMBIENT', 'word'));
    nav.appendChild(amb);
    var more = el('button', '\u2022\u2022\u2022');
    more.id = 'more';
    more.setAttribute('aria-label', 'All apps');
    more.onclick = showAll;
    nav.appendChild(more);
    setProfile(profile);
    $('#continue').focus();
  }
  document.addEventListener('focusin', function (e) {
    if (!e.target.closest('.sheet')) scrollTo(0, 0); // the page itself never scrolls; focus near an edge would nudge it
  });
  // Home shows copies of the Ambient widgets (same data, its own look): copy what changed.
  function mirrorHome() {
    [].forEach.call(document.querySelectorAll('[data-mirror]'), function (n) {
      var src = $(n.getAttribute('data-mirror'));
      if (src && n.innerHTML !== src.innerHTML) n.innerHTML = src.innerHTML;
    });
    $('#hPBar').style.transform = $('#pBar').style.transform;
    $('#hPlayer').classList.toggle('playing', player.classList.contains('playing'));
  }
  $('#hPlayer').onclick = function () { music('toggle'); };
  $('#hWeather').onclick = function () { $('#weather').onclick(); };
  // Raindrops on the weather glass; a fixed seed keeps them in the same places.
  (function () {
    var seed = 7, html = '';
    function rnd() { seed = seed * 16807 % 2147483647; return seed / 2147483647; }
    for (var i = 0; i < 46; i++) {
      var s = .3 + rnd() * rnd() * 1.6;
      html += '<i style="left:' + (rnd() * 100).toFixed(1) + '%;top:' + (rnd() * 100).toFixed(1) + '%;width:' +
        s.toFixed(2) + 'rem;height:' + (s * (1 + rnd() * .35)).toFixed(2) + 'rem"></i>';
    }
    $('#hWeather .drops').innerHTML = html;
  })();

  // ---- Turntable: plays the songs in app/music ----
  var audio = new Audio(), trackIndex = Number(load('track')) || 0, player = $('#player');
  function mmss(s) { s = Math.floor(s || 0); return Math.floor(s / 60) + ':' + two(s % 60); }
  function setTrack(i, play) {
    trackIndex = (i + MUSIC.length) % MUSIC.length;
    save('track', trackIndex);
    audio.src = MUSIC[trackIndex];
    var info = trackInfo(MUSIC[trackIndex]);
    $('#pTitle').textContent = info.title;
    $('#pArtist').textContent = info.artist;
    renderProgress();
    if (play) playMusic();
  }
  function playMusic() {
    var p = audio.play();
    if (p && p.catch) p.catch(function () { fail('Press OK on the music card to start playback.'); });
  }
  var queue = []; // songs picked on the phone play before the normal order carries on
  function music(action) {
    if (!MUSIC.length) return fail('Add songs to the app/music folder first.');
    if (action === 'toggle') return audio.paused ? playMusic() : audio.pause();
    if (action === 'next' && queue.length) return setTrack(queue.shift(), true);
    setTrack(trackIndex + (action === 'next' ? 1 : -1), true);
  }
  function renderProgress() {
    var d = audio.duration || 0, f = d ? audio.currentTime / d : 0;
    $('#pPos').textContent = mmss(audio.currentTime);
    $('#pDur').textContent = mmss(d);
    $('#pBar').style.transform = 'scaleX(' + f + ')';
    player.style.setProperty('--arm', (9 * f).toFixed(2) + 'deg'); // the stylus creeps inwards over the song
  }
  // The record (after halo-tv): pressed grooves on black vinyl and a plain red label.
  (function drawDisc() {
    var c = $('#disc'), size = c.width, r = size / 2, g = c.getContext('2d'), v = g.createRadialGradient(r, r, r * .3, r, r, r);
    g.beginPath(); g.arc(r, r, r, 0, Math.PI * 2); g.clip();
    v.addColorStop(0, '#1b1b1d'); v.addColorStop(1, '#0b0b0c');
    g.fillStyle = v; g.fillRect(0, 0, size, size);
    for (var rr = r * .4; rr < r * .985; rr += 2.2) {
      var gap = [.55, .68, .8, .9].some(function (k) { return Math.abs(rr / r - k) < .006; });
      g.strokeStyle = gap ? 'rgba(0,0,0,.9)' : 'rgba(255,255,255,' + (.025 + .03 * Math.random()).toFixed(3) + ')';
      g.lineWidth = gap ? 3 : 1; g.beginPath(); g.arc(r, r, rr, 0, Math.PI * 2); g.stroke();
    }
    var L = r * .36;
    g.fillStyle = '#7d1f2b'; g.beginPath(); g.arc(r, r, L, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(255,255,255,.8)'; g.textAlign = 'center';
    g.font = '600 ' + Math.round(L * .2) + 'px system-ui, sans-serif'; g.fillText('AMBIENT', r, r - L * .35);
    g.font = Math.round(L * .13) + 'px system-ui, sans-serif'; g.fillText('33⅓ RPM', r, r + L * .55);
    g.fillStyle = '#ccc'; g.beginPath(); g.arc(r, r, 7, 0, Math.PI * 2); g.fill();
  })();
  audio.onplay = audio.onpause = function () {
    player.classList.toggle('playing', !audio.paused);
    ambient.classList.toggle('playing', !audio.paused);
    $('#pStateText').textContent = audio.paused ? 'Paused' : 'Now playing';
    player.setAttribute('aria-label', (audio.paused ? 'Play ' : 'Pause ') + $('#pTitle').textContent);
    sendState();
  };
  audio.onended = function () { music('next'); };
  audio.onloadedmetadata = function () { renderProgress(); sendState(); };
  player.onclick = function () { music('toggle'); };
  function startMusic() { if (MUSIC.length) setTrack(trackIndex, false); }

  // ---- Phone remote: a room code shown as a QR code, messages through the relay ----
  var relay = null, room = load('room');
  if (!room && window.connectRelay) { room = randomRoom(); save('room', room); }
  function sendState() {
    if (!relay) return;
    relay.send({ state: {
      profile: profile, profiles: PROFILES, theme: load('theme' + profile) || 'Off', night: !!load('night' + profile),
      standby: !standby.hidden, ambient: !ambient.hidden, assistant: aiLast, apps: pickApps(installed).map(function (a) { return a.label; }),
      voice: voiceOn(), waves: wallIndex < 0, notes: notes.map(function (n) { return n.text; }),
      alarms: alarms.map(function (a) { return { kind: a.kind, label: a.label, at: a.at }; }),
      music: { title: $('#pTitle').textContent, artist: $('#pArtist').textContent, playing: !audio.paused,
               pos: audio.currentTime || 0, dur: audio.duration || 0, has: MUSIC.length > 0, index: trackIndex,
               songs: MUSIC.slice(0, 300).map(trackInfo), queue: queue.map(function (i) { return trackInfo(MUSIC[i]).title; }) }
    } });
  }
  // Anyone holding the room code can send these, so each one is checked before use.
  var REMOTE_KEYS = { left: KEY.left, up: KEY.up, right: KEY.right, down: KEY.down, back: KEY.esc };
  function onRemote(m) {
    var c = m.cmd;
    if (c === 'key' && m.key === 'ok') {
      if (!ambient.hidden) closeAmbient();
      else if (!standby.hidden) closeStandby();
      else if (document.activeElement && document.activeElement !== document.body) document.activeElement.click();
    } else if (c === 'key' && REMOTE_KEYS.hasOwnProperty(m.key)) handleKey(REMOTE_KEYS[m.key]);
    else if (c === 'wallpaper') stepWallpaper(m.step < 0 ? -1 : 1);
    else if (c === 'theme') $('#ccTheme').onclick();
    else if (c === 'setTheme' && THEMES.indexOf(m.theme) >= 0) { save('theme' + profile, m.theme); applyLook(); }
    else if (c === 'setNight') { save('night' + profile, m.on === true); applyLook(); }
    else if (c === 'mode') setMode(m.mode);
    else if (c === 'tonight') { if (topLayer() === tonight) closeLayer(); else openTonight(); }
    else if (c === 'ask' && typeof m.text === 'string') ask(m.text);
    else if (c === 'night') $('#ccNight').onclick();
    else if (c === 'ambient') { if (ambient.hidden) openAmbient(); else closeAmbient(); }
    else if (c === 'standby') { if (standby.hidden) { closeLayer(); openStandby(); } else closeStandby(); }
    else if (c === 'profile' && typeof m.i === 'number' && PROFILES[m.i]) setProfile(m.i);
    else if (c === 'open') pickApps(installed).filter(function (a) { return a.label === m.label; }).forEach(launch);
    else if (c === 'music' && ['toggle', 'next', 'prev'].indexOf(m.action) >= 0) music(m.action);
    else if (c === 'playTrack' && typeof m.i === 'number' && MUSIC[m.i]) setTrack(m.i, true);
    else if (c === 'queueTrack' && typeof m.i === 'number' && MUSIC[m.i]) { queue.push(m.i); fail('Up next: ' + trackInfo(MUSIC[m.i]).title); }
    else if (c === 'timer' && typeof m.minutes === 'number' && m.minutes > 0 && m.minutes <= 1440)
      addAlarm('Timer', String(m.label || '').trim() || 'Timer', Date.now() + m.minutes * 60000);
    else if (c === 'remind' && /^([01]\d|2[0-3]):[0-5]\d$/.test(m.time))
      addAlarm('Reminder', String(m.text || '').trim() || 'Reminder', reminderAt(m.time, Date.now()));
    else if (c === 'cancelTimers') { alarms = []; saveAlarms(); }
    else if (c === 'volume' && ['up', 'down', 'mute', 'unmute', 'set'].indexOf(m.action) >= 0) volume(m.action, Number(m.level));
    else if (c === 'note' && typeof m.text === 'string' && m.text.trim()) addNote(m.text);
    else if (c === 'delNote' && typeof m.i === 'number' && notes[m.i]) { notes.splice(m.i, 1); saveNotes(); }
    else if (c === 'setVoice') { save('voice', m.on === true); applyLook(); }
    else if (c === 'setWaves') { if ((wallIndex < 0) !== (m.on === true)) $('#ccWall').onclick(); }
    if (c !== 'hello') resetIdle();
    sendState();
  }
  function startRemote() {
    if (!window.connectRelay || !window.qrcode) return;
    var qr = qrcode(0, 'M');
    qr.addData(REMOTE_URL + '#' + room);
    qr.make();
    $('#qr').innerHTML = $('#ccQr').innerHTML = qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
    relay = connectRelay(room, onRemote, function (s) {
      $('#pairText').textContent = s === 'online' ? 'Phone remote' : 'Connecting…';
      if (s === 'online') sendState();
    });
  }

  function setMode(mode) {
    if (mode === 'ambient') return openAmbient();
    if (mode === 'tonight') return openTonight();
    if (!ambient.hidden) closeAmbient();
    if (mode === 'standby') { closeLayer(); openStandby(); } else if (mode === 'home' && !standby.hidden) closeStandby();
  }

  // ---- Assistant: questions go to the tv-assistant function, which asks Claude ----
  var aiHistory = [], aiBusy = false, aiLast = null;
  function aiContext() {
    var ctx = { localTime: new Date().toString().slice(0, 21), city: CITY, profile: PROFILES[profile].name,
      theme: load('theme' + profile) || 'Off', nightShift: !!load('night' + profile),
      apps: pickApps(installed).map(function (a) { return a.label; }),
      songs: MUSIC.slice(0, 40).map(function (f) { var t = trackInfo(f); return t.title + ' by ' + t.artist; }),
      recentApps: (load('recent' + profile) || []).map(function (r) { return r.label; }),
      nowPlaying: audio.paused ? null : $('#pTitle').textContent + ' by ' + $('#pArtist').textContent };
    if (weather) {
      var c = weather.current, d = weather.daily;
      ctx.weather = { now: Math.round(c.temperature_2m) + 'C ' + weatherInfo(c.weather_code, c.is_day)[0],
        feelsLike: Math.round(c.apparent_temperature) + 'C', humidity: c.relative_humidity_2m + '%',
        airQuality: $('#aqi').textContent + ' ' + $('#aqiText').textContent, sunset: d.sunset[0].slice(11),
        days: d.time.map(function (t, n) {
          return t + ': ' + weatherInfo(d.weather_code[n], 1)[0] + ' ' + Math.round(d.temperature_2m_min[n]) + '-' + Math.round(d.temperature_2m_max[n]) + 'C';
        }) };
    }
    return ctx;
  }
  function showAi() {
    if (!ambient.hidden) closeAmbient();
    if (!standby.hidden) closeStandby();
    if (topLayer() !== ai) { closeLayer(); openLayer(ai, $('#aiChips button')); }
  }
  function aiShow(q, a, cls) {
    $('#aiQ').textContent = q;
    $('#aiA').textContent = a;
    ai.className = 'sheet glass ' + (cls || '');
  }
  function ask(q) {
    q = String(q).trim().slice(0, 500);
    if (!q || aiBusy) return;
    aiBusy = true;
    showAi();
    aiShow(q, 'Thinking…', 'busy');
    aiLast = { q: q, a: '', busy: true };
    sendState();
    fetch(ASSISTANT_URL, { method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-tv-token': window.ASSISTANT_TOKEN || '' },
      body: JSON.stringify({ question: q, history: aiHistory, context: aiContext() }) })
      .then(function (r) { return r.json().then(function (d) { if (!r.ok) throw new Error(d.error || 'The assistant had a problem.'); return d; }); })
      .then(function (d) {
        var a = d.reply || 'Done.';
        aiHistory = aiHistory.concat({ q: q, a: a }).slice(-6);
        aiShow(q, a);
        speak(a);
        aiLast = { q: q, a: a, busy: false };
        (d.actions || []).forEach(function (action) {
          var cmd = aiCommand(action, !audio.paused);
          if (cmd) onRemote(cmd);
        });
      })
      .catch(function (e) {
        var a = /fetch/i.test(e.message) ? 'The assistant is offline. Check the internet connection.' : e.message;
        aiShow(q, a, 'error');
        aiLast = { q: q, a: a, busy: false, error: true };
      })
      .then(function () { aiBusy = false; sendState(); });
  }
  AI_CHIPS.forEach(function (text) {
    var b = el('button', text);
    b.onclick = function () { ask(text); };
    $('#aiChips').appendChild(b);
  });
  $('#aiBtn').onclick = showAi;

  // ---- Voice: replies and alarms read aloud, where the TV browser can speak ----
  function voiceOn() { return load('voice') !== false; }
  function speak(text) {
    if (!voiceOn() || !window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-IN';
    speechSynthesis.speak(u);
  }

  // ---- Volume: the TV's own speaker volume (needs the tv.audio privilege) ----
  function volume(action, level) {
    var tv = window.tizen && tizen.tvaudiocontrol;
    if (!tv) return fail('Volume works on the TV.');
    try {
      if (action === 'up') tv.setVolumeUp();
      else if (action === 'down') tv.setVolumeDown();
      else if (action === 'mute' || action === 'unmute') tv.setMute(action === 'mute');
      else if (level >= 0 && level <= 100) tv.setVolume(Math.round(level));
      fail(tv.isMute() ? 'Muted' : 'Volume ' + tv.getVolume());
    } catch (e) { fail('Could not change the volume: ' + e.message); }
  }

  // ---- Timers and reminders: chips under the clock, an alert with a chime when one is due ----
  var alarms = (load('alarms') || []).filter(function (a) { return a.at > Date.now() - 60000; });
  function saveAlarms() { save('alarms', alarms); renderAlarms(); sendState(); }
  function addAlarm(kind, label, at) {
    alarms.push({ kind: kind, label: label.slice(0, 40), at: at });
    alarms.sort(function (a, b) { return a.at - b.at; });
    saveAlarms();
  }
  function renderAlarms() {
    var box = $('#alarms'), now = Date.now();
    box.textContent = '';
    alarms.forEach(function (a) {
      var when = a.kind === 'Timer' ? countdown(a.at - now) : clock(new Date(a.at)) + (new Date(a.at).getHours() < 12 ? ' AM' : ' PM');
      box.appendChild(el('span', (a.kind === 'Timer' ? '⏱ ' : '🔔 ') + a.label + '  ' + when, 'glass'));
    });
  }
  function chime() {
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    var ctx = new Ctx();
    [0, .35, 1.2, 1.55, 2.4, 2.75].forEach(function (t, i) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = i % 2 ? 1320 : 880;
      g.gain.setValueAtTime(0, ctx.currentTime + t);
      g.gain.linearRampToValueAtTime(.25, ctx.currentTime + t + .02);
      g.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + t + .3);
      o.connect(g); g.connect(ctx.destination);
      o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + .32);
    });
    setTimeout(function () { ctx.close(); }, 3500);
  }
  function checkAlarms() {
    var due = alarms.filter(function (a) { return a.at <= Date.now(); });
    if (!due.length) return alarms.length && renderAlarms();
    alarms = alarms.filter(function (a) { return a.at > Date.now(); });
    saveAlarms();
    var a = due[0];
    if (!ambient.hidden) closeAmbient();
    if (!standby.hidden) closeStandby();
    closeLayer();
    $('#alertKind').textContent = a.kind === 'Timer' ? 'Timer done' : 'Reminder';
    $('#alertText').textContent = a.label;
    openLayer(alertBox, $('#alertDone'));
    chime();
    speak((a.kind === 'Timer' ? 'Your ' + a.label + ' timer is done.' : 'Reminder: ' + a.label));
  }
  $('#alertDone').onclick = closeLayer;

  // ---- Notes from the phone or the assistant, pinned on the Ambient screen ----
  var notes = load('notes') || [];
  function saveNotes() { save('notes', notes); renderNotes(); sendState(); }
  function addNote(text) {
    notes.unshift({ text: text.trim().slice(0, 140), at: Date.now() });
    notes = notes.slice(0, 5);
    saveNotes();
    fail('Note added');
  }
  var noteAt = 0;
  function renderNotes() {
    var n = notes.length ? notes[noteAt % notes.length] : null, text = n ? n.text : '“Dream bigger, code better.”', age = n && Date.now() - n.at;
    $('#noteKind').textContent = !n ? 'Thought for today' : notes.length > 1 ? 'Pinned note ' + (noteAt % notes.length + 1) + ' of ' + notes.length : 'Pinned note';
    $('#noteText').textContent = text;
    $('#noteText').className = text.length > 70 ? 'long' : '';
    $('#noteBy').textContent = !n ? '— Tanmoy Das' : 'From your phone · ' + (age < 6e4 ? 'just now' : untilText(age) + ' ago');
  }

  // ---- Upcoming: the week ahead, the next thing with a countdown, and the two after it ----
  function agWhen(at, allDay) {
    var d = new Date(at), now = new Date();
    var days = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5);
    var day = days === 0 ? 'Today' : days === 1 ? 'Tomorrow' : d.toLocaleDateString('en-GB', days < 7 ? { weekday: 'short' } : { day: 'numeric', month: 'short' });
    return allDay ? day : day + ' ' + clock(d) + (d.getHours() < 12 ? ' AM' : ' PM');
  }
  function renderAgenda() {
    var now = new Date(), t = now.getTime(), items = agendaItems(t, alarms, raceData, FESTIVALS), box = $('#agNext'), list = $('#agList');
    $('#agMonth').textContent = now.toLocaleDateString('en-GB', { month: 'long' });
    box.textContent = list.textContent = '';
    var next = items[0];
    box.className = next && next.live ? 'live' : '';
    if (!next) {
      box.appendChild(el('small', 'All clear'));
      box.appendChild(el('b', 'Nothing coming up'));
      box.appendChild(el('span', 'Set a reminder from your phone, or ask Jarvis.', 'line'));
      return;
    }
    box.appendChild(el('small', next.kind === 'F1' ? 'F1 · ' + next.place.replace('Grand Prix', 'GP') : next.kind));
    box.appendChild(el('b', next.kind === 'Timer' ? next.title + ' timer' : next.title));
    box.appendChild(el('span', next.live ? (next.allDay ? 'Today' : 'Live now') : 'in ' + untilText(next.at - t) + '  ·  ' + agWhen(next.at, next.allDay), 'line'));
    items.slice(1, 3).forEach(function (it) {
      var row = el('span');
      row.appendChild(el('i', (it.kind === 'F1' ? 'F1 ' : '') + it.title + (it.kind === 'Timer' ? ' timer' : '')));
      row.appendChild(el('em', it.live ? 'Now' : agWhen(it.at, it.allDay)));
      list.appendChild(row);
    });
  }

  // ---- System Monitor: the TV's own CPU, memory, storage and network (Tizen systeminfo) ----
  // shortcut: in a laptop browser there is no CPU or memory API, so it shows this page's main-thread load, JS heap and storage quota, labelled as such.
  var sys = { cpu: [], at: 0, tick: 0, diskAt: 0 };
  function sysGauge(key, part, text, label) {
    part = Math.max(0, Math.min(1, part || 0));
    $('#g' + key).style.strokeDasharray = (197.9 * part).toFixed(1) + ' 263.9';
    $('#v' + key).textContent = text;
    if (label) $('#l' + key).textContent = label;
  }
  function sysSize(bytes) { return bytes >= 1e9 ? (bytes / 1073741824).toFixed(1) + ' GB' : bytes >= 1048576 ? Math.round(bytes / 1048576) + ' MB' : Math.round(bytes / 1024) + ' KB'; }
  function sysCpu(load) {
    sys.cpu = sys.cpu.concat(load * 100).slice(-30);
    sysGauge('Cpu', load, Math.round(load * 100) + '%');
    $('#spCpu').innerHTML = sparkPath(sys.cpu, 'spCpuG', '#38bdf8');
  }
  function renderSys() {
    var t = Date.now(), lag = sys.at ? t - sys.at - 1000 : 0;
    sys.at = t;
    if (++sys.tick % 2) return; // every two seconds
    var si = window.tizen && tizen.systeminfo;
    if (si) {
      $('#sysSrc').textContent = 'This TV';
      try { si.getPropertyValue('CPU', function (c) { sysCpu(c.load); }, function () {}); } catch (e) {}
      try {
        var total = si.getTotalMemory(), free = si.getAvailableMemory();
        sysGauge('Ram', 1 - free / total, sysSize(total - free));
      } catch (e) {}
      if (t - sys.diskAt > 60000) {
        sys.diskAt = t;
        try {
          si.getPropertyValue('STORAGE', function (st) {
            var u = st.units.filter(function (x) { return x.type === 'INTERNAL'; })[0] || st.units[0];
            sysGauge('Disk', 1 - u.availableCapacity / u.capacity, Math.round((1 - u.availableCapacity / u.capacity) * 100) + '%');
          }, function () {});
        } catch (e) {}
      }
      try {
        si.getPropertyValue('NETWORK', function (n) {
          var type = n.networkType === 'ETHERNET' ? 'Ethernet' : n.networkType === 'WIFI' ? 'Wi-Fi' : n.networkType === 'NONE' ? 'Offline' : n.networkType;
          $('#netType').textContent = type;
          if (n.networkType !== 'WIFI') return ($('#netDown').textContent = n.networkType === 'NONE' ? 'No network' : 'Connected');
          si.getPropertyValue('WIFI_NETWORK', function (w) {
            $('#netDown').textContent = 'Signal ' + Math.round(w.signalStrength * 100) + '%';
            $('#netType').textContent = 'Wi-Fi · ' + w.ssid;
          }, function () {});
        }, function () {});
      } catch (e) {}
      return;
    }
    $('#sysSrc').textContent = 'Laptop preview';
    sysCpu(Math.min(1, Math.max(0, lag) / 1000));
    $('#lCpu').textContent = 'Main thread';
    var mem = window.performance && performance.memory;
    if (mem) sysGauge('Ram', mem.usedJSHeapSize / mem.jsHeapSizeLimit, sysSize(mem.usedJSHeapSize), 'JS heap');
    else sysGauge('Ram', 0, '--', 'JS heap');
    if (t - sys.diskAt > 60000 && navigator.storage && navigator.storage.estimate) {
      sys.diskAt = t;
      navigator.storage.estimate().then(function (e) { sysGauge('Disk', e.usage / e.quota, sysSize(e.usage), 'Site storage'); });
    }
    var c = navigator.connection;
    $('#netDown').textContent = c && c.downlink ? '↓ ' + c.downlink + ' Mb/s' : navigator.onLine ? 'Online' : 'Offline';
    $('#netType').textContent = c && c.effectiveType ? 'Network · ' + c.effectiveType.toUpperCase() : 'Network';
  }

  // ---- Pomodoro: a 25 minute "Focus" timer, kept with the other timers so it rings and shows in Upcoming ----
  var POMO_MS = 25 * 60000;
  function focusTimer() { return alarms.filter(function (a) { return a.kind === 'Timer' && a.label === 'Focus'; })[0]; }
  function renderPomo() {
    var f = focusTimer(), left = f ? f.at - Date.now() : POMO_MS;
    $('#pomoTime').textContent = countdown(left);
    $('#pomoState').textContent = f ? 'Focus' : 'Ready to focus';
    $('#pomoArc').style.strokeDasharray = (276.5 * Math.max(0, left) / POMO_MS).toFixed(1) + ' 276.5';
    $('#pomoIco').setAttribute('d', f ? 'M7 7h10v10H7z' : 'M8 5v14l11-7z');
    $('#pomoBtn').setAttribute('aria-label', f ? 'Stop the focus timer' : 'Start a 25 minute focus timer');
  }
  $('#pomoBtn').onclick = function (e) {
    e.stopPropagation();
    var f = focusTimer();
    if (f) { alarms = alarms.filter(function (a) { return a !== f; }); saveAlarms(); } else addAlarm('Timer', 'Focus', Date.now() + POMO_MS);
    renderPomo();
    renderAgenda();
  };

  // ---- Quick Apps: the apps opened last, then the rest; the plus opens the phone-remote code ----
  function renderQuick() {
    var box = $('#qApps'), apps = pickApps(installed), recent = (load('recent' + profile) || []).map(function (r) { return r.label; });
    apps.sort(function (a, b) {
      var i = recent.indexOf(a.label), j = recent.indexOf(b.label);
      return (i < 0 ? 99 : i) - (j < 0 ? 99 : j);
    });
    box.textContent = '';
    apps.slice(0, 5).forEach(function (app) {
      var b = el('button');
      b.setAttribute('aria-label', app.label);
      b.appendChild(dockIcon(app));
      b.onclick = function (e) { e.stopPropagation(); closeAmbient(); launch(app); };
      box.appendChild(b);
    });
    var plus = el('button');
    plus.id = 'qPair';
    plus.setAttribute('aria-label', 'Phone remote code');
    plus.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
    plus.onclick = function (e) { e.stopPropagation(); $('#pair').classList.toggle('open'); };
    box.appendChild(plus);
  }
  $('#pair').onclick = function (e) { e.stopPropagation(); this.classList.remove('open'); };

  // ---- World Clock: here and UTC, over a dotted map lit where the sun is up ----
  var worldMin = -1;
  function renderWorld() {
    var now = new Date(), utc = new Date(now.getTime() + now.getTimezoneOffset() * 60000), map = $('#wMap');
    function ampm(d) { return clock(d) + (d.getHours() < 12 ? ' AM' : ' PM'); }
    $('#z1Time').textContent = ampm(now);
    $('#z2Time').textContent = ampm(utc);
    $('#z1City').textContent = $('#wCity').textContent;
    if (worldMin === now.getMinutes() && map.firstChild) return;
    worldMin = now.getMinutes();
    try {
      var zone = new Intl.DateTimeFormat('en-IN', { timeZoneName: 'short' }).formatToParts(now).filter(function (p) { return p.type === 'timeZoneName'; })[0];
      if (zone) $('#z1Name').textContent = zone.value;
    } catch (e) {}
    var html = '', place = load('place');
    WORLD_MAP.forEach(function (row, r) {
      for (var c = 0; c < row.length; c++) {
        if (row.charAt(c) !== '1') continue;
        var lit = sunlit(75 - (r + .5) * 6.5, -180 + (c + .5) * 5.625, now.getTime());
        html += '<circle class="' + (lit ? 'd' : 'n') + '" cx="' + (c * 10 + 5) + '" cy="' + (r * 10 + 5) + '" r="2.7"/>';
      }
    });
    function pin(lat, lon, cls) {
      return '<circle class="pin ' + cls + '" cx="' + ((lon + 180) / 360 * 640).toFixed(1) + '" cy="' + ((75 - lat) / 130 * 200).toFixed(1) + '" r="5"/>';
    }
    html += pin(51.48, 0, 'utc');
    if (place) html += pin(place.lat, place.lon, 'home');
    map.innerHTML = html;
  }

  // ---- Status bar: the song and which Ambient scene is up (Left and Right change it) ----
  function renderBar() {
    $('#sbSong').textContent = $('#pTitle').textContent + ($('#pArtist').textContent ? '  ·  ' + $('#pArtist').textContent : '');
    var dots = $('#sbDots');
    if (dots.children.length !== AM_SCENES.length) dots.innerHTML = AM_SCENES.map(function () { return '<i></i>'; }).join('');
    [].forEach.call(dots.children, function (d, i) { d.className = i === amScene ? 'on' : ''; });
  }

  // ---- Tonight: films and series on your apps, a genre wheel, For You picks and the Hall of Heroes (after halo-tv) ----
  var tonight = $('#tonight'), TN_GENRES = ['For You', 'Everything', 'Action', 'Comedy', 'Drama', 'Thriller', 'Romance', 'Sci-Fi',
    'Horror', 'Animation', 'Family', 'Crime', 'Documentary', 'War', 'Western'];
  var tn = { mode: 'genres', list: TN_GENRES, sel: 0, cache: {}, current: null, timer: null, heroes: null, token: 0 };
  function tnApi(body) {
    return fetch(TONIGHT_URL, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-tv-token': window.ASSISTANT_TOKEN || '' },
      body: JSON.stringify(body) })
      .then(function (r) { return r.json().then(function (d) { if (!r.ok) throw new Error(d.error || 'Tonight could not load.'); return d; }); });
  }
  // The dial: genres on segments around the knob; the pick sits on the lit segment, the next ones below it, the last ones above.
  // Each step turns the cream segments and swings the labels round the arc by 30 degrees a step.
  function tnLayout(step) {
    var n = tn.list.length;
    [].forEach.call($('#tnWheel').children, function (b, i) {
      var d = ((i - tn.sel) % n + n) % n;
      if (d >= n / 2) d -= n;
      b.style.setProperty('--a', (-45 + 30 * d) + 'deg');
      b.className = d === 0 ? 'sel' : d < -1 || d > 5 ? 'off' : '';
    });
    tn.turn = (tn.turn || 0) - 30 * (step || 0);
    $('#tnDial').style.setProperty('--turn', tn.turn + 'deg');
    var segs = $('#tnSegs');
    if (!step || reduced) return;
    segs.style.transition = 'none';
    segs.style.transform = 'rotate(' + 30 * step + 'deg)';
    segs.getBoundingClientRect();
    segs.style.transition = segs.style.transform = '';
  }
  function tnPick(i) {
    if (i === tn.sel) return;
    var n = tn.list.length, step = ((i - tn.sel) % n + n) % n;
    if (step > n / 2) step -= n;
    tn.sel = i;
    tnLayout(step);
    clearTimeout(tn.timer);
    tn.timer = setTimeout(tnSelect, 450);
  }
  // Turn the dial by one: Up and Down on the remote, the mouse wheel; wraps round at the ends.
  // Picks directly too: focus events do not fire while the window is not focused.
  function tnStep(dir) {
    if (Date.now() - (tn.stepAt || 0) < 500) return; // one genre per turn: a held key or a long scroll must not spin it
    tn.stepAt = Date.now();
    var n = tn.list.length, i = (tn.sel + dir + n) % n;
    $('#tnWheel').children[i].focus();
    tnPick(i);
  }
  function tnWheel(list) {
    var wheel = $('#tnWheel');
    tn.list = list;
    wheel.textContent = '';
    list.forEach(function (name, i) {
      var b = el('button');
      b.setAttribute('aria-label', name);
      b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + (TN_ICONS[name] || TN_ICONS.star) + '</svg>';
      b.appendChild(el('span', name.toUpperCase()));
      b.onfocus = b.onclick = function () { tnPick(i); };
      wheel.appendChild(b);
    });
    tnLayout();
  }
  function tnPoster(card) {
    var b = el('button', null, 'tn-p');
    b.setAttribute('aria-label', card.title);
    if (card.poster) { var img = el('img'); img.alt = ''; img.src = card.poster; b.appendChild(img); } else b.appendChild(el('span', card.title));
    b.onfocus = function () { tnShow(card); };
    b.onclick = function () { tnPlay(card); };
    return b;
  }
  function tnRows(data) {
    [['series', 'Series'], ['films', 'Films']].forEach(function (k) {
      var list = data[k[0]] || [], box = $('#tn' + k[1]);
      box.textContent = '';
      list.slice(0, 9).forEach(function (c) { box.appendChild(tnPoster(c)); });
      $('#tn' + k[1] + 'N').textContent = list.length + (list.length === 1 ? ' TITLE' : ' TITLES');
      $('#tn' + k[1] + 'Row').hidden = !list.length;
    });
  }
  function tnSkeleton() {
    ['Series', 'Films'].forEach(function (k) {
      var box = $('#tn' + k);
      box.innerHTML = new Array(10).join('<span class="tn-p tn-skel"></span>');
      $('#tn' + k + 'N').textContent = '';
      $('#tn' + k + 'Row').hidden = false;
    });
  }
  function tnShow(card) {
    tn.current = card;
    $('#tnKind').textContent = card.tv ? 'SERIES' : 'FILM';
    $('#tnApp').textContent = card.app ? card.app.toUpperCase() : 'NOT ON YOUR APPS';
    $('#tnApp').hidden = false;
    $('#tnTitle').textContent = card.title;
    $('#tnMeta').textContent = [card.year].concat(card.genres || []).filter(Boolean).join(' · ');
    $('#tnOver').textContent = card.overview || '';
    $('#tnPlay').hidden = false;
    $('#tnPlay span').textContent = card.app ? 'Play on ' + card.app : 'Not streaming on your apps';
    $('#tnWhy').textContent = card.why || '';
    $('#tnPoster').style.background = '';
    $('#tnPoster').innerHTML = card.poster ? '<img alt="" src="' + card.poster + '">' : '';
    if (card.backdrop) $('#tnBack').style.backgroundImage = 'url("' + card.backdrop + '")';
  }
  function tnMessage(title, text) {
    $('#tnKind').textContent = '';
    $('#tnApp').hidden = $('#tnPlay').hidden = true;
    $('#tnTitle').textContent = title;
    $('#tnMeta').textContent = $('#tnWhy').textContent = '';
    $('#tnOver').textContent = text;
    $('#tnPoster').innerHTML = '';
  }
  function tnPlay(card) {
    if (!card.app) return fail(card.title + ' is not streaming on your apps in India.');
    var key = 'taste' + profile, taste = (load(key) || []).filter(function (t) { return t !== card.title; });
    save(key, [card.title].concat(taste).slice(0, 20)); // taste memory for For You
    var app = pickApps(installed).filter(function (a) { return a.label === card.app; })[0];
    if (!app) return fail(card.app + ' is not installed on this TV.');
    launch(app);
  }
  function tnSelect() {
    var token = ++tn.token, name = tn.list[tn.sel];
    if (tn.mode !== 'genres') return tnHero(tn.heroes[tn.sel], token);
    function done(data) {
      if (token !== tn.token) return;
      tn.cache[name] = data;
      tnRows(data);
      var first = (data.series || [])[0] || (data.films || [])[0];
      if (first) tnShow(first); else tnMessage(name, 'Nothing on your apps in this genre right now.');
    }
    if (tn.cache[name]) return done(tn.cache[name]);
    tnSkeleton();
    tnMessage(name === 'For You' ? 'Picking for you…' : name, 'Loading what is on your apps tonight.');
    var body = name === 'For You'
      ? { action: 'foryou', taste: load('taste' + profile) || [], recent: (load('recent' + profile) || []).map(function (r) { return r.label; }) }
      : { action: 'list', genre: name === 'Everything' ? null : name };
    tnApi(body).then(done).catch(function (e) {
      if (token !== tn.token) return;
      tnRows({});
      tnMessage('Tonight could not load', /fetch/i.test(e.message) ? 'Check the internet connection.' : e.message);
    });
  }
  // Hall of Heroes: the hero's art at once from halo-tv's list, then live details for their titles.
  function tnHero(hero, token) {
    var cards = hero.titles.map(function (t) {
      return { id: t.id, tv: t.tv, title: t.t, year: t.y, overview: '', genres: [], poster: t.p ? 'https://image.tmdb.org/t/p/w342' + t.p : null,
               backdrop: null, app: heroApp(t.s) };
    });
    function rows() { tnRows({ series: cards.filter(function (c) { return c.tv; }), films: cards.filter(function (c) { return !c.tv; }) }); }
    rows();
    tn.current = null;
    $('#tnBack').style.backgroundImage = 'url("halo/heroes/' + hero.bg + '.webp")';
    $('#tnKind').textContent = tn.mode === 'marvel' ? 'MARVEL' : 'DC';
    $('#tnApp').hidden = $('#tnPlay').hidden = true;
    $('#tnTitle').textContent = hero.n;
    $('#tnMeta').textContent = (hero.alter || []).join(' · ');
    $('#tnOver').textContent = hero.actors && hero.actors.length ? 'Played by ' + hero.actors.join(', ') + '. ' + cards.length + ' titles.' : cards.length + ' titles.';
    $('#tnWhy').textContent = '';
    $('#tnPoster').innerHTML = '<img alt="" src="halo/heroes/' + hero.img + '.webp">';
    $('#tnPoster').style.background = 'radial-gradient(circle at 50% 40%, ' + hero.c + ', rgba(0,0,0,0) 70%)';
    tnApi({ action: 'titles', items: cards.map(function (c) { return { id: c.id, tv: c.tv }; }) }).then(function (d) {
      if (token !== tn.token) return;
      d.titles.forEach(function (live) {
        cards.forEach(function (c, i) { if (c.id === live.id && c.tv === live.tv) cards[i] = live; });
      });
      var focused = document.activeElement;
      if (!focused || !focused.closest('.tn-posters')) rows();
    }).catch(function () {}); // the offline list still works
  }
  function tnMode(mode) {
    tn.mode = mode;
    tn.sel = 0;
    tonight.classList.toggle('heroes', mode !== 'genres');
    $('#tnDial .dlabel').innerHTML = mode === 'genres' ? 'SELECT<br>GENRE' : 'SELECT<br>HERO';
    function go(list) { tnWheel(list); $('#tnWheel').children[0].focus(); tnSelect(); }
    if (mode === 'genres') return go(TN_GENRES);
    var load_ = tn.heroData ? Promise.resolve(tn.heroData)
      : fetch('halo/heroes/heroes.json').then(function (r) { return r.json(); }).then(function (d) { tn.heroData = d; return d; });
    load_.then(function (d) {
      tn.heroes = [].concat.apply([], d[mode]);
      go(tn.heroes.map(function (h) { return h.n; }));
    }).catch(function () { fail('The Hall of Heroes could not load.'); });
  }
  function openTonight() {
    if (!ambient.hidden) closeAmbient();
    if (!standby.hidden) closeStandby();
    if (topLayer() === tonight) return;
    closeLayer();
    tn.mode = 'genres';
    tn.sel = 0;
    tonight.classList.remove('heroes');
    $('#tnDial .dlabel').innerHTML = 'SELECT<br>GENRE';
    tnWheel(TN_GENRES);
    openLayer(tonight, $('#tnWheel').children[0]);
    tnSelect();
  }
  $('#tnPlay').onclick = $('#tnKnobPlay').onclick = function () { if (tn.current) tnPlay(tn.current); };
  var tnScroll = 0;
  $('#tnWheel').addEventListener('wheel', function (e) {
    e.preventDefault();
    tnScroll += e.deltaY;
    if (Math.abs(tnScroll) < 100) return; // a trackpad sends many small deltas: add them up to one mouse notch
    tnStep(tnScroll > 0 ? 1 : -1);
    tnScroll = 0;
  }, { passive: false });
  $('#tnMarvel').onclick = function () { tnMode('marvel'); };
  $('#tnDc').onclick = function () { tnMode('dc'); };
  $('#tonightBtn').onclick = openTonight;

  // ---- Festivals: a festive greeting and effects on the days in FESTIVALS (laptop preview: add ?festival=Diwali) ----
  var festFx = { raf: 0 };
  function startFestival() {
    var forced = (location.search.match(/festival=([^&]+)/) || [])[1];
    var today = new Date(), iso = today.getFullYear() + '-' + two(today.getMonth() + 1) + '-' + two(today.getDate());
    var fest = forced ? FESTIVALS.filter(function (f) { return f.name.toLowerCase() === decodeURIComponent(forced).toLowerCase(); })[0]
                      : festivalOn(iso, FESTIVALS);
    document.body.classList.toggle('festive', !!fest);
    $('#diyas').innerHTML = '';
    cancelAnimationFrame(festFx.raf);
    festFx.fest = fest;
    if (!fest) return;
    if (fest.fx === 'diwali') {
      var diya = '<svg viewBox="0 0 60 60" aria-hidden="true"><defs><radialGradient id="fl" cx=".5" cy=".7" r=".6"><stop offset="0" stop-color="#fff7c2"/>' +
        '<stop offset=".5" stop-color="#ffc233"/><stop offset="1" stop-color="#ff6a00"/></radialGradient></defs><circle class="glow" cx="30" cy="24" r="22" fill="#ffb23c" opacity=".25"/>' +
        '<path class="flame" d="M30 8c5 8 7 13 7 17a7 7 0 0 1-14 0c0-4 2-9 7-17Z" fill="url(#fl)"/>' +
        '<path d="M6 34h48c-2 11-12 18-24 18S8 45 6 34Z" fill="#b8460f"/><ellipse cx="30" cy="34" rx="24" ry="4" fill="#e8742a"/>' +
        '<circle cx="18" cy="42" r="1.6" fill="#ffd27a"/><circle cx="30" cy="45" r="1.6" fill="#ffd27a"/><circle cx="42" cy="42" r="1.6" fill="#ffd27a"/></svg>';
      $('#diyas').innerHTML = new Array(10).join(diya);
    }
    if (!reduced) festFall(fest.fx);
  }
  // Marigold petals (or snow, or tricolour petals) drifting down behind the dock.
  function festFall(kind) {
    var canvas = $('#fest'), ctx = canvas.getContext('2d'), W = canvas.width = innerWidth, H = canvas.height = innerHeight, parts = [];
    var colours = { diwali: ['#ff9f1c', '#ffbf00', '#ff7a00', '#e85d04'], tricolour: ['#ff9933', '#ffffff', '#138808'],
                    newyear: ['#ffd60a', '#ffffff', '#64d2ff'], snow: ['#ffffff'] }[kind] || ['#ffbf00'];
    for (var i = 0; i < 45; i++) {
      parts.push({ x: Math.random() * W, y: Math.random() * H, v: .5 + Math.random(), r: Math.random() * 6.3, s: .6 + Math.random() * .8,
                   c: colours[i % colours.length], w: Math.random() * 6.3 });
    }
    (function frame() {
      ctx.clearRect(0, 0, W, H);
      parts.forEach(function (p) {
        p.y += p.v * 1.2; p.w += .02; p.x += Math.sin(p.w) * .6; p.r += .02;
        if (p.y > H + 20) { p.y = -20; p.x = Math.random() * W; }
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.globalAlpha = .85;
        ctx.beginPath();
        if (kind === 'snow') ctx.arc(0, 0, 3 * p.s, 0, 7); else ctx.ellipse(0, 0, 9 * p.s, 4.5 * p.s, 0, 0, 7);
        ctx.fill(); ctx.restore();
      });
      festFx.raf = requestAnimationFrame(frame);
    })();
  }

  // ---- F1: a race-weekend card from a few days before practice until the race is over ----
  var raceData = null;
  function loadRace() {
    fetch('https://api.jolpi.ca/ergast/f1/current/next.json').then(function (r) { return r.json(); })
      .then(function (d) { raceData = d.MRData.RaceTable.Races[0] || null; renderRace(); })
      .catch(function () { raceData = null; renderRace(); });
  }
  function renderRace() {
    var box = $('#race'), w = raceData && raceWeekend(raceData, Date.now());
    box.hidden = !w;
    if (!w) return;
    $('#raceName').textContent = 'F1 · ' + w.name.replace('Grand Prix', 'GP') + ' · Round ' + w.round;
    $('#raceNow').textContent = w.live ? w.live.title + ' is live' : w.next ? w.next.title + ' in ' + untilText(w.next.at - Date.now()) : 'Race finished';
    $('#raceNow').className = w.live ? 'live' : '';
    $('#raceSessions').innerHTML = w.sessions.map(function (s) {
      var d = new Date(s.at);
      return '<span class="' + s.status + '"><b>' + s.name + '</b>' + d.toLocaleDateString('en-GB', { weekday: 'short' }) + ' ' + clock(d) + '</span>';
    }).join('');
  }

  // ---- News: top headlines for India, one at a time ----
  var headlines = [], headline = 0;
  function loadNews() {
    fetch(TONIGHT_URL, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-tv-token': window.ASSISTANT_TOKEN || '' },
      body: JSON.stringify({ action: 'news' }) })
      .then(function (r) { return r.json(); })
      .then(function (d) { headlines = d.headlines || []; headline = -1; nextHeadline(); })
      .catch(function () {});
  }
  function nextHeadline() {
    $('#news').hidden = !headlines.length;
    if (!headlines.length) return;
    headline = (headline + 1) % headlines.length;
    var h = headlines[headline], box = $('#newsText');
    box.classList.remove('in');
    void box.offsetWidth;
    $('#newsSource').textContent = 'News' + (h.source ? ' · ' + h.source : '');
    box.textContent = h.title;
    box.classList.add('in');
  }
  setInterval(nextHeadline, 12000);

  // ---- StandBy ----
  var FACES = ['digits', 'analog', 'calendar', 'weather'];
  var face = Number(load('face')) || 0, lastFocus = null, idleTimer = null;

  function analogSvg(now) {
    var s = now.getSeconds(), m = now.getMinutes() + s / 60, h = now.getHours() % 12 + m / 60, out = '';
    function hand(deg, len, width, color) {
      return '<line x2="0" y2="-' + len + '" stroke="' + color + '" stroke-width="' + width +
        '" stroke-linecap="round" transform="rotate(' + deg.toFixed(2) + ')"/>';
    }
    for (var i = 0; i < 60; i++) {
      out += '<line y1="-47" y2="' + (i % 5 ? -45 : -41) + '" stroke="currentColor" stroke-width="' + (i % 5 ? .5 : 1.6) +
        '" opacity="' + (i % 5 ? .4 : 1) + '" transform="rotate(' + i * 6 + ')"/>';
    }
    return '<svg class="sb-analog" viewBox="-50 -50 100 100">' + out + hand(h * 30, 25, 3.2, 'currentColor') +
      hand(m * 6, 37, 2.2, 'currentColor') + hand(s * 6, 41, .8, standby.classList.contains('red') ? 'currentColor' : '#ff9f0a') +
      '<circle r="2"/></svg>';
  }

  function calendarHtml(now) {
    var head = ['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(function (d) { return '<th>' + d + '</th>'; }).join('');
    var rows = monthGrid(now.getFullYear(), now.getMonth()).map(function (week) {
      return '<tr>' + week.map(function (d) {
        var cls = !d.inMonth ? 'dim' : d.day === now.getDate() ? 'today' : '';
        return '<td class="' + cls + '"><span>' + d.day + '</span></td>';
      }).join('') + '</tr>';
    }).join('');
    return '<div class="sb-cal"><div class="big"><span>' + now.toLocaleDateString('en-GB', { weekday: 'long' }) +
      '</span><b>' + now.getDate() + '</b><span>' + now.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }) +
      '</span></div><table><tr>' + head + '</tr>' + rows + '</table></div>';
  }

  function renderFace() {
    var now = new Date(), box = $('#face');
    standby.classList.toggle('red', now.getHours() >= 22 || now.getHours() < 6);
    var kind = FACES[face];
    if (kind === 'digits') {
      box.innerHTML = '<div class="sb-digits">' + clock(now) + '</div><div class="sb-sub">' +
        now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }) + '</div>';
    } else if (kind === 'analog') {
      box.innerHTML = analogSvg(now);
    } else if (kind === 'calendar') {
      box.innerHTML = calendarHtml(now);
    } else if (weather) {
      var c = weather.current, info = weatherInfo(c.weather_code, c.is_day);
      box.innerHTML = '<div class="sb-weather"><svg viewBox="0 0 24 24">' + ICONS[info[1]] + '</svg><b>' +
        Math.round(c.temperature_2m) + '°</b><div class="sb-sub">' + info[0] + ' · ' + clock(now) + '</div></div>';
    } else {
      box.innerHTML = '<div class="sb-sub">Weather unavailable</div>';
    }
    $('#dots').innerHTML = FACES.map(function (f, i) { return '<i class="' + (i === face ? 'on' : '') + '"></i>'; }).join('');
  }

  function drift() {
    function r() { return ((Math.random() * 4) - 2).toFixed(2) + 'rem'; }
    $('#face').style.transform = 'translate(' + r() + ',' + r() + ')';
  }

  // Rain, snow, fog or storm across StandBy, matching the weather outside.
  var fx = { raf: 0, parts: [] };
  function fxStart() {
    var canvas = $('#fx'), ctx = canvas.getContext('2d');
    var kind = weather && weatherInfo(weather.current.weather_code, 1)[2];
    if (!kind || reduced) return;
    var W = canvas.width = innerWidth, H = canvas.height = innerHeight;
    fx.parts = [];
    for (var i = 0; i < (kind === 'fog' ? 10 : 180); i++) {
      fx.parts.push({ x: Math.random() * W, y: Math.random() * H, v: 6 + Math.random() * 8, r: 1 + Math.random() * 2.5 });
    }
    (function frame() {
      ctx.clearRect(0, 0, W, H);
      fx.parts.forEach(function (p) {
        if (kind === 'fog') {
          p.x = (p.x + p.v * .05) % (W + 600);
          var g = ctx.createRadialGradient(p.x - 300, p.y, 0, p.x - 300, p.y, 420);
          g.addColorStop(0, 'rgba(255,255,255,.07)');
          g.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = g;
          ctx.fillRect(p.x - 720, p.y - 420, 840, 840);
        } else if (kind === 'snow') {
          p.y += p.v * .15; p.x += Math.sin(p.y / 60) * .6;
          if (p.y > H) { p.y = -5; p.x = Math.random() * W; }
          ctx.fillStyle = 'rgba(255,255,255,.6)';
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill();
        } else {
          p.y += p.v * 2; p.x -= p.v * .3;
          if (p.y > H) { p.y = -20; p.x = Math.random() * W * 1.2; }
          ctx.strokeStyle = 'rgba(170,200,255,.3)'; ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.v * .5, p.y + p.v * 3); ctx.stroke();
        }
      });
      if (kind === 'storm' && Math.random() < .004) { ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(0, 0, W, H); }
      fx.raf = requestAnimationFrame(frame);
    })();
  }
  function fxStop() {
    cancelAnimationFrame(fx.raf);
    var canvas = $('#fx');
    canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
  }

  // ---- Ambient display: drifting photos or aurora light, with the music playing ----
  var ambient = $('#ambient'), AM_SCENES = ['widgets', 'photos', 'aurora'], amScene = Number(load('amScene')) || 0;
  var amTimer = null, amRaf = 0, amPhoto = -1, amShown = 0, amStartedMusic = false, amFocus = null;

  function amNextPhoto() {
    var layers = ambient.querySelectorAll('#amPhotos div'), img = new Image();
    amPhoto = (amPhoto + 1) % WALLPAPERS.length;
    img.onload = function () {
      var next = layers[1 - amShown];
      function r() { return (Math.random() * 5 - 2.5).toFixed(2) + '%'; }
      // Ken Burns: jump to a start framing, then drift slowly to an end framing.
      next.style.transition = 'none';
      next.style.backgroundImage = 'url("' + img.src + '")';
      next.style.transform = reduced ? 'none' : 'scale(1.04) translate(' + r() + ',' + r() + ')';
      next.offsetWidth;
      next.style.transition = '';
      if (!reduced) next.style.transform = 'scale(1.16) translate(' + r() + ',' + r() + ')';
      next.className = 'show';
      layers[amShown].className = '';
      amShown = 1 - amShown;
    };
    img.src = WALLPAPERS[amPhoto];
  }

  // Soft coloured light drawn small and stretched to full screen, which keeps it smooth and cheap on the TV.
  function amAurora() {
    var canvas = $('#amAurora'), ctx = canvas.getContext('2d'), W = canvas.width = 160, H = canvas.height = 90, t0 = Date.now();
    var hues = [265, 190, 320, 150];
    (function frame() {
      var t = (Date.now() - t0) / 1000;
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#04050d';
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      hues.forEach(function (hue, i) {
        var x = W * (.5 + .4 * Math.sin(t * .045 * (1 + i * .3) + i * 2)), y = H * (.5 + .38 * Math.cos(t * .037 * (1 + i * .2) + i));
        var rad = H * (.6 + .15 * Math.sin(t * .06 + i)), h = (hue + t * 1.5) % 360, g = ctx.createRadialGradient(x, y, 0, x, y, rad);
        g.addColorStop(0, 'hsla(' + h + ',85%,55%,.5)');
        g.addColorStop(1, 'hsla(' + h + ',85%,55%,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W, H);
      });
      if (!reduced) amRaf = requestAnimationFrame(frame);
    })();
  }

  function amStopScene() {
    clearInterval(amTimer);
    cancelAnimationFrame(amRaf);
  }
  function amStartScene() {
    amStopScene();
    var scene = AM_SCENES[amScene], photos = scene === 'photos' && WALLPAPERS.length > 0;
    $('#amWidgets').hidden = scene !== 'widgets';
    ambient.classList.toggle('widgets', scene === 'widgets');
    $('#amPhotos').hidden = !photos;
    $('#amAurora').hidden = photos || scene === 'widgets';
    if (scene === 'widgets') return;
    if (photos) { amNextPhoto(); amTimer = setInterval(amNextPhoto, 25000); } else amAurora();
  }
  function renderAmbient() {
    var now = new Date(), h = now.getHours();
    $('#amTime').innerHTML = clock(now) + '<small>' + (h < 12 ? 'AM' : 'PM') + '</small>';
    $('#amDate').textContent = now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
    $('#amMusic').hidden = !MUSIC.length;
    $('#amTitle').textContent = $('#pTitle').textContent;
    $('#amArtist').textContent = $('#pArtist').textContent;
    renderAgenda();
    renderSys();
    renderPomo();
    renderWorld();
    renderBar();
    ambient.classList.toggle('playing', !audio.paused);
  }
  // Move the clock and music card a little every minute so nothing stays burned in one place.
  function amDrift() {
    [].forEach.call(ambient.querySelectorAll('.am-corner, #amWidgets'), function (box) {
      box.style.transform = 'translate(' + (Math.random() * 3 - 1.5).toFixed(2) + 'rem,' + (Math.random() * -2).toFixed(2) + 'rem)';
    });
  }
  function openAmbient() {
    if (!ambient.hidden) return;
    closeLayer();
    if (!standby.hidden) closeStandby();
    clearTimeout(idleTimer);
    amFocus = document.activeElement;
    ambient.hidden = false;
    amStartScene();
    if (MUSIC.length && audio.paused) { amStartedMusic = true; playMusic(); }
    renderQuick();
    renderAmbient();
    sendState();
  }
  function closeAmbient() {
    ambient.hidden = true;
    $('#pair').classList.remove('open');
    amStopScene();
    if (amStartedMusic && !audio.paused) audio.pause(); // keep music that was already on before Ambient
    amStartedMusic = false;
    resetIdle();
    if (amFocus && amFocus.focus) amFocus.focus();
    sendState();
  }
  function amChangeScene(step) {
    amScene = (amScene + step + AM_SCENES.length) % AM_SCENES.length;
    save('amScene', amScene);
    amStartScene();
  }

  function openStandby() {
    if (!standby.hidden || !ambient.hidden) return;
    lastFocus = document.activeElement;
    standby.hidden = false;
    renderFace();
    fxStart();
    sendState();
  }
  function closeStandby() {
    standby.hidden = true;
    fxStop();
    resetIdle();
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    sendState();
  }
  function resetIdle() {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(openAmbient, STANDBY_MINUTES * 60 * 1000);
  }

  // ---- Wiring ----
  $('#standbyBtn').onclick = $('#ccStandby').onclick = function () { closeLayer(); openStandby(); };
  $('#ccBtn').onclick = function () { openLayer(cc, $('#ccNight')); };
  $('#weather').onclick = function () { if (weather) openLayer(wx, $('#xDone')); };
  $('#xDone').onclick = closeLayer;
  // Background tile: switch between the Midnight waves and your photos.
  $('#ccWall').onclick = function () { stepWallpaper(wallIndex < 0 ? 1 : -1 - wallIndex); };
  $('#ccNight').onclick = function () { save('night' + profile, !load('night' + profile)); applyLook(); };
  $('#ccVoice').onclick = function () { save('voice', !voiceOn()); applyLook(); };
  $('#ccTheme').onclick = function () {
    var now = THEMES.indexOf(load('theme' + profile) || 'Off');
    save('theme' + profile, THEMES[(now + 1) % THEMES.length]);
    applyLook();
  };
  standby.onclick = closeStandby;
  ambient.onclick = closeAmbient;
  // The Ambient rail: each button leaves Ambient (except music) and opens its place.
  [['#arHome', null], ['#arApps', showAll], ['#arSettings', function () { $('#ccBtn').onclick(); }], ['#arStandby', openStandby]].forEach(function (b) {
    $(b[0]).onclick = function (e) { e.stopPropagation(); closeAmbient(); if (b[1]) b[1](); };
  });
  $('#arMusic').onclick = function (e) { e.stopPropagation(); music('toggle'); };
  $('#ccAmbient').onclick = openAmbient;
  ['mousemove', 'click'].forEach(function (ev) { document.addEventListener(ev, function () { if (standby.hidden) resetIdle(); }); });
  document.addEventListener('mouseover', function (e) {
    var b = e.target.closest('button');
    // Not the dial: each turn slides a genre under a still pointer, and focusing it would turn the dial again, on and on
    if (b && standby.hidden && b.parentNode.id !== 'tnWheel') b.focus();
  });

  document.addEventListener('keydown', function (e) { handleKey(e.keyCode, e); });

  // Remote, laptop keyboard and phone all come through here. e is missing for phone keys.
  function handleKey(k, e) {
    e = e || { preventDefault: function () {} };
    if (k === KEY.playPause || k === KEY.p) return music('toggle');
    if (k === KEY.play) return audio.paused && music('toggle');
    if (k === KEY.pause) return audio.paused || music('toggle');
    if (k === KEY.next || k === KEY.ff) return music('next');
    if (k === KEY.prev || k === KEY.rew) return music('prev');
    if (!ambient.hidden) {
      e.preventDefault();
      if (k === KEY.left || k === KEY.right) amChangeScene(k === KEY.left ? -1 : 1);
      else closeAmbient();
      return;
    }
    if (!standby.hidden) {
      e.preventDefault();
      if (k === KEY.left || k === KEY.right) {
        face = (face + (k === KEY.left ? -1 : 1) + FACES.length) % FACES.length;
        save('face', face);
        renderFace();
      } else closeStandby();
      return;
    }
    resetIdle();
    if (k === KEY.chUp || k === KEY.pgUp) return stepWallpaper(1);
    if (k === KEY.chDown || k === KEY.pgDown) return stepWallpaper(-1);
    if (k === KEY.red || k === KEY.c) return cc.hidden ? $('#ccBtn').onclick() : closeLayer();
    if (k === KEY.green || k === KEY.s) { closeLayer(); return openStandby(); }
    if (k === KEY.yellow || k === KEY.a) return openAmbient();
    if (k === KEY.blue || k === KEY.i) return topLayer() === ai ? closeLayer() : showAi();
    if (k === KEY.back || k === KEY.esc) {
      if (topLayer() === tonight && tn.mode !== 'genres') return tnMode('genres'); // Back from the heroes to the genres
      if (!closeLayer() && window.tizen) tizen.application.getCurrentApplication().exit();
      return;
    }
    var dir = { 37: [-1, 0], 38: [0, -1], 39: [1, 0], 40: [0, 1] }[k];
    if (!dir) return; // Enter clicks the focused button natively.
    e.preventDefault();
    var layer = topLayer();
    if (layer === tonight && (k === 38 || k === 40) && document.activeElement.parentNode === $('#tnWheel')) return tnStep(k === 40 ? 1 : -1);
    var buttons = [].filter.call((layer || document).querySelectorAll('button'), function (b) {
      return b.getClientRects().length && b.className !== 'off' && (layer || !b.closest('.sheet'));
    });
    function centre(b) {
      var r = b.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    }
    var current = buttons.indexOf(document.activeElement);
    if (current < 0) return (layer ? buttons[0] : nav.querySelector('button')).focus();
    var next = nearest(centre(buttons[current]), buttons.map(centre), dir[0], dir[1]);
    if (next >= 0) {
      buttons[next].focus();
      buttons[next].scrollIntoView({ block: 'nearest' });
    }
  }

  // A flip card: the old top half falls away and the new bottom half drops into place.
  function flipTo(card, v) {
    if (card.v === v) return;
    if (!card.firstChild) card.innerHTML = '<span class="h up"><b></b></span><span class="h dn"><b></b></span>' +
      '<span class="h up leaf"><b></b></span><span class="h dn leaf2"><b></b></span>';
    var b = card.querySelectorAll('b'), old = card.v;
    card.v = v;
    if (old === undefined || reduced) { b[0].textContent = b[1].textContent = b[2].textContent = b[3].textContent = v; return; }
    b[0].textContent = b[3].textContent = v;
    b[1].textContent = b[2].textContent = old;
    card.classList.remove('go');
    void card.offsetWidth;
    card.classList.add('go');
    clearTimeout(card.timer);
    card.timer = setTimeout(function () { b[1].textContent = b[2].textContent = v; card.classList.remove('go'); }, 700);
  }

  function tick() {
    var now = new Date(), h = now.getHours();
    $('#time').innerHTML = clock(now).replace(':', '<i>:</i>') + '<small>' + (h < 12 ? 'AM' : 'PM') + '</small>';
    var date = now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
    $('#greet').textContent = festFx.fest ? festFx.fest.greeting : greeting(h);
    $('#cDate').textContent = now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }).toUpperCase();
    var left = Math.round((new Date(now.getFullYear() + 1, 0, 1) - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5);
    $('#cSub').textContent = left === 1 ? 'Last day of ' + now.getFullYear() : left + ' days left in ' + now.getFullYear();
    if (now.getSeconds() % 10 === 0) { noteAt++; renderNotes(); }
    $('#hGreet').textContent = festFx.fest ? festFx.fest.greeting : greeting(h);
    if (now.getSeconds() === 0) { renderRace(); if (h === 0 && now.getMinutes() === 0) startFestival(); }
    flipTo($('#fcH'), String(h % 12 || 12));
    flipTo($('#fcM'), two(now.getMinutes()));
    $('#hAm').className = h < 12 ? 'on' : '';
    $('#hPm').className = h < 12 ? '' : 'on';
    $('#hTime').setAttribute('aria-label', clock(now) + (h < 12 ? ' AM' : ' PM'));
    $('#hDate').textContent = date;
    renderProgress();
    mirrorHome();
    checkAlarms();
    if (now.getSeconds() === 0 && weather) renderSun();
    if (!ambient.hidden) {
      renderAmbient();
      if (now.getSeconds() === 0) amDrift();
    }
    if (!standby.hidden) {
      renderFace();
      if (now.getSeconds() === 0) drift();
    }
  }
  setInterval(tick, 1000);
  tick();

  // Laptop preview: read a folder listing, so newly added files show after a refresh. The TV uses list.js.
  function listFolder(dir, exts) {
    return fetch(dir + '/').then(function (r) { return r.text(); }).then(function (html) {
      var found = html.match(new RegExp('href="[^"]+\\.(' + exts + ')"', 'gi')) || [];
      return found.map(function (h) { return dir + '/' + decodeURIComponent(h.slice(6, -1)); });
    }).catch(function () { return []; });
  }
  if (window.tizen) {
    ['ChannelUp', 'ChannelDown', 'ColorF0Red', 'ColorF1Green', 'ColorF2Yellow', 'ColorF3Blue', 'MediaPlayPause', 'MediaPlay', 'MediaPause',
     'MediaTrackNext', 'MediaTrackPrevious', 'MediaFastForward', 'MediaRewind'].forEach(function (key) {
      try { tizen.tvinputdevice.registerKey(key); } catch (e) {}
    });
    startWallpapers();
    startMusic();
  } else {
    listFolder('wallpapers', 'jpe?g|png|webp|svg').then(function (list) { if (list.length) WALLPAPERS = list; startWallpapers(); });
    listFolder('music', 'mp3|m4a|aac|ogg|wav|flac').then(function (list) { if (list.length) MUSIC = list; startMusic(); });
  }
  startRemote();

  renderNotes();
  startFestival();
  loadRace();
  loadNews();
  setInterval(function () { loadRace(); loadNews(); }, 30 * 60 * 1000);
  loadWeather();
  setInterval(loadWeather, 30 * 60 * 1000);
  resetIdle();

  if (!window.tizen) return render();
  tizen.application.getAppsInfo(
    function (list) { installed = list; render(); },
    function (e) { render(); fail('Could not read the app list: ' + e.message); });
}

if (typeof module !== 'undefined') {
  module.exports = { pickApps: pickApps, addRecent: addRecent, nearest: nearest, weatherInfo: weatherInfo,
                     seasonFor: seasonFor, themeClass: themeClass, monthGrid: monthGrid, greeting: greeting,
                     minutesOf: minutesOf, duration: duration, aqiLabel: aqiLabel, trackInfo: trackInfo, aiCommand: aiCommand,
                     reminderAt: reminderAt, countdown: countdown, heroApp: heroApp,
                     festivalOn: festivalOn, untilText: untilText, raceWeekend: raceWeekend, FESTIVALS: FESTIVALS,
                     agendaItems: agendaItems, sparkPath: sparkPath, sunPath: sunPath, sunlit: sunlit, WORLD_MAP: WORLD_MAP };
} else start();
