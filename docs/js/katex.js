(function () {
  "use strict";

  function renderMath() {
    if (typeof katex === "undefined") return;

    document.querySelectorAll(".arithmatex, .math.inline, .math.display").forEach(function (element) {
      if (element.querySelector(".katex")) return;

      var source = element.textContent.trim();
      var displayMode = source.startsWith("\\[") && source.endsWith("\\]");
      var inlineMode = source.startsWith("\\(") && source.endsWith("\\)");
      if (!displayMode && !inlineMode) return;

      katex.render(source.slice(2, -2), element, {
        displayMode: displayMode,
        throwOnError: false
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderMath);
  } else {
    renderMath();
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(renderMath);
  }
}());
    
