// Mock data for local development only (never shipped as the real data).
// Try a scenario by URL, e.g. http://localhost:5186/?code=500&night=1&unit=F&days=3
//   code=200|300|500|600|700|800|801|804|900 (current weather code; the forecast cycles through other codes)   night=1
//   days=0..7 (the forecast has 5 days by default; the template shows at most 5)   unit=C|F   windunit=kmh|ms   wind=<m/s>|none
//   theme=dark|light|custom   bg=<css color> primary=<css color> text=<css color> (with theme=custom)   solid=1 (weather_background=solid)   photo=1 (background photo)
//   fx=off (glass_effect=off)   city=<long name>   none=1 (no data)   outdated=1|nodata   humidity=none   sun=none   nologo=1  logo=broken   logourl=   showlogo=0
//   details=0 desc=0 minmax=0 showcity=0   debug=1   locale=pt_br
var query = {};
(typeof location !== 'undefined' ? location.search.replace(/^\?/, '') : '').split('&').forEach(function (pair) {
  if (pair) {
    var kv = pair.split('=');
    query[decodeURIComponent(kv[0])] = decodeURIComponent((kv[1] || '').replace(/\+/g, ' '));
  }
});
function q(name, fallback) {
  return query[name] === undefined ? fallback : query[name];
}
function flag(name, fallback) {
  return q(name, fallback ? '1' : '0') === '1' ? 'true' : 'false';
}

var dsplay_config = {
  locale: q('locale', 'pt_br'),
  osVersion: 23,
  appVersion: 40100,
  platform: 'ANDROID',
};

var codes = [500, 801, 800, 804, 300, 600, 700];
var night = q('night', '0') === '1';
var windValue = q('wind', '4.58');
var count = Number(q('days', 5));

// The unit is chosen in the media: the platform sends the values already in it, plus which unit it is (unit=C|F here).
var unit = String(q('unit', 'C')).toUpperCase().charAt(0) === 'F' ? 'F' : 'C';
function inUnit(c) { return unit === 'F' ? Math.round(c * 9 / 5 + 32) : c; }

var forecast = [];
for (var i = 0; i < count; i += 1) {
  var date = new Date(2026, 10, 15 + i);
  forecast.push({
    code: codes[i % codes.length],
    description: 'forecast ' + i,
    date: date.getFullYear() + '-' + ('0' + (date.getMonth() + 1)).slice(-2) + '-' + ('0' + date.getDate()).slice(-2),
    min: 12 + i,
    max: 27 - i,
  });
}

var current = {
  code: Number(q('code', 800)),
  description: 'Condition from the service',
  humidity: q('humidity', '78') === 'none' ? undefined : 78,
  wind: windValue === 'none' ? undefined : Number(windValue),
  date: '2026-11-15',
  temp: 23,
  min: 12,
  max: 27,
  sunrise: q('sun', '') === 'none' ? undefined : (night ? '00:01' : '00:00'),
  sunset: q('sun', '') === 'none' ? undefined : (night ? '00:02' : '23:59'),
};

var dsplay_media = {
  duration: 30000,
  result: q('none', '0') === '1' ? undefined : {
    validity: q('outdated', '') === '1' ? '2026-11-14T10:00:00.000Z' : '2999-01-01T00:00:00.000Z',
    showOutdated: q('outdated', '') !== 'nodata',
    data: {
      lang: 'pt',
      weather: {
        city: q('city', 'São Paulo'),
        country: 'BR',
        current: current,
        forecast: forecast,
        display: {
          unit: unit,
          current: { temp: inUnit(23), min: inUnit(12), max: inUnit(27) },
          forecast: forecast.map(function (f) { return { code: f.code, date: f.date, min: inUnit(f.min), max: inUnit(f.max) }; }),
        },
      },
    },
  },
};

var dsplay_template = {
  wind_unit: q('windunit', 'kmh'),
  show_city: flag('showcity', true),
  show_description: flag('desc', true),
  show_min_max: flag('minmax', true),
  show_details: flag('details', true),
  theme: q('theme', 'dark'),
  weather_background: q('solid', '') === '1' ? 'solid' : 'auto',
  // photo=1: free photos of clouds and sky (Unsplash) behind the glass; landscape and portrait
  background_image: q('photo', '') === '1' ? 'https://images.unsplash.com/photo-1419833173245-f59e1b93f9ee?w=1920&q=75' : '',
  background_image_portrait: q('photo', '') === '1' ? 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=1080&q=75' : '',
  glass_effect: q('fx', 'auto'),
  // the logo is optional: an example one (a public image) by default; ?nologo=1 sends none, ?logo=broken a failing one, ?logourl=<url>
  logo: q('logo', '') === 'broken' ? 'https://example.invalid/missing-logo.png' : '',
  logo_url: q('logourl', '') === 'bad' ? 'javascript:alert(1)' : q('logourl', q('nologo', '') === '1' ? '' : 'https://placehold.co/480x160/ffffff/1f5fa3/png?text=Your+logo'),
  show_logo: q('showlogo', '1') === '0' ? 'false' : 'true',
  debug: flag('debug', false),
};
if (q('bg', '')) {
  dsplay_template.background_color = q('bg', '');
}
if (q('primary', '')) {
  dsplay_template.color_primary = q('primary', '');
}
if (q('text', '')) {
  dsplay_template.color_text = q('text', '');
}
