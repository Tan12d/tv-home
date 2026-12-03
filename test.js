const assert = require('assert');
const m = require('./app/main.js');

const apps = m.pickApps([{ name: 'YouTube Kids', id: 'kids' }, { name: 'YouTube', id: 'yt' }, { name: 'JioHotstar', id: 'hs' }]);
assert.deepStrictEqual(apps.map(a => a.id), ['yt', 'hs']);
assert.strictEqual(m.pickApps([{ name: 'YouTube', id: 'yt' }, { name: 'TizenTube', id: 'tt' }])[0].id, 'tt');
assert.strictEqual(m.pickApps(null).length, 8);

const recent = m.addRecent([{ label: 'a' }, { label: 'b' }], { label: 'b' });
assert.deepStrictEqual(recent.map(r => r.label), ['b', 'a']);
assert.strictEqual(m.addRecent(recent, { label: 'c' }).length, 2);

const boxes = [{ x: 0, y: 100 }, { x: 100, y: 100 }, { x: 200, y: 100 }, { x: 0, y: 0 }];
assert.strictEqual(m.nearest(boxes[0], boxes, 1, 0), 1);
assert.strictEqual(m.nearest(boxes[0], boxes, 0, -1), 3);
assert.strictEqual(m.nearest(boxes[0], boxes, -1, 0), -1);

assert.deepStrictEqual(m.weatherInfo(0, 0), ['Clear', 'moon', null]);
assert.strictEqual(m.weatherInfo(45, 1)[2], 'fog');
assert.strictEqual(m.weatherInfo(95, 1)[2], 'storm');

assert.strictEqual(m.seasonFor(11), 'winter');
assert.strictEqual(m.seasonFor(6), 'monsoon');
assert.strictEqual(m.themeClass('Off', 3), '');
assert.strictEqual(m.themeClass('Seasonal', 0), 'theme-winter');
assert.strictEqual(m.themeClass('Cinema', 0), 'theme-cinema');

// December 2026 starts on a Tuesday; Monday 30 November leads the grid.
const dec = m.monthGrid(2026, 11);
assert.deepStrictEqual(dec[0][0], { day: 30, inMonth: false });
assert.deepStrictEqual(dec[0][1], { day: 1, inMonth: true });
assert.strictEqual(dec.length, 5);
assert.strictEqual(m.greeting(1), 'Good night');
assert.strictEqual(m.greeting(9), 'Good morning');
assert.strictEqual(m.greeting(13), 'Good afternoon');
assert.strictEqual(m.greeting(19), 'Good evening');
assert.strictEqual(m.minutesOf('2026-12-03T06:05'), 365);
assert.strictEqual(m.duration(1061 - 365), '11h 36m');
assert.strictEqual(m.aqiLabel(29), 'Good');
assert.strictEqual(m.aqiLabel(160), 'Unhealthy');
assert.deepStrictEqual(m.trackInfo('music/Arijit Singh - Kesariya.mp3'), { artist: 'Arijit Singh', title: 'Kesariya' });
assert.deepStrictEqual(m.trackInfo('music/lofi.mp3'), { artist: 'Unknown artist', title: 'lofi' });
assert.deepStrictEqual(m.aiCommand({ name: 'open_app', input: { app: 'Netflix' } }, false), { cmd: 'open', label: 'Netflix' });
assert.deepStrictEqual(m.aiCommand({ name: 'control_music', input: { action: 'play' } }, false), { cmd: 'music', action: 'toggle' });
assert.strictEqual(m.aiCommand({ name: 'control_music', input: { action: 'play' } }, true), null);
assert.strictEqual(m.aiCommand({ name: 'control_music', input: { action: 'pause' } }, false), null);
assert.deepStrictEqual(m.aiCommand({ name: 'control_music', input: { action: 'previous' } }, true), { cmd: 'music', action: 'prev' });
assert.deepStrictEqual(m.aiCommand({ name: 'switch_profile', input: { profile: 2 } }, false), { cmd: 'profile', i: 1 });
assert.deepStrictEqual(m.aiCommand({ name: 'change_wallpaper', input: { direction: 'previous' } }, false), { cmd: 'wallpaper', step: -1 });
assert.strictEqual(m.aiCommand({ name: 'unknown_tool', input: {} }, false), null);
const noon = new Date(2026, 11, 3, 12, 0).getTime();
assert.strictEqual(m.reminderAt('18:30', noon), new Date(2026, 11, 3, 18, 30).getTime());
assert.strictEqual(m.reminderAt('07:00', noon), new Date(2026, 11, 4, 7, 0).getTime()); // already passed today
assert.strictEqual(m.countdown(65000), '1:05');
assert.strictEqual(m.countdown(3723000), '1:02:03');
assert.strictEqual(m.countdown(-5), '0:00');
assert.deepStrictEqual(m.aiCommand({ name: 'set_timer', input: { minutes: 5, label: 'Pasta' } }, false), { cmd: 'timer', minutes: 5, label: 'Pasta' });
assert.deepStrictEqual(m.aiCommand({ name: 'set_volume', input: { action: 'set', level: 20 } }, false), { cmd: 'volume', action: 'set', level: 20 });
assert.strictEqual(m.heroApp('DN'), 'Hotstar');
assert.strictEqual(m.heroApp(''), null);
assert.strictEqual(m.festivalOn('2026-11-08', m.FESTIVALS).name, 'Diwali');
assert.strictEqual(m.festivalOn('2026-12-03', m.FESTIVALS), null);
assert.strictEqual(m.untilText(90 * 60000), '1h 30m');
assert.strictEqual(m.untilText((2 * 1440 + 4 * 60) * 60000), '2d 4h');
const abuDhabi = { raceName: 'Abu Dhabi Grand Prix', round: '23', date: '2026-12-06', time: '13:00:00Z',
  FirstPractice: { date: '2026-12-04', time: '09:30:00Z' }, SecondPractice: { date: '2026-12-04', time: '13:00:00Z' },
  ThirdPractice: { date: '2026-12-05', time: '10:30:00Z' }, Qualifying: { date: '2026-12-05', time: '14:00:00Z' } };
