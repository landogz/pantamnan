window.Pantamnan = window.Pantamnan || {};

window.Pantamnan.mountMap = function mountMap() {
  const frame = document.getElementById("resort-map");
  if (!frame || !window.Pantamnan.config) return;
  frame.src = window.Pantamnan.config.mapEmbed;
  const link = document.getElementById("resort-map-link");
  if (link) link.href = window.Pantamnan.config.mapLink;
};
