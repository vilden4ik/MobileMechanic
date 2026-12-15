(function () {
  const config = document.currentScript?.dataset.tawkChatUrl?.trim();
  const fallback = document.querySelector(".support-chat");
  if (!config || !fallback || window.Tawk_API) return;

  // Only accept a tawk.to Direct Chat Link, never arbitrary script URLs.
  const ids = /^https:\/\/tawk\.to\/chat\/([a-f0-9]{24})\/([a-z0-9_-]+)\/?$/i.exec(config);
  if (!ids) return;

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://embed.tawk.to/" + ids[1] + "/" + ids[2];
  script.crossOrigin = "anonymous";
  window.Tawk_LoadStart = new Date();
  window.Tawk_API = {
    onLoad() {
      fallback.hidden = true;
    }
  };
  script.addEventListener("error", function () {
    fallback.hidden = false;
  }, { once: true });
  document.head.appendChild(script);
})();
