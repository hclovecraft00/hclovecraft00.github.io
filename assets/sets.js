/* hclovecraft00.github.io: the small bits of behaviour on top of the static pages.
   1. Carries the route you took (?via=archiving,creative) onto links into smaller sets and posts.
   2. Rewrites the breadcrumb to follow that route (the default one works without this).
   3. Closes the "want it normal?" menu on an outside click or Escape. */
(function () {
  var SETS = {"me": ["me", "/me/"], "writing": ["writing", "/writing/"], "poems": ["poems", "/poems/"], "archiving": ["archiving", "/archiving/"], "work": ["work", "/work/"], "reflections": ["reflections", "/reflections/"], "creative": ["creative practice", "/creative-practice/"], "civic": ["civic tools", "/civic-tools/"]};
  var body = document.body, page = body.getAttribute("data-page"), current = body.getAttribute("data-set");
  var via = (new URLSearchParams(location.search).get("via") || "").split(",")
    .filter(function (v) { return SETS[v] && v !== "me"; });

  // 1. carry the route
  if (page === "set" && current) {
    var next = via.concat([current]).join(",");
    document.querySelectorAll("[data-carry]").forEach(function (a) {
      var href = a.getAttribute("href");
      a.setAttribute("href", href.split("?")[0] + "?via=" + next);
    });
  }

  // 2. breadcrumb along the route
  var nav = document.querySelector(".crumbs");
  if (nav && via.length) {
    var last = nav.querySelector("[aria-current]");
    var lastText = last ? last.textContent : "";
    nav.textContent = "";
    var add = function (text, href) {
      if (nav.childNodes.length) {
        var sep = document.createElement("span"); sep.className = "sep"; sep.textContent = "›";
        nav.append(" ", sep, " ");
      }
      var el = document.createElement(href ? "a" : "span");
      if (href) el.href = href; else el.setAttribute("aria-current", "page");
      el.textContent = text; nav.append(el);
    };
    add("me", "/");
    via.forEach(function (id, i) { add(SETS[id][0], SETS[id][1] + (i ? "?via=" + via.slice(0, i).join(",") : "")); });
    add(lastText);
  }

  // looping videos: still, with controls, for people who ask for less motion
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll("video[autoplay]").forEach(function (v) { v.pause(); v.removeAttribute("autoplay"); v.controls = true; });
  }

  // 3. menu
  var menu = document.querySelector(".menu-wrap");
  if (menu) {
    document.addEventListener("click", function (e) { if (menu.open && !menu.contains(e.target)) menu.open = false; });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") menu.open = false; });
  }
})();