const w = m.raceWeekend(abuDhabi, Date.parse('2026-12-05T13:00:00Z'));
assert.strictEqual(w.sessions[0].status, 'done');
assert.strictEqual(w.next.name, 'QUALI');
assert.strictEqual(m.raceWeekend(abuDhabi, Date.parse('2026-12-05T14:30:00Z')).live.name, 'QUALI');
assert.strictEqual(m.raceWeekend(abuDhabi, Date.parse('2026-11-20T10:00:00Z')), null);
assert.strictEqual(m.raceWeekend(abuDhabi, Date.parse('2026-12-06T18:00:00Z')), null);
const ag = m.agendaItems(Date.parse('2026-12-04T11:00:00Z'), [{ kind: 'Reminder', label: 'Call mum', at: Date.parse('2026-12-04T12:00:00Z') }],
  abuDhabi, m.FESTIVALS);
assert.strictEqual(ag[0].title, 'Call mum');
assert.strictEqual(ag[1].title, 'Practice 2');
assert.ok(ag.some(function (i) { return i.title === 'Christmas'; }));
assert.ok(!ag.some(function (i) { return i.title === 'Practice 1' || i.title === 'Diwali'; }));
assert.strictEqual(m.agendaItems(Date.parse('2026-12-04T13:30:00Z'), [], abuDhabi, [])[0].live, true);
assert.strictEqual(m.sparkPath([3], 'g', '#fff'), '');
assert.ok(m.sparkPath([1, null, 4], 'g', '#fff').indexOf('M0.0 27.0 L100.0 5.0') > 0);
assert.ok(m.sunPath(.5).indexOf('cx="215.0" cy="28.0"') > 0);
assert.strictEqual(m.sunPath(.3, true).indexOf('sunG)"'), -1);
assert.ok(m.sunPath(.3, true).indexOf('#eef0ff') > 0);
// World clock: noon UTC lights Greenwich, not the far side; in December the Arctic is dark and the Antarctic lit
var utcNoon = Date.UTC(2026, 11, 21, 12);
assert.ok(m.sunlit(0, 0, utcNoon) && !m.sunlit(0, 180, utcNoon));
assert.ok(!m.sunlit(80, 0, utcNoon) && m.sunlit(-80, 0, utcNoon));
assert.ok(m.sunlit(19.1, 72.9, Date.UTC(2026, 11, 3, 7)) && !m.sunlit(19.1, 72.9, Date.UTC(2026, 11, 3, 19))); // Mumbai around noon and midnight
assert.ok(m.WORLD_MAP.length === 20 && m.WORLD_MAP.every(function (r) { return r.length === 64; }));
console.log('ok');
