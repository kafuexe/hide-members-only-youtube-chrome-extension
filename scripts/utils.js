(() => {
  function log(label, message, ...details) {
    console.log(`[YouTube ${label}] ${message}`, ...details);
  }

  function logError(message, ...details) {
    console.error(`[YouTube Blocker] ${message}`, ...details);
  }

  window.YouTubeBlockerUtils = {
    log,
    logError,
  };
})();
