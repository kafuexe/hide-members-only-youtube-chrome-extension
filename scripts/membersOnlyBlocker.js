const tags = [
  "YTD-RICH-ITEM-RENDERER",
  "YTD-VIDEO-RENDERER",
  "YTD-COMPACT-VIDEO-RENDERER",
  "YT-LOCKUP-VIEW-MODEL",
];

function removeMembersOnly() {
  const cards = document.querySelectorAll(
    "ytd-rich-item-renderer, ytd-video-renderer, ytd-compact-video-renderer, yt-lockup-view-model",
  );

  for (const el of cards) {
    // Ensure el is an Element and has innerText
    if (!(el instanceof Element)) continue;
    const text = el.innerText || "";
    if (text.includes("Members only")) {
      let node = el;
      while (node) {
        if (tags.includes(node.nodeName)) {
          YouTubeBlockerUtils.log(
            "Members Only Blocker",
            "Removed:",
            node.nodeName,
          );
          node.remove();
          break;
        }
        node = node.parentNode;
      }
    }
  }
}

YouTubeBlocker.registerBlocker("members", removeMembersOnly);
