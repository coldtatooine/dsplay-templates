// Dev server only: ?icon=fire&alert_message=Perigo&locale=en_US set the template variables (an empty value stays empty)
var query = {};
window.location.search.replace(/^\?/, '').split('&').forEach(function (pair) {
    if (pair) {
        var kv = pair.split('=');
        query[decodeURIComponent(kv[0])] = decodeURIComponent((kv[1] || '').replace(/\+/g, ' '));
    }
});

var dsplay_config = {
    // config parameters
    locale: query.locale || 'pt_br',
    orientation: window.innerHeight < window.innerWidth ? 'landscape' : 'portrait',
    // Android SDK version
    osVersion: 19,
    // DSPLAY App version code
    appVersion: 99,
};

var dsplay_media = {
    duration: 30000,

    // for json service based media
    result: { "validity": "2018-08-13T18:22:55.238Z", "showOutdated": true, "data": {} },

    // custom media parameters
    customMediaParam: "value",
};

var dsplay_template = {
    // template parameter
    icon: 'biological',
    alert_message: 'Atenção! Risco Biológico',
    
    // TIPOS DE ICONES
    // alkaline
    // biological
    // chemical
    // co2
    // cross
    // death
    // electrical
    // explosion
    // fire
    // frost
    // heat
    // magnetism
    // radiation
    // radio
    // warning

};

Object.keys(query).forEach(function (key) {
    if (key !== 'locale') {
        dsplay_template[key] = query[key];
    }
});
