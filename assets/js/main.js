(function () {
  "use strict";
  document.documentElement.classList.add("js");

  /* ---------- Live region for short announcements ---------- */
  var status = document.getElementById("status");
  function announce(msg) {
    if (!status) return;
    status.textContent = "";
    setTimeout(function () { status.textContent = msg; }, 50);
  }

  /* ---------- Mobile navigation ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
    }
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
  }

  /* ---------- Email ----------
     The address isn't in the HTML or in the page after it loads.
     It's stored as shifted, reversed character codes and only put together
     at the moment someone presses "Copy email" or copies the text by hand. */
  var EMAIL_CODES = [116, 118, 106, 53, 115, 112, 104, 116, 110, 71, 117, 118, 121, 124, 105, 104, 115, 108, 110, 117, 104];
  function buildEmail() {
    return EMAIL_CODES.slice().reverse().map(function (n) { return String.fromCharCode(n - 7); }).join("");
  }

  function copyText(text, onDone) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(onDone, fallback);
    } else {
      fallback();
    }
    function fallback() {
      var t = document.createElement("textarea");
      t.value = text;
      t.setAttribute("readonly", "");
      t.style.position = "fixed";
      t.style.opacity = "0";
      document.body.appendChild(t);
      t.select();
      try { document.execCommand("copy"); onDone(); } catch (err) { announce("Could not copy the email address"); }
      document.body.removeChild(t);
    }
  }

  document.querySelectorAll("[data-email]").forEach(function (box) {
    // Copying the "[at] [dot]" text by hand also gives a real address
    box.addEventListener("copy", function (e) {
      if (!e.clipboardData) return;
      e.clipboardData.setData("text/plain", buildEmail());
      e.preventDefault();
      announce("Email address copied to the clipboard");
    });

    var btn = box.querySelector("button");
    if (!btn) return;
    btn.hidden = false;
    btn.addEventListener("click", function () {
      copyText(buildEmail(), function () {
        var original = btn.textContent;
        btn.textContent = "Copied!";
        announce("Email address copied to the clipboard");
        setTimeout(function () { btn.textContent = original; }, 2000);
      });
    });
  });

  /* ---------- Work page filters ---------- */
  var filters = document.querySelector(".filters");
  if (filters) {
    filters.hidden = false;
    var buttons = filters.querySelectorAll("button");
    var items = document.querySelectorAll("[data-tags]");
    filters.addEventListener("click", function (e) {
      var btn = e.target.closest("button");
      if (!btn) return;
      var f = btn.getAttribute("data-filter");
      buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
      var shown = 0;
      items.forEach(function (item) {
        var match = f === "all" || item.getAttribute("data-tags").split(" ").indexOf(f) > -1;
        item.hidden = !match;
        if (match) shown++;
      });
      announce(shown + (shown === 1 ? " project" : " projects") + " shown");
    });
  }

  // A square can't take its side from the text beside it in pure CSS, so the head's height sets it.
  var split = document.querySelector(".hero-split--portrait");
  var head = split && split.querySelector(".hero-split__head");
  if (head && "ResizeObserver" in window) {
    new ResizeObserver(function () {
      split.style.setProperty("--portrait", head.offsetHeight + "px");
    }).observe(head);
  }
})();
