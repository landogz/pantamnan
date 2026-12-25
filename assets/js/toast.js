window.Pantamnan = window.Pantamnan || {};

(function () {
  function ensureStack() {
    let stack = document.getElementById("toast-stack");
    if (!stack) {
      stack = document.createElement("div");
      stack.id = "toast-stack";
      stack.className = "toast-stack";
      stack.setAttribute("aria-live", "polite");
      stack.setAttribute("aria-atomic", "true");
      document.body.appendChild(stack);
    }
    return stack;
  }

  window.Pantamnan.toast = function toast(message, type) {
    const stack = ensureStack();
    const item = document.createElement("div");
    item.className = type === "error" ? "toast-error" : "toast-success";
    item.setAttribute("role", type === "error" ? "alert" : "status");
    item.textContent = message;
    stack.appendChild(item);
    window.setTimeout(function () {
      item.remove();
    }, 4200);
  };
})();
