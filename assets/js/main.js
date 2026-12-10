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
      var header = toggle.closest(".site-header");
      if (header) header.classList.toggle("nav-open", open);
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

  /* ---------- Looping screen recordings ----------
     Pause them for people who ask for less motion; tapping toggles play. */
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll(".gallery__video").forEach(function (v) {
    // Only download and play the video once it scrolls into view, and pause it when it leaves
    if (!reduce && "IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
          else v.pause();
        });
      }, { threshold: 0.25 }).observe(v);
    }
    function toggle() { if (v.paused) v.play(); else v.pause(); }
    v.addEventListener("click", toggle);
    v.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
    });
  });

  // A square can't take its side from the text beside it in pure CSS, so the head's height sets it.
  var split = document.querySelector(".hero-split--portrait");
  var head = split && split.querySelector(".hero-split__head");
  if (head && "ResizeObserver" in window) {
    new ResizeObserver(function () {
      split.style.setProperty("--portrait", head.offsetHeight + "px");
    }).observe(head);
  }
})();
