/* Mockup behaviour: navigation, search, copy, and a mailto contact form.
   No analytics, storage, or network requests. */

(function () {
  "use strict";

  var menuButton = document.querySelector(".menu-toggle");
  var navPanel = document.getElementById("site-menu");

  var menuOpenLabel = (menuButton && menuButton.getAttribute("data-menu-open-label")) || "Menu";
  var menuCloseLabel = (menuButton && menuButton.getAttribute("data-menu-close-label")) || "Tutup";

  if (menuButton && navPanel) {
    function setMenuOpen(open) {
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? menuCloseLabel : menuOpenLabel);
      navPanel.setAttribute("data-open", String(open));
    }

    function closeMenu() {
      setMenuOpen(false);
    }

    menuButton.addEventListener("click", function () {
      var open = menuButton.getAttribute("aria-expanded") === "true";
      setMenuOpen(!open);
    });

    navPanel.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        closeMenu();
        menuButton.focus();
      }
    });
  }

  var searchDialog = document.getElementById("search-dialog");
  var searchOpen = document.querySelector(".search-open");
  var searchClose = document.querySelector(".search-close");
  var searchInput = document.getElementById("search-q");
  var searchItems = searchDialog
    ? Array.prototype.slice.call(searchDialog.querySelectorAll("[data-search-item]"))
    : [];
  var searchEmpty = document.getElementById("search-empty");

  function filterSearch() {
    var query = (searchInput.value || "").trim().toLowerCase();
    var shown = 0;
    searchItems.forEach(function (item) {
      var haystack = (item.getAttribute("data-search-item") || "").toLowerCase();
      var match = query === "" || haystack.indexOf(query) !== -1;
      item.hidden = !match;
      if (match) shown += 1;
    });
    if (searchEmpty) searchEmpty.hidden = shown !== 0;
  }

  if (searchDialog && searchOpen) {
    searchOpen.addEventListener("click", function () {
      if (typeof searchDialog.showModal === "function") {
        searchDialog.showModal();
        searchInput.value = "";
        filterSearch();
        window.setTimeout(function () { searchInput.focus(); }, 20);
      }
    });
    searchClose.addEventListener("click", function () { searchDialog.close(); });
    searchDialog.addEventListener("click", function (event) {
      if (event.target === searchDialog) searchDialog.close();
    });
    searchInput.addEventListener("input", filterSearch);
    searchInput.addEventListener("keydown", function (event) {
      if (event.key !== "Enter") return;
      var first = searchItems.find(function (item) { return !item.hidden; });
      if (!first) return;
      event.preventDefault();
      var anchor = first.querySelector("a");
      if (anchor) window.location.href = anchor.href;
    });
  }

  var amountButtons = Array.prototype.slice.call(document.querySelectorAll(".amount"));
  var chosen = document.getElementById("chosen-amount");
  var copyButton = document.getElementById("copy-account");
  var copyStatus = document.getElementById("copy-status");
  var waConfirm = document.getElementById("wa-confirm");

  function syncWhatsApp(amountText) {
    if (!waConfirm) return;
    waConfirm.href = "https://wa.me/6287740382075?text=" +
      encodeURIComponent("Konfirmasi donasi Nurani Dunia — " + amountText);
  }

  amountButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      amountButtons.forEach(function (item) {
        item.setAttribute("aria-pressed", String(item === button));
      });
      var formatted = "Rp " + Number(button.dataset.amount).toLocaleString("id-ID");
      if (chosen) chosen.textContent = formatted;
      syncWhatsApp(formatted);
    });
  });

  if (waConfirm) syncWhatsApp("Rp 100.000");

  if (copyButton) {
    copyButton.addEventListener("click", function () {
      var value = copyButton.dataset.account || "";
      function done() {
        if (copyStatus) copyStatus.textContent = "Nomor rekening disalin.";
      }
      function fail() {
        if (copyStatus) copyStatus.textContent = "Salin manual: " + value;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(done, fail);
      } else {
        fail();
      }
    });
  }

  var contactForm = document.getElementById("contact-form");
  if (contactForm) {
    var summary = document.getElementById("form-errors");
    var status = document.getElementById("form-status");
    var contactI18n = {};
    try { contactI18n = JSON.parse(contactForm.getAttribute("data-i18n") || "{}"); } catch (error) { contactI18n = {}; }
    var cm = {
      nameLabel: contactI18n.nameLabel || "Nama",
      emailLabel: contactI18n.emailLabel || "Surel",
      messageLabel: contactI18n.messageLabel || "Pesan",
      consentLabel: contactI18n.consentLabel || "Persetujuan",
      nameRequired: contactI18n.nameRequired || "Tulis nama untuk sapaan.",
      emailRequired: contactI18n.emailRequired || "Tulis alamat surel.",
      emailInvalid: contactI18n.emailInvalid || "Alamat surel belum tampak benar.",
      messageRequired: contactI18n.messageRequired || "Tulis pesan yang ingin dikirim.",
      consentRequired: contactI18n.consentRequired || "Centang persetujuan sebelum mengirim.",
      checkCount: contactI18n.checkCount || "Periksa {n} isian",
      openingMail: contactI18n.openingMail || "Membuka aplikasi surel…",
      subject: contactI18n.subject || "[{topic}] Pesan dari {name}",
      defaultTopic: contactI18n.defaultTopic || "Pertanyaan umum"
    };
    function fillContact(template, values) {
      return template.replace(/\{(\w+)\}/g, function (match, key) {
        return key in values ? String(values[key]) : match;
      });
    }
    var fieldList = {
      name: document.getElementById("name"),
      email: document.getElementById("email"),
      message: document.getElementById("message"),
      consent: contactForm.querySelector('input[name="consent"]')
    };

    function setFieldError(key, text) {
      var input = fieldList[key];
      var slot = document.getElementById("error-" + key);
      if (input) input.setAttribute("aria-invalid", text ? "true" : "false");
      if (slot) slot.textContent = text || "";
    }

    function clearErrors() {
      Object.keys(fieldList).forEach(function (key) { setFieldError(key, ""); });
      if (summary) {
        summary.hidden = true;
        summary.innerHTML = "";
      }
    }

    Object.keys(fieldList).forEach(function (key) {
      var input = fieldList[key];
      if (!input) return;
      var eventName = input.type === "checkbox" ? "change" : "input";
      input.addEventListener(eventName, function () {
        setFieldError(key, "");
        if (!summary) return;
        var item = summary.querySelector('[data-error-key="' + key + '"]');
        if (item) item.remove();
        var remaining = summary.querySelectorAll("li").length;
        var heading = summary.querySelector("strong");
        if (remaining === 0) {
          summary.hidden = true;
          summary.innerHTML = "";
        } else if (heading) {
          heading.textContent = fillContact(cm.checkCount, { n: remaining });
        }
      });
    });

    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      clearErrors();
      var data = new FormData(contactForm);
      var name = String(data.get("name") || "").trim();
      var email = String(data.get("email") || "").trim();
      var topic = String(data.get("topic") || cm.defaultTopic);
      var message = String(data.get("message") || "").trim();
      var consent = data.get("consent");
      var errors = [];

      if (!name) errors.push({ key: "name", label: cm.nameLabel, msg: cm.nameRequired });
      if (!email) {
        errors.push({ key: "email", label: cm.emailLabel, msg: cm.emailRequired });
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.push({ key: "email", label: cm.emailLabel, msg: cm.emailInvalid });
      }
      if (!message) errors.push({ key: "message", label: cm.messageLabel, msg: cm.messageRequired });
      if (!consent) errors.push({ key: "consent", label: cm.consentLabel, msg: cm.consentRequired });

      if (errors.length) {
        errors.forEach(function (item) { setFieldError(item.key, item.msg); });
        if (summary) {
          summary.innerHTML = "<strong>" + fillContact(cm.checkCount, { n: errors.length }) + "</strong><ul>" +
            errors.map(function (item) {
              return '<li data-error-key="' + item.key + '"><a href="#' + item.key + '">' + item.label + "</a></li>";
            }).join("") + "</ul>";
          summary.hidden = false;
        }
        if (status) status.textContent = "";
        var first = fieldList[errors[0].key];
        if (first) first.focus();
        return;
      }

      var subject = fillContact(cm.subject, { topic: topic, name: name });
      var body = message + "\n\n—\n" + name + "\n" + email;
      if (status) status.textContent = cm.openingMail;
      window.location.href = "mailto:" + encodeURIComponent(contactForm.getAttribute("data-recipient")) + "?subject=" +
        encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    });
  }
  var fieldNoteSlides = Array.prototype.slice.call(document.querySelectorAll(".hero-slide[data-slide]"));
  var slideDots = Array.prototype.slice.call(document.querySelectorAll(".slide-dot"));
  var slideCount = document.querySelector(".slide-count");
  var slidePrev = document.querySelector(".slide-prev");
  var slideNext = document.querySelector(".slide-next");
  var carousel = document.querySelector(".hero-aside");

  if (carousel && fieldNoteSlides.length > 1) {
    var slideIndex = 0;
    var slideTimer = null;
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function showSlide(next) {
      slideIndex = (next + fieldNoteSlides.length) % fieldNoteSlides.length;
      fieldNoteSlides.forEach(function (slide, index) {
        slide.hidden = index !== slideIndex;
      });
      slideDots.forEach(function (dot, index) {
        var current = index === slideIndex;
        dot.classList.toggle("is-active", current);
        if (current) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });
      if (slideCount) slideCount.textContent = (slideIndex + 1) + " / " + fieldNoteSlides.length;
    }

    function stopAuto() {
      if (slideTimer) {
        window.clearInterval(slideTimer);
        slideTimer = null;
      }
    }

    function startAuto() {
      stopAuto();
      if (reduceMotion.matches) return;
      slideTimer = window.setInterval(function () {
        showSlide(slideIndex + 1);
      }, 8000);
    }

    slideDots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        showSlide(Number(dot.getAttribute("data-slide-to")) || 0);
        startAuto();
      });
    });

    if (slidePrev) {
      slidePrev.addEventListener("click", function () {
        showSlide(slideIndex - 1);
        startAuto();
      });
    }
    if (slideNext) {
      slideNext.addEventListener("click", function () {
        showSlide(slideIndex + 1);
        startAuto();
      });
    }

    carousel.addEventListener("mouseenter", stopAuto);
    carousel.addEventListener("mouseleave", startAuto);
    carousel.addEventListener("focusin", stopAuto);
    carousel.addEventListener("focusout", function (event) {
      if (!carousel.contains(event.relatedTarget)) startAuto();
    });
    carousel.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        showSlide(slideIndex - 1);
        startAuto();
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        showSlide(slideIndex + 1);
        startAuto();
      }
    });

    startAuto();
  }

  function copyText(value, done, fail) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(done, fail);
    } else {
      fail();
    }
  }

  var languagePickers = Array.prototype.slice.call(document.querySelectorAll("[data-language-picker]"));

  languagePickers.forEach(function (picker) {
    var menu = picker.querySelector("[data-language-menu]");
    var trigger = picker.querySelector(".language-picker-trigger");
    var options = Array.prototype.slice.call(picker.querySelectorAll("[data-language-option]"));
    if (!menu || !trigger) return;

    function setOpen(open) {
      if (open) {
        languagePickers.forEach(function (other) {
          if (other !== picker) {
            var otherMenu = other.querySelector("[data-language-menu]");
            if (otherMenu) otherMenu.removeAttribute("open");
          }
        });
        menu.setAttribute("open", "");
      } else {
        menu.removeAttribute("open");
      }
    }

    trigger.addEventListener("click", function (event) {
      event.preventDefault();
      setOpen(!menu.hasAttribute("open"));
    });

    options.forEach(function (option) {
      option.addEventListener("click", function () {
        setOpen(false);
      });
    });

    trigger.addEventListener("keydown", function (event) {
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      event.preventDefault();
      setOpen(true);
      var target = event.key === "ArrowUp" ? options[options.length - 1] : options[0];
      if (target) target.focus();
    });

    menu.addEventListener("keydown", function (event) {
      var index = options.indexOf(document.activeElement);
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        trigger.focus();
        return;
      }
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        if (!options.length) return;
        event.preventDefault();
        var step = event.key === "ArrowDown" ? 1 : -1;
        var next = index === -1 ? (step === 1 ? 0 : options.length - 1) : (index + step + options.length) % options.length;
        options[next].focus();
      } else if (event.key === "Home" || event.key === "End") {
        if (!options.length) return;
        event.preventDefault();
        options[event.key === "Home" ? 0 : options.length - 1].focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (menu.hasAttribute("open") && !picker.contains(event.target)) setOpen(false);
    });
    picker.addEventListener("focusout", function (event) {
      if (menu.hasAttribute("open") && event.relatedTarget && !picker.contains(event.relatedTarget)) {
        setOpen(false);
      }
    });
  });

  var languageCodes = ["ID", "EN", "ES", "ZH"];
  document.querySelectorAll("[data-language-code-text]").forEach(function (code) {
    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var active = code.textContent.trim().toUpperCase();
    var activeIndex = languageCodes.indexOf(active);
    var order = activeIndex === -1
      ? languageCodes.slice()
      : languageCodes.slice(activeIndex).concat(languageCodes.slice(0, activeIndex));
    var step = 0;

    function swap(next, done) {
      if (reduceMotion) {
        code.textContent = next;
        done();
        return;
      }
      code.classList.remove("is-entering");
      code.classList.add("is-leaving");
      window.setTimeout(function () {
        code.textContent = next;
        code.classList.remove("is-leaving");
        code.classList.add("is-entering");
        window.setTimeout(function () {
          code.classList.remove("is-entering");
        }, 200);
        done();
      }, 180);
    }

    function schedule() {
      var transition = reduceMotion ? 0 : 180;
      var delay = Math.max(0, (step % order.length === 0 ? 10000 : 1000) - transition);
      window.setTimeout(function () {
        step += 1;
        swap(order[step % order.length], schedule);
      }, delay);
    }

    schedule();
  });

  document.querySelectorAll(".account-copy").forEach(function (button) {
    button.addEventListener("click", function () {
      var value = button.getAttribute("data-copy-account") || "";
      var status = button.parentElement ? button.parentElement.querySelector(".account-copy-status") : null;
      var copiedLabel = button.getAttribute("data-copied") || "Nomor rekening disalin.";
      var manualTemplate = button.getAttribute("data-copy-manual") || "Salin manual: {value}";
      copyText(value, function () {
        if (status) status.textContent = copiedLabel;
      }, function () {
        if (status) status.textContent = manualTemplate.replace("{value}", value);
      });
    });
  });

  document.querySelectorAll("[data-copy-url]").forEach(function (button) {
    button.addEventListener("click", function () {
      var value = button.getAttribute("data-copy-url") || "";
      var label = button.getAttribute("aria-label") || "Salin tautan";
      var copiedLabel = button.getAttribute("data-copied-label") || "Tautan disalin.";
      function done() {
        button.setAttribute("aria-label", copiedLabel);
        button.classList.add("is-copied");
        window.setTimeout(function () {
          button.setAttribute("aria-label", label);
          button.classList.remove("is-copied");
        }, 2000);
      }
      copyText(value, done, done);
    });
  });

  // Share/copy target the URL being viewed, not the production canonical:
  // this build is a noindex preview. Server hrefs stay as the no-JS fallback.
  var viewedUrl = window.location.href.split("#")[0];
  document.querySelectorAll("[data-share]").forEach(function (link) {
    link.setAttribute("href", link.getAttribute("data-share") + encodeURIComponent(viewedUrl));
  });
  document.querySelectorAll("[data-copy-url]").forEach(function (button) {
    button.setAttribute("data-copy-url", viewedUrl);
  });

  var archiveFilters = document.querySelector("[data-archive-filters]");
  if (archiveFilters) {
    var archiveI18n = {};
    try { archiveI18n = JSON.parse(archiveFilters.getAttribute("data-i18n") || "{}"); } catch (error) { archiveI18n = {}; }
    var archiveList = document.querySelector("[data-archive-list]");
    var archiveRows = Array.prototype.slice.call(archiveList.querySelectorAll(".ds03-archive-row"));
    var archiveEmpty = archiveList.querySelector("[data-archive-empty]");
    var archiveEmptyText = archiveList.querySelector("[data-archive-empty-text]");
    var archiveCount = document.querySelector("[data-archive-count]");
    var archiveSelects = Array.prototype.slice.call(archiveFilters.querySelectorAll("select[data-archive-filter]"));
    var archivePages = document.querySelector("[data-archive-pages]");
    var archiveTotal = archiveRows.length;
    var archivePageSize = 20;
    function archiveMatch(row, select) {
      if (!select.value) return true;
      if (select.name === "wilayah") {
        return row.getAttribute("data-wilayah") === select.value || row.getAttribute("data-place") === select.value;
      }
      if (select.name === "tahun" && select.value === "before-2023") {
        return parseInt(row.getAttribute("data-tahun"), 10) < 2023;
      }
      return row.getAttribute("data-" + select.name) === select.value;
    }
    function archiveHref(params, page) {
      var query = new URLSearchParams(params);
      if (page > 1) query.set("halaman", String(page));
      var text = query.toString();
      return window.location.pathname + (text ? "?" + text : "");
    }
    function archiveApply(resetPage) {
      var params = new URLSearchParams();
      archiveSelects.forEach(function (select) {
        if (select.value) params.set(select.name, select.value);
      });
      var matched = archiveRows.filter(function (row) {
        return archiveSelects.every(function (select) { return archiveMatch(row, select); });
      });
      var totalPages = Math.max(1, Math.ceil(matched.length / archivePageSize));
      var page = resetPage ? 1 : parseInt(new URLSearchParams(window.location.search).get("halaman") || "1", 10);
      if (!(page >= 1)) page = 1;
      if (page > totalPages) page = totalPages;
      window.history.replaceState(null, "", archiveHref(params, page));
      var start = (page - 1) * archivePageSize;
      archiveRows.forEach(function (row) { row.hidden = true; });
      matched.forEach(function (row, index) {
        row.hidden = index < start || index >= start + archivePageSize;
      });
      var summary = archiveSelects.map(function (select) {
        var label = select.getAttribute("data-label") || select.name;
        return select.value
          ? label + " " + select.options[select.selectedIndex].text
          : (archiveI18n.allPrefix || "semua") + " " + label;
      });
      function fillArchive(template, values) {
        return template.replace(/\{(\w+)\}/g, function (match, key) {
          return key in values ? String(values[key]) : match;
        });
      }
      if (archiveCount) {
        archiveCount.textContent = fillArchive(
          archiveI18n.showing || "Menampilkan {shown} dari {total} program · {summary}",
          { shown: matched.length, total: archiveTotal, summary: summary.join(" · ") }
        );
      }
      if (archiveEmpty) archiveEmpty.hidden = matched.length !== 0;
      if (archiveEmptyText && matched.length === 0) {
        var levelSelect = archiveSelects.filter(function (select) { return select.name === "level"; })[0];
        archiveEmptyText.textContent = levelSelect && levelSelect.value
          ? fillArchive(
              archiveI18n.emptyLevel || "Belum ada program pada {level} untuk kombinasi filter ini. Level tetap tersedia di filter; filter aktif tidak diubah otomatis.",
              { level: levelSelect.options[levelSelect.selectedIndex].text }
            )
          : (archiveI18n.emptyDefault || "Tidak ada program untuk kombinasi filter ini.");
      }
      document.querySelectorAll("[data-archive-clear]").forEach(function (link) {
        link.setAttribute("href", window.location.pathname);
      });
      if (archivePages) {
        var prevLabel = archiveI18n.prev || "← Sebelumnya";
        var nextLabel = archiveI18n.next || "Berikutnya →";
        var controls = page > 1
          ? '<a class="ds03-page-step" href="' + archiveHref(params, page - 1) + '">' + prevLabel + '</a>'
          : '<span class="ds03-page-step is-disabled" aria-disabled="true">' + prevLabel + '</span>';
        for (var number = 1; number <= totalPages; number++) {
          controls += number === page
            ? '<span class="ds03-page-number is-current" aria-current="page">' + number + "</span>"
            : '<a class="ds03-page-number" href="' + archiveHref(params, number) + '">' + number + "</a>";
        }
        if (page < totalPages) {
          controls += '<a class="ds03-page-step" href="' + archiveHref(params, page + 1) + '">' + nextLabel + '</a>';
        } else {
          controls += '<span class="ds03-page-step is-disabled" aria-disabled="true">' + nextLabel + '</span>';
        }
        archivePages.innerHTML = controls;
      }
    }
    archiveSelects.forEach(function (select) {
      var initial = new URLSearchParams(window.location.search).get(select.name);
      if (initial && Array.prototype.some.call(select.options, function (option) { return option.value === initial; })) {
        select.value = initial;
      }
      select.addEventListener("change", function () { archiveApply(true); });
    });
    archiveApply(false);
  }

  var featureViewer = document.querySelector("[data-feature-viewer]");
  if (featureViewer) {
    var featureSlides = Array.prototype.slice.call(featureViewer.querySelectorAll("[data-feature-slide]"));
    var featureIndex = 0;
    var featureCount = document.querySelector(".home-feature-count");
    function showFeature(next) {
      featureIndex = (next + featureSlides.length) % featureSlides.length;
      featureSlides.forEach(function (slide, index) { slide.hidden = index !== featureIndex; });
      if (featureCount) featureCount.textContent = (featureIndex + 1) + "/" + featureSlides.length;
    }
    var featurePrev = document.querySelector(".home-feature-prev");
    var featureNext = document.querySelector(".home-feature-next");
    if (featurePrev) featurePrev.addEventListener("click", function () { showFeature(featureIndex - 1); });
    if (featureNext) featureNext.addEventListener("click", function () { showFeature(featureIndex + 1); });
    featureViewer.setAttribute("tabindex", "0");
    featureViewer.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") { event.preventDefault(); showFeature(featureIndex - 1); }
      if (event.key === "ArrowRight") { event.preventDefault(); showFeature(featureIndex + 1); }
    });
  }

})();
