// Mock data for local development. Scenarios by URL, e.g. http://localhost:5304/?code=500&night=1&unit=F&days=5&locale=en_US
//   code=800|801|804|500|600|700|300|200|900   night=1   unit=C|F (the media's unit)   days=0..5   empty=1 (no media.result)   locale=pt_BR|en_US|es_ES...
//   old=1: an older answer (no weather.display: Celsius, three days, UTC sun times)
(function () {
  var query = {};
  window.location.search.replace(/^\?/, '').split('&').forEach(function (pair) {
    if (pair) {
      var kv = pair.split('=');
      query[decodeURIComponent(kv[0])] = decodeURIComponent((kv[1] || '').replace(/\+/g, ' '));
    }
  });

  function pad(n) { return n < 10 ? '0' + n : String(n); }
  function ymd(date) { return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate()); }

  // The unit is chosen in the media: the platform sends the values already in it, plus which unit it is (unit=C|F here).
  var unit = String(query.unit || 'C').toUpperCase().charAt(0) === 'F' ? 'F' : 'C';
  function inUnit(celsius) { return unit === 'F' ? Math.round(celsius * 9 / 5 + 32) : celsius; }

  var code = Number(query.code || 801);
  var night = query.night === '1';
  var days = query.days === undefined ? 5 : Number(query.days);
  var codes = [803, 500, 800, 600, 804];
  var forecast = [];
  for (var i = 0; i < days; i += 1) {
    var d = new Date();
    d.setDate(d.getDate() + i + 1);
    forecast.push({ code: codes[i % codes.length], description: 'forecast', date: ymd(d), min: 12 + i, max: 27 + i * 2 - (i % 2) * 3 });
  }
  // the first answer ever sent had three days; `display` has up to five
  var legacyForecast = forecast.slice(0, 3);

  var sunrise = night ? '23:58' : '00:01';
  var sunset = night ? '23:59' : '23:57';
  var weather = {
    city: query.city || 'Auerbach in der Oberpfalz',
    country: 'DE',
    timezone: 'Europe/Berlin',
    current: {
      code: code,
      description: 'Few clouds',
      icon: 'c02',
      humidity: 78,
      wind: 4.58,
      date: ymd(new Date()),
      value: 23,
      temp: 23,
      min: 12,
      max: 27,
      sunrise: sunrise,
      sunset: sunset,
    },
    forecast: legacyForecast,
  };
  if (query.old !== '1') {
    weather.display = {
      unit: unit,
      current: { temp: inUnit(23), min: inUnit(12), max: inUnit(27), sunrise: '06:18', sunset: '17:02' },
      forecast: forecast.map(function (f) { return { code: f.code, date: f.date, min: inUnit(f.min), max: inUnit(f.max) }; }),
    };
  }

  window.dsplay_config = { locale: query.locale || 'pt_BR', osVersion: 23, appVersion: 99 };
  window.dsplay_media = {
    duration: 30000,
    result: query.empty === '1' ? undefined : {
      validity: new Date(Date.now() + 3600000).toISOString(),
      showOutdated: true,
      data: { lang: 'pt', weather: weather },
    },
  };
  window.dsplay_template = {};
}());
