function removePlayables() {
  const sections = document.querySelectorAll("ytd-rich-section-renderer");

  for (const section of sections) {
    const hasPlayablesTitle = (section.textContent ?? "").includes(
      "YouTube Playables",
    );
    const hasPlayablesLink = section.querySelector('a[href*="/playables"]');

    if (hasPlayablesTitle || hasPlayablesLink) {
      section.remove();
    }
  }
}

YouTubeBlocker.registerBlocker("playables", removePlayables);
