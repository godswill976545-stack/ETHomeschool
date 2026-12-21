(function () {
  "use strict";

  var WHATSAPP_NUMBER = "2290190919109";
  var ADMISSIONS_EMAIL = "info@excellenttutors.com";

  /* ---------- Sticky header state ---------- */
  var header = document.querySelector(".site-header");

  function updateHeader() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  }

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* ---------- Mobile menu ---------- */
  var navToggle = document.querySelector(".nav-toggle");
  var mobileMenu = document.getElementById("mobile-menu");

  function setMenu(open) {
    if (!navToggle || !mobileMenu) return;
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobileMenu.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
  }

  if (navToggle && mobileMenu) {
    navToggle.addEventListener("click", function () {
      var isOpen = navToggle.getAttribute("aria-expanded") === "true";
      setMenu(!isOpen);
    });

    mobileMenu.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        navToggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (!mobileMenu.classList.contains("is-open")) return;
      if (header && !header.contains(event.target)) setMenu(false);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 980) setMenu(false);
    });
  }

  /* ---------- Footer year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------- Scroll reveal ---------- */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealItems.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll(".faq-list").forEach(function (list) {
    var items = Array.prototype.slice.call(list.querySelectorAll("details.faq-item"));
    items.forEach(function (item) {
      item.addEventListener("toggle", function () {
        if (!item.open) return;
        items.forEach(function (other) {
          if (other !== item && other.open) other.open = false;
        });
      });
    });
  });

  /* ---------- Programs anchor nav scrollspy ---------- */
  var anchorNav = document.querySelector(".anchor-nav");

  if (anchorNav && "IntersectionObserver" in window) {
    var anchorLinks = Array.prototype.slice.call(anchorNav.querySelectorAll('a[href^="#"]'));
    var sections = anchorLinks
      .map(function (link) {
        return document.querySelector(link.getAttribute("href"));
      })
      .filter(Boolean);

    function setActiveAnchor(id) {
      anchorLinks.forEach(function (link) {
        var active = link.getAttribute("href") === "#" + id;
        link.classList.toggle("is-active", active);
        if (active) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    var spyObserver = new IntersectionObserver(
      function (entries) {
        var visible = entries
          .filter(function (entry) {
            return entry.isIntersecting;
          })
          .sort(function (a, b) {
            return b.intersectionRatio - a.intersectionRatio;
          });

        if (visible.length > 0) setActiveAnchor(visible[0].target.id);
      },
      { rootMargin: "-28% 0px -58% 0px", threshold: [0.01, 0.15, 0.3] }
    );

    sections.forEach(function (section) {
      spyObserver.observe(section);
    });

    setActiveAnchor(sections.length ? sections[0].id : "");
  }

  /* ---------- Enquiry forms (WhatsApp + email) ---------- */
  var forms = Array.prototype.slice.call(document.querySelectorAll("[data-enquiry-form]"));

  function getField(form, name) {
    return form.querySelector('[name="' + name + '"]');
  }

  function setFieldError(field, message) {
    if (!field) return;
    var wrapper = field.closest(".field");
    var error = wrapper ? wrapper.querySelector(".field__error") : null;
    if (message) {
      field.setAttribute("aria-invalid", "true");
      if (wrapper) wrapper.classList.add("has-error");
      if (error) error.textContent = message;
    } else {
      field.removeAttribute("aria-invalid");
      if (wrapper) wrapper.classList.remove("has-error");
    }
  }

  function validateForm(form) {
    var fields = {
      name: getField(form, "name"),
      email: getField(form, "email"),
      level: getField(form, "level"),
      program: getField(form, "program"),
      message: getField(form, "message")
    };
    var firstInvalid = null;
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    Object.keys(fields).forEach(function (key) {
      setFieldError(fields[key], "");
    });

    if (!fields.name.value.trim()) {
      setFieldError(fields.name, "Please enter your name.");
      firstInvalid = firstInvalid || fields.name;
    }

    if (!fields.email.value.trim()) {
      setFieldError(fields.email, "Please enter your email address.");
      firstInvalid = firstInvalid || fields.email;
    } else if (!emailPattern.test(fields.email.value.trim())) {
      setFieldError(fields.email, "Please enter a valid email address.");
      firstInvalid = firstInvalid || fields.email;
    }

    if (!fields.level.value) {
      setFieldError(fields.level, "Please choose your child's level.");
      firstInvalid = firstInvalid || fields.level;
    }

    if (!fields.program.value) {
      setFieldError(fields.program, "Please choose a program or select 'Not sure yet'.");
      firstInvalid = firstInvalid || fields.program;
    }

    if (!fields.message.value.trim()) {
      setFieldError(fields.message, "Please tell us a little about your child's needs.");
      firstInvalid = firstInvalid || fields.message;
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return false;
    }
    return true;
  }

  function buildMessage(form) {
    var name = getField(form, "name").value.trim();
    var email = getField(form, "email").value.trim();
    var phone = getField(form, "phone") ? getField(form, "phone").value.trim() : "";
    var levelField = getField(form, "level");
    var programField = getField(form, "program");
    var level = levelField.options[levelField.selectedIndex]
      ? levelField.options[levelField.selectedIndex].text
      : levelField.value;
    var program = programField.options[programField.selectedIndex]
      ? programField.options[programField.selectedIndex].text
      : programField.value;
    var message = getField(form, "message").value.trim();

    var lines = [
      "Hello Excellent Tutors Homeschool,",
      "",
      "I would like to book a free introductory assessment.",
      "",
      "Parent / guardian: " + name,
      "Student's level: " + level,
      "Program of interest: " + program,
      "Email: " + email
    ];

    if (phone) lines.push("Phone / WhatsApp: " + phone);
    lines.push("", "About my child:", message, "", "Thank you.");

    return lines.join("\n");
  }

  function showStatus(form, type, html) {
    var status = form.querySelector(".form-status");
    if (!status) return;
    status.className = "form-status is-visible is-" + type;
    status.innerHTML = html;
  }

  function getFieldFromEvent(event) {
    var target = event.target;
    if (!target || !target.matches) return;
    if (target.matches("input, select, textarea")) setFieldError(target, "");
  }

  forms.forEach(function (form) {
    var status = form.querySelector(".form-status");
    if (status) {
      status.setAttribute("role", "status");
      status.setAttribute("aria-live", "polite");
    }

    form.addEventListener("input", getFieldFromEvent);
    form.addEventListener("change", getFieldFromEvent);

    function prepare() {
      if (!validateForm(form)) {
        showStatus(
          form,
          "error",
          "Please check the highlighted fields and try again."
        );
        return null;
      }

      setFieldError(getField(form, "message"), "");
      return buildMessage(form);
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var message = prepare();
      if (!message) return;

      var waUrl = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
      var waWindow = null;
      try {
        waWindow = window.open(waUrl, "_blank");
        if (waWindow) waWindow.opener = null;
      } catch (error) {
        waWindow = null;
      }

      if (!waWindow) {
        showStatus(
          form,
          "success",
          'Your message is ready. <a href="' +
            waUrl +
            '" target="_blank" rel="noopener">Open WhatsApp to send it</a>.'
        );
      } else {
        showStatus(
          form,
          "success",
          'WhatsApp has opened in a new tab with your message ready to send. If it did not open, <a href="' +
            waUrl +
            '" target="_blank" rel="noopener">tap here to continue</a>.'
        );
      }
      if (status) status.focus({ preventScroll: true });
    });

    var emailButton = form.querySelector("[data-send-email]");
    if (emailButton) {
      emailButton.addEventListener("click", function () {
        var message = prepare();
        if (!message) return;

        var subject = "Free introductory assessment enquiry";
        var mailUrl =
          "mailto:" +
          ADMISSIONS_EMAIL +
          "?subject=" +
          encodeURIComponent(subject) +
          "&body=" +
          encodeURIComponent(message);
        window.location.href = mailUrl;

        showStatus(
          form,
          "success",
          'Your email app should open with your message ready to send. If nothing happens, email <a href="mailto:' +
            ADMISSIONS_EMAIL +
            '">' +
            ADMISSIONS_EMAIL +
            "</a> directly."
        );
      });
    }

    /* Pre-select program from ?program= query string */
    try {
      var params = new URLSearchParams(window.location.search);
      var selectedProgram = params.get("program");
      var programField = getField(form, "program");
      if (selectedProgram && programField) {
        var optionExists = Array.prototype.some.call(programField.options, function (option) {
          return option.value === selectedProgram;
        });
        if (optionExists) programField.value = selectedProgram;
      }
    } catch (error) {
      /* URLSearchParams is not supported in very old browsers; ignore */
    }
  });
})();
