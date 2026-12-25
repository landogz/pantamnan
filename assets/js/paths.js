window.Pantamnan = window.Pantamnan || {};

window.Pantamnan.inPages = function inPages() {
  return /\/pages\//.test(window.location.pathname);
};

window.Pantamnan.asset = function asset(path) {
  return (window.Pantamnan.inPages() ? "../" : "") + path;
};

window.Pantamnan.page = function page(path) {
  if (path === "index.html") {
    return window.Pantamnan.inPages() ? "../index.html" : "index.html";
  }
  return window.Pantamnan.inPages() ? path.replace("pages/", "") : path;
};
