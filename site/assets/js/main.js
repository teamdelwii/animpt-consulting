/* ANIMPT Consulting — small enhancements only.
   The site works without JavaScript; this adds the mobile menu and inline form messages. */
(function () {
  "use strict";

  /* Mobile menu */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    var label = toggle.querySelector(".nav-toggle-label");
    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
      if (label) label.textContent = open ? "Close" : "Menu";
    };
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });
    window.matchMedia("(min-width: 60.0625rem)").addEventListener("change", function (mq) {
      if (mq.matches) setOpen(false);
    });
  }

  /* Header hairline once the page is scrolled */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* Card carousel: previous / next buttons scroll the track by one card */
  document.querySelectorAll("[data-carousel]").forEach(function (btn) {
    var track = document.getElementById(btn.getAttribute("aria-controls"));
    if (!track) return;
    var dir = btn.getAttribute("data-carousel") === "next" ? 1 : -1;
    btn.addEventListener("click", function () {
      var card = track.firstElementChild;
      var step = card ? card.getBoundingClientRect().width + 16 : track.clientWidth;
      var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      track.scrollBy({ left: dir * step, behavior: reduce ? "auto" : "smooth" });
    });
  });
  document.querySelectorAll(".track").forEach(function (track) {
    var prev = document.querySelector("[data-carousel=prev][aria-controls=\"" + track.id + "\"]");
    var next = document.querySelector("[data-carousel=next][aria-controls=\"" + track.id + "\"]");
    var update = function () {
      var max = track.scrollWidth - track.clientWidth - 2;
      if (prev) prev.disabled = track.scrollLeft <= 2;
      if (next) next.disabled = track.scrollLeft >= max;
    };
    update();
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
  });

  /* Footer year */
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());

  /* Contact form (Web3Forms) */
  var form = document.getElementById("contact-form");
  if (!form) return;
  var status = document.getElementById("form-status");
  var button = form.querySelector(".btn-submit");
  var keyField = form.querySelector('input[name="access_key"]');

  var messages = {
    name: "Enter your name.",
    company: "Enter your company name.",
    email: "Enter a valid business email address, for example name@company.com.",
    message: "Tell us briefly what you would like to research."
  };

  var showStatus = function (text, kind) {
    status.textContent = text;
    status.className = "form-status" + (kind ? " is-" + kind : "");
  };

  var clearErrors = function () {
    form.querySelectorAll(".field-error").forEach(function (el) { el.remove(); });
    form.querySelectorAll("[aria-invalid]").forEach(function (el) {
      el.removeAttribute("aria-invalid");
      el.removeAttribute("aria-describedby");
    });
  };

  var markErrors = function () {
    var first = null;
    form.querySelectorAll("input[required], textarea[required], input[type=email]").forEach(function (field) {
      if (field.checkValidity()) return;
      var id = field.id + "-error";
      var msg = document.createElement("p");
      msg.className = "field-error";
      msg.id = id;
      msg.textContent = messages[field.name] || "Check this field.";
      field.setAttribute("aria-invalid", "true");
      field.setAttribute("aria-describedby", id);
      field.insertAdjacentElement("afterend", msg);
      if (!first) first = field;
    });
    return first;
  };

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    clearErrors();
    form.classList.add("was-validated");

    var firstInvalid = markErrors();
    if (firstInvalid) {
      showStatus("Some details are missing. Check the highlighted fields.", "error");
      firstInvalid.focus();
      return;
    }

    var key = keyField ? keyField.value.trim() : "";
    if (!key || key.indexOf("YOUR_") === 0) {
      showStatus("The enquiry form is not connected yet. Please email animeshshukla945@gmail.com or call +91 70072 88530 for now.", "error");
      return;
    }

    button.disabled = true;
    button.textContent = "Sending…";
    showStatus("", "");

    fetch(form.action, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(form)
    })
      .then(function (res) {
        return res.json().catch(function () { return { success: res.ok }; });
      })
      .then(function (data) {
        if (data && data.success) {
          form.reset();
          form.classList.remove("was-validated");
          showStatus("Thank you. Your enquiry has been sent, and we will reply by email.", "success");
        } else {
          showStatus("Your enquiry could not be sent. Please try again, or email us directly.", "error");
        }
      })
      .catch(function () {
        showStatus("Your enquiry could not be sent because of a connection problem. Please try again, or email us directly.", "error");
      })
      .then(function () {
        button.disabled = false;
        button.textContent = "Send enquiry";
      });
  });

  /* Clear a field's error as soon as it is corrected */
  form.addEventListener("input", function (e) {
    var field = e.target;
    if (field.getAttribute("aria-invalid") === "true" && field.checkValidity()) {
      field.removeAttribute("aria-invalid");
      field.removeAttribute("aria-describedby");
      var err = document.getElementById(field.id + "-error");
      if (err) err.remove();
    }
  });
})();
