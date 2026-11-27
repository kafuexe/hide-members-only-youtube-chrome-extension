(() => {
  const blockerConfigs = {
    members: {
      storageKey: "membersBlockEnabled",
      toggleId: "members-toggle",
      label: "Members Only Blocker",
    },
    playables: {
      storageKey: "playablesBlockEnabled",
      toggleId: "playables-toggle",
      label: "Playables Blocker",
    },
  };

  let reloadScheduled = false;

  function reportStorageError(operation) {
    if (!chrome.runtime.lastError) return false;

    YouTubeBlockerUtils.logError(
      `Failed to ${operation}:`,
      chrome.runtime.lastError.message,
    );
    return true;
  }

  function registerBlocker(blockerId, removeMatches) {
    const config = blockerConfigs[blockerId];
    if (!config) {
      throw new Error(`Unknown blocker: ${blockerId}`);
    }

    let observer;
    let isEnabled = false;

    function setEnabled(enabled, reloadWhenDisabled = true) {
      if (enabled === isEnabled) return;

      if (enabled) {
        isEnabled = true;
        removeMatches();
        observer = new MutationObserver(removeMatches);
        observer.observe(document.body, { childList: true, subtree: true });
        YouTubeBlockerUtils.log(config.label, "Blocking enabled");
        return;
      }

      observer?.disconnect();
      observer = undefined;
      isEnabled = false;
      YouTubeBlockerUtils.log(config.label, "Blocking disabled");

      if (reloadWhenDisabled && !reloadScheduled) {
        reloadScheduled = true;
        setTimeout(() => location.reload(), 0);
      }
    }

    chrome.storage.sync.get([config.storageKey], (result) => {
      if (reportStorageError("read blocker settings")) return;
      setEnabled(result[config.storageKey] ?? true, false);
    });

    chrome.storage.onChanged.addListener((changes, areaName) => {
      if (areaName !== "sync" || !changes[config.storageKey]) return;
      setEnabled(Boolean(changes[config.storageKey].newValue));
    });
  }

  function initializePopupToggles() {
    for (const config of Object.values(blockerConfigs)) {
      const toggle = document.getElementById(config.toggleId);
      if (!toggle) continue;

      chrome.storage.sync.get([config.storageKey], (result) => {
        if (reportStorageError("read popup settings")) return;
        toggle.checked = result[config.storageKey] ?? true;
      });

      toggle.addEventListener("change", () => {
        chrome.storage.sync.set(
          { [config.storageKey]: toggle.checked },
          () => reportStorageError("save popup settings"),
        );
      });
    }
  }

  window.YouTubeBlocker = {
    initializePopupToggles,
    registerBlocker,
  };
})();
