const TARGET_RESOLUTION = '1080P';

(function() {
  'use strict';

  function replaceResolution(body) {
    if (body.includes('play_web_Playback') && body.includes('"720P"')) {
      return body.replace(/"720P"/g, `"${TARGET_RESOLUTION}"`);
    }
    return body;
  }

  const originalFetch = window.fetch;
  window.fetch = function(...args) {
    let url;
    let options = {};

    if (args[0] instanceof Request) {
      url = args[0].url;
      options = {
        method: args[0].method,
        headers: args[0].headers,
        body: args[0].body,
        ...args[1]
      };
    } else {
      url = args[0];
      options = args[1] || {};
    }

    if (url && url.includes('play.tv2api.dk')) {
      if (options.body && typeof options.body === 'string') {
        console.log('[TV2 Quality Fix] Fetch intercepted (raw str):', url);
        options.body = replaceResolution(options.body);
      }
    }

    return originalFetch.apply(this, args);
  };
})();

