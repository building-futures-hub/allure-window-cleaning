/* Contact dock: welcome bubble (computers, once per visit), smooth jumps to on-page sections,
   and click tracking to GA4/GTM when analytics are on the page. */
(function () {
  var dock = document.querySelector("[data-cd-dock]");
  if (!dock) return;
  document.body.classList.add("has-cd-dock");

  var desktop = window.matchMedia("(min-width: 900px)");
  var bubble = dock.querySelector("[data-cd-bubble]");
  var KEY = "cdDockBubbleDismissed";
  function dismissed() { try { return sessionStorage.getItem(KEY) === "1"; } catch (e) { return false; } }
  function hideBubble(remember) {
    if (!bubble) return;
    bubble.hidden = true;
    if (remember) { try { sessionStorage.setItem(KEY, "1"); } catch (e) {} }
  }
  if (bubble && desktop.matches && !dismissed()) setTimeout(function () { bubble.hidden = false; }, 2500);
  var closeBtn = dock.querySelector("[data-cd-bubble-close]");
  if (closeBtn) closeBtn.addEventListener("click", function () { hideBubble(true); });

  function track(name) {
    try {
      if (typeof window.gtag === "function") window.gtag("event", name, { event_category: "contact_dock" });
      else if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event: name, event_category: "contact_dock" });
    } catch (e) {}
  }
  dock.addEventListener("click", function (e) {
    var el = e.target.closest("[data-cd-track]");
    if (!el) return;
    track(el.getAttribute("data-cd-track"));
    hideBubble(true);
    var href = el.getAttribute("href") || "";
    if (href.charAt(0) === "#") {
      var target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", href);
        if (href === "#contact") {
          var first = document.querySelector("#qForm input, #qForm select");
          if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, 600);
        }
      }
    }
  });
})();
