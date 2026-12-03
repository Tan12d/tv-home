// Tiny Supabase Realtime "broadcast" client shared by the TV app and the phone remote.
// Messages only pass through; nothing is stored. Anyone with the room code can join, so the code is long and random.
var RELAY_URL = 'wss://nbysaadvkviuaakpizaf.supabase.co/realtime/v1/websocket';
var RELAY_KEY = 'sb_publishable_fWzvyKX3qeRZLMU4YZsgIQ_Tkj_Um1N'; // public key, safe to ship

function connectRelay(room, onMessage, onStatus) {
  var topic = 'realtime:tv-' + room, ws = null, ref = 0, beat = null, retry = 1000, closed = false;
  onStatus = onStatus || function () {};

  function push(event, payload, t) {
    if (ws && ws.readyState === 1) {
      ws.send(JSON.stringify({ topic: t || topic, event: event, payload: payload, ref: String(++ref), join_ref: '1' }));
      return true;
    }
    return false;
  }

  function open() {
    ws = new WebSocket(RELAY_URL + '?apikey=' + RELAY_KEY + '&vsn=1.0.0');
    ws.onopen = function () {
      retry = 1000;
      push('phx_join', { config: { broadcast: { self: false }, presence: { key: '' }, private: false } });
      beat = setInterval(function () { push('heartbeat', {}, 'phoenix'); }, 25000);
    };
    ws.onmessage = function (e) {
      var m = JSON.parse(e.data);
      if (m.event === 'phx_reply' && m.topic === topic && m.payload.status === 'ok' && m.ref === '1') onStatus('online');
      if (m.event === 'phx_reply' && m.payload.status === 'error') onStatus('error');
      if (m.event === 'broadcast' && m.payload && m.payload.payload) onMessage(m.payload.payload);
    };
    ws.onclose = function () {
      clearInterval(beat);
      ref = 0;
      onStatus('offline');
      if (!closed) setTimeout(open, retry = Math.min(retry * 2, 30000));
    };
  }
  open();

  return {
    send: function (data) { return push('broadcast', { type: 'broadcast', event: 'msg', payload: data }); },
    close: function () { closed = true; if (ws) ws.close(); }
  };
}

function randomRoom() {
  var chars = 'abcdefghjkmnpqrstuvwxyz23456789', out = '', bytes = new Uint8Array(12);
  crypto.getRandomValues(bytes);
  for (var i = 0; i < bytes.length; i++) out += chars[bytes[i] % chars.length];
  return out;
}

if (typeof module !== 'undefined') module.exports = { connectRelay: connectRelay, randomRoom: randomRoom };
