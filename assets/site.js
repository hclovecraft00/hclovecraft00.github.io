/* hclovecraft00.github.io: open the menu right where it was asked for.
   The menu is a native popover (it opens, closes on outside click and on Escape without this
   script); this only places it under "normal dropdown" or under the homepage's "click here →". */
(function () {
  var menu = document.getElementById("menu");
  if (!menu || !("showPopover" in menu)) return;
  var last = null, W = 220, H = 252;
  document.querySelectorAll('[popovertarget="menu"]').forEach(function (b) {
    b.addEventListener("click", function () { last = b; });
  });
  menu.addEventListener("beforetoggle", function (e) {
    if (e.newState !== "open" || !last) return;
    var r = last.getBoundingClientRect();
    var left = last.classList.contains("corner") ? r.right - W : r.left;
    left = Math.max(8, Math.min(left, window.innerWidth - W - 8));
    var top = r.bottom + 8;
    if (top + H > window.innerHeight - 8) top = Math.max(8, r.top - H - 8);
    menu.style.left = left + "px";
    menu.style.top = top + "px";
  });
  // reduced motion: looping videos start still, with controls
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll("video[autoplay]").forEach(function (v) { v.pause(); v.removeAttribute("autoplay"); v.controls = true; });
  }
})();
