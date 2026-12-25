window.Pantamnan = window.Pantamnan || {};

(function () {
  function start() {
    window.Pantamnan.loadSiteData().then(function () {
      if (window.Pantamnan.mountLayout) window.Pantamnan.mountLayout();
      if (window.Pantamnan.mountGallery) window.Pantamnan.mountGallery();
      if (window.Pantamnan.mountInquiry) window.Pantamnan.mountInquiry();
      if (window.Pantamnan.mountMap) window.Pantamnan.mountMap();
      document.dispatchEvent(new CustomEvent("pantamnan:ready"));
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
