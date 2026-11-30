var dsplay_config = {
  // config parameters
  // `os` stays 'web-preview' so the CMS preview (which reads this object via
  // template-example-data.json) never claims to be an Android player.
  os: 'web-preview',
  locale: 'en_US',
  orientation: window.innerHeight < window.innerWidth ? 'landscape' : 'portrait',
  // Android SDK version
  osVersion: 23,
  // DSPLAY App version code
  appVersion: 31200,
};

var dsplay_media = {
  duration: 15000,
};

var dsplay_template = {
  // template parameters
  city: 'New York',
  hour_format: '12h',
  locale: 'en-US',
  timezone: 'America/New_York',
};
