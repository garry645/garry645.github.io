// Day/night theme for every page. Load it in <head> (not deferred) so the theme is set before first paint.
// A saved choice wins; otherwise it's day from 7am to 7pm in Atlanta and night the rest of the time.
(function () {
  var root = document.documentElement;
  var KEY = "gh-theme";
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  var hour = +new Intl.DateTimeFormat("en-US", { hour: "numeric", hourCycle: "h23", timeZone: "America/New_York" }).format(new Date());
  root.dataset.theme = saved || (hour >= 7 && hour < 19 ? "day" : "night");

  // Installable app: register the service worker (see /sw.js).
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () { navigator.serviceWorker.register("/sw.js").catch(function () {}); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    // Add the header toggle on pages that don't have one in their markup.
    var toggle = document.querySelector(".theme-toggle");
    if (!toggle) {
      var holder = document.querySelector(".site-header .nav");
      if (!holder) {
        holder = document.createElement("nav");
        holder.className = "nav";
        holder.setAttribute("aria-label", "Theme");
        var wrap = document.querySelector(".site-header .wrap");
        if (!wrap) return;
        wrap.appendChild(holder);
      }
      toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "theme-toggle";
      toggle.setAttribute("aria-label", "Switch between day and night");
      toggle.innerHTML = '<span class="knob" aria-hidden="true"></span><span class="label"></span>';
      holder.appendChild(toggle);
    }
    var label = toggle.querySelector(".label");

    // Home page extras: the "by day / by night" buttons and the Atlanta clock line.
    var shifts = document.querySelectorAll(".shift");
    var clock = document.querySelector(".clock");
    var fmt = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: "America/New_York" });

    var themeMeta = document.querySelector('meta[name="theme-color"]');
    function render() {
      var t = root.dataset.theme;
      if (themeMeta) themeMeta.content = t === "day" ? "#f4f9ff" : "#0a1626";
      if (label) label.textContent = t;
      shifts.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.set === t)); });
      if (clock) {
        clock.innerHTML = "It’s <b>" + fmt.format(new Date()) + "</b> in Atlanta, so you’re on the <b>" + t +
          " shift</b>. Tap “by " + (t === "day" ? "night" : "day") + "” to switch.";
      }
    }
    function set(t) {
      root.dataset.theme = t;
      try { localStorage.setItem(KEY, t); } catch (e) {}
      render();
    }
    toggle.addEventListener("click", function () { set(root.dataset.theme === "day" ? "night" : "day"); });
    shifts.forEach(function (b) { b.addEventListener("click", function () { set(b.dataset.set); }); });
    render();
    if (clock) setInterval(render, 30000);
  });
})();
