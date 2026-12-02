var dsplay_config = {
    // config parameters
    locale: 'pt_br',
    orientation: window.innerHeight < window.innerWidth ? 'landscape' : 'portrait',
    // Android SDK version
    osVersion: 19,
    // DSPLAY App version code
    appVersion: 99,
};

// The `tide/1` answer of the DSPLAY player gateway (the player puts it in `media.result`). Times are UTC; the screen shows the hour it is.
var dsplay_media = {
    duration: 30000,
    result: (function () {
        var day = Math.floor(Date.now() / 86400000) * 86400000;
        var iso = function (ms) { return new Date(ms).toISOString(); };
        var hours = [];
        for (var h = 0; h < 48; h += 1) hours.push(day + h * 3600000);
        return {
            schema: 'tide/1',
            generatedAt: iso(Date.now()),
            place: { lat: -8.3, lon: -35 },
            tides: [
                { time: iso(day + 3 * 3600000), height: 2.4, type: 'high' },
                { time: iso(day + 9 * 3600000), height: 0.3, type: 'low' },
                { time: iso(day + 15 * 3600000), height: 2.6, type: 'high' },
                { time: iso(day + 21 * 3600000), height: 0.2, type: 'low' },
                { time: iso(day + 27 * 3600000), height: 2.3, type: 'high' },
                { time: iso(day + 33 * 3600000), height: 0.4, type: 'low' },
            ],
            wind: hours.map(function (t, i) { return { time: iso(t), speedMs: 4 + (i % 5), directionDeg: (90 + i * 7) % 360 }; }),
            uv: hours.map(function (t, i) { var h = i % 24; return { time: iso(t), index: h > 6 && h < 18 ? Math.sin(((h - 6) / 12) * Math.PI) * 0.1 : 0 }; }),
            sources: [{ text: 'Stormglass', url: 'https://stormglass.io', license: null }],
        };
    }()),
};

var dsplay_template = {};
