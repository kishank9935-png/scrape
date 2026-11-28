/**
 * ============================================================================
 * अपना कबाड़ी वाला — Interactive Logic & WhatsApp Integration
 * ============================================================================
 */
(function () {
  "use strict";

  const cfg = window.KABADI_CONFIG || {};
  const business = cfg.business || {};

  function getCleanWhatsAppNumber() {
    return String(business.whatsappNumber || "91XXXXXXXXXX").replace(/[^\dA-Za-z]/g, "");
  }

  function hasPlaceholderWhatsAppNumber() {
    const raw = String(business.whatsappNumber || "");
    return !raw || /X/i.test(raw) || raw.replace(/\D/g, "").length < 10;
  }

  function buildWhatsAppUrl(messageText) {
    const num = getCleanWhatsAppNumber();
    const encoded = encodeURIComponent(messageText);
    return `https://wa.me/${num}?text=${encoded}`;
  }

  // Escape HTML entities safely before inserting text into templates
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function bindBusinessInfo() {
    document.querySelectorAll("[data-bind]").forEach((el) => {
      const key = el.getAttribute("data-bind");
      const map = {
        businessName: business.name,
        tagline: business.tagline,
        description: business.description,
        phoneDisplay: business.phoneDisplay,
        whatsappDisplay: business.whatsappDisplay,
        addressPlaceholder: business.addressPlaceholder,
        serviceRadiusPlaceholder: business.serviceRadiusPlaceholder,
        workingHours: business.workingHours,
        copyrightYear: business.copyrightYear
      };
      if (map[key]) {
        el.textContent = map[key];
      }
    });

    document.querySelectorAll("[data-bind-href]").forEach((el) => {
      const key = el.getAttribute("data-bind-href");
      if (key === "phoneHref" && business.phoneHref) {
        el.setAttribute("href", business.phoneHref);
      }
    });

    // Update hero & about images from config if present
    const heroImg = document.getElementById("hero-img");
    if (heroImg && cfg.images && cfg.images.hero) {
      heroImg.setAttribute("src", cfg.images.hero);
    }
    const aboutImg = document.getElementById("about-img");
    if (aboutImg && cfg.images && cfg.images.about) {
      aboutImg.setAttribute("src", cfg.images.about);
    }

    // Hero, Contact, Footer, Mobile Bar quick WhatsApp links
    const quickBookMessage = [
      `नमस्ते ${business.name || "अपना कबाड़ी वाला"} जी,`,
      "मुझे अपने घर से कबाड़ Pickup बुक करना है। कृपया संपर्क करें।"
    ].join("\n");
    const quickWaUrl = buildWhatsAppUrl(quickBookMessage);

    ["hero-whatsapp-btn", "contact-wa-link", "footer-wa-link", "mobile-bar-wa-btn"].forEach((id) => {
      const link = document.getElementById(id);
      if (link) {
        link.setAttribute("href", quickWaUrl);
      }
    });
  }

  function renderCategories() {
    const grid = document.getElementById("categories-grid");
    const checkboxContainer = document.getElementById("booking-categories-list");
    const categories = Array.isArray(cfg.categories) ? cfg.categories : [];

    if (grid && categories.length > 0) {
      grid.innerHTML = categories
        .map((cat) => {
          const waMsg = `नमस्ते ${business.name || "अपना कबाड़ी वाला"} जी,\nमुझे "${cat.name}" बेचने के लिए ताज़ा भाव और Pickup की जानकारी चाहिए।`;
          const waHref = buildWhatsAppUrl(waMsg);
          return `
            <article class="category-card reveal">
              <div class="category-img-wrap">
                <img
                  src="${escapeHtml(cat.image)}"
                  alt="${escapeHtml(cat.alt || cat.name)}"
                  width="400"
                  height="300"
                  loading="lazy"
                />
              </div>
              <div class="category-body">
                <h3 class="category-title">${escapeHtml(cat.name)}</h3>
                <p class="category-desc">${escapeHtml(cat.description)}</p>
                <div class="category-actions">
                  <a
                    href="${escapeHtml(waHref)}"
                    class="btn btn-whatsapp btn-sm"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="${escapeHtml(cat.name)} के लिए WhatsApp पूछताछ"
                  >
                    <svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.01c-.24.68-1.42 1.3-1.97 1.38-.52.08-1.18.11-1.91-.12-.45-.14-1.02-.34-1.76-.66-3.09-1.34-5.11-4.46-5.26-4.67-.15-.21-1.25-1.66-1.25-3.17s.79-2.25 1.07-2.55c.28-.31.62-.38.82-.38.21 0 .41 0 .59.01.19.01.44-.07.69.53.26.62.88 2.15.96 2.31.08.16.13.34.03.55-.1.21-.16.34-.31.52-.16.18-.33.4-.47.54-.16.16-.32.33-.14.65.18.31.82 1.35 1.76 2.19 1.21 1.08 2.23 1.42 2.55 1.58.31.16.49.13.68-.08.18-.21.79-.92 1-1.23.21-.31.42-.26.7-.16.29.1 1.82.86 2.13 1.01.31.16.52.23.59.36.08.13.08.75-.16 1.43z" />
                    </svg>
                    <span>WhatsApp पर पूछें</span>
                  </a>
                </div>
              </div>
            </article>
          `;
        })
        .join("");
    }

    if (checkboxContainer && categories.length > 0) {
      const options = [...categories.map((c) => ({ id: c.id, name: c.name })), { id: "other-scrap", name: "अन्य कबाड़" }];
      checkboxContainer.innerHTML = options
        .map(
          (item) => `
            <div class="cat-check-item">
              <input
                type="checkbox"
                class="cat-check-input"
                id="cat-opt-${escapeHtml(item.id)}"
                name="scrapCategory"
                value="${escapeHtml(item.name)}"
              />
              <label for="cat-opt-${escapeHtml(item.id)}" class="cat-check-label">
                <span class="cat-check-box" aria-hidden="true">✓</span>
                <span>${escapeHtml(item.name)}</span>
              </label>
            </div>
          `
        )
        .join("");
    }
  }

  function renderServiceAreasAndMap() {
    const grid = document.getElementById("service-areas-grid");
    const areas = Array.isArray(cfg.serviceAreas) ? cfg.serviceAreas : [];

    if (grid && areas.length > 0) {
      grid.innerHTML = areas
        .map(
          (area) => `
            <div class="area-card reveal">
              <p class="area-name">${escapeHtml(area.name)}</p>
              <p class="area-meta">${escapeHtml(area.type)} • ${escapeHtml(area.note)}</p>
            </div>
          `
        )
        .join("");
    }

    const mapContainer = document.getElementById("google-maps-container");
    if (mapContainer) {
      if (business.googleMapsEmbedUrl) {
        mapContainer.innerHTML = `
          <iframe
            class="map-iframe"
            src="${escapeHtml(business.googleMapsEmbedUrl)}"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            title="अपना कबाड़ी वाला सेवा क्षेत्र Google Map"
            allowfullscreen
          ></iframe>
        `;
      } else {
        const shareBtn = business.googleMapsShareUrl
          ? `<a href="${escapeHtml(business.googleMapsShareUrl)}" class="btn btn-outline btn-sm" target="_blank" rel="noopener noreferrer">Google Maps पर खोलें</a>`
          : `<span class="btn btn-outline btn-sm" aria-disabled="true" style="cursor:default; opacity:0.85;">Google Maps Embed Placeholder</span>`;

        mapContainer.innerHTML = `
          <div class="map-placeholder">
            <div class="map-pin-badge" aria-hidden="true">
              <svg class="icon" style="width:28px;height:28px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <h3 style="margin:0; color:var(--green-darker);">Google Maps एकीकरण क्षेत्र (Placeholder)</h3>
            <p style="margin:0; max-width:380px; color:var(--text-muted); font-size:0.92rem;">
              यहाँ आपके मुख्य गोदाम या सेवा क्षेत्र का लाइव Google Map दिखाई देगा। इसे सक्रिय करने के लिए <code class="font-en">config.js</code> में <code class="font-en">googleMapsEmbedUrl</code> जोड़ें।
            </p>
            ${shareBtn}
          </div>
        `;
      }
    }

    const contactMapLink = document.getElementById("contact-maps-link");
    if (contactMapLink && business.googleMapsShareUrl) {
      contactMapLink.setAttribute("href", business.googleMapsShareUrl);
      contactMapLink.setAttribute("target", "_blank");
      contactMapLink.setAttribute("rel", "noopener noreferrer");
      contactMapLink.textContent = "Google Maps पर लोकेशन देखें →";
    }
  }

  function renderReviews() {
    const grid = document.getElementById("reviews-grid");
    const reviews = Array.isArray(cfg.reviews) ? cfg.reviews : [];

    if (grid && reviews.length > 0) {
      grid.innerHTML = reviews
        .map((rev) => {
          const stars = "★".repeat(Math.max(1, Math.min(5, Number(rev.rating) || 5)));
          const tag = rev.isPlaceholder
            ? `<span class="review-sample-tag">उदाहरण प्लेसहोल्डर</span>`
            : "";
          return `
            <article class="review-card reveal">
              <div class="review-top">
                <span class="review-stars" aria-label="${escapeHtml(String(rev.rating || 5))} में से 5 स्टार">${stars}</span>
                ${tag}
              </div>
              <p class="review-text">“${escapeHtml(rev.text)}”</p>
              <div class="review-author">
                <p class="review-author-name">${escapeHtml(rev.customerName)}</p>
                <p class="review-author-loc">${escapeHtml(rev.location)}</p>
              </div>
            </article>
          `;
        })
        .join("");
    }
  }

  function setupMobileMenu() {
    const toggleBtn = document.getElementById("mobile-menu-toggle");
    const drawer = document.getElementById("mobile-nav-drawer");
    if (!toggleBtn || !drawer) return;

    function setOpen(open) {
      drawer.classList.toggle("is-open", open);
      toggleBtn.setAttribute("aria-expanded", open ? "true" : "false");
      toggleBtn.setAttribute("aria-label", open ? "नेविगेशन मेनू बंद करें" : "नेविगेशन मेनू खोलें");
    }

    toggleBtn.addEventListener("click", () => {
      const isOpen = drawer.classList.contains("is-open");
      setOpen(!isOpen);
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && drawer.classList.contains("is-open")) {
        setOpen(false);
        toggleBtn.focus();
      }
    });
  }

  function setupDateInputDefaults() {
    const dateInput = document.getElementById("pickup-date");
    if (!dateInput) return;
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    const minDate = `${yyyy}-${mm}-${dd}`;
    dateInput.setAttribute("min", minDate);
    if (!dateInput.value) {
      dateInput.value = minDate;
    }
  }

  function validateIndianPhone(raw) {
    const digits = raw.replace(/\D/g, "");
    // Accept 10-digit Indian numbers or 12-digit starting with 91
    if (digits.length === 10 && /^[6-9]\d{9}$/.test(digits)) return true;
    if (digits.length === 12 && /^91[6-9]\d{9}$/.test(digits)) return true;
    // Also allow any 10-digit digits if user enters local format starting with 0? No, standard Indian mobile is 10 digits.
    return digits.length === 10;
  }

  function setFieldError(inputEl, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (errorEl) {
      errorEl.textContent = message || "";
    }
    if (inputEl) {
      inputEl.classList.toggle("is-invalid", Boolean(message));
    }
  }

  function setupBookingForm() {
    const form = document.getElementById("pickup-booking-form");
    if (!form) return;

    const nameEl = document.getElementById("customer-name");
    const mobileEl = document.getElementById("customer-mobile");
    const villageEl = document.getElementById("village-mohalla");
    const addressEl = document.getElementById("full-address");
    const qtyEl = document.getElementById("approx-quantity");
    const dateEl = document.getElementById("pickup-date");
    const msgEl = document.getElementById("additional-message");
    const handoffBox = document.getElementById("booking-whatsapp-handoff");
    const directWaLink = document.getElementById("booking-direct-wa-link");
    const placeholderWarn = document.getElementById("booking-placeholder-warning");

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      let valid = true;
      let firstInvalid = null;

      const nameVal = nameEl.value.trim();
      const mobileVal = mobileEl.value.trim();
      const villageVal = villageEl.value.trim();
      const addressVal = addressEl.value.trim();
      const qtyVal = qtyEl.value.trim();
      const dateVal = dateEl.value.trim();
      const msgVal = msgEl.value.trim();
      const selectedCategories = Array.from(
        form.querySelectorAll('input[name="scrapCategory"]:checked')
      ).map((cb) => cb.value);

      if (!nameVal) {
        setFieldError(nameEl, "error-customer-name", "कृपया ग्राहक का नाम लिखें।");
        valid = false;
        firstInvalid = firstInvalid || nameEl;
      } else {
        setFieldError(nameEl, "error-customer-name", "");
      }

      if (!validateIndianPhone(mobileVal)) {
        setFieldError(mobileEl, "error-customer-mobile", "कृपया सही 10 अंकों का मोबाइल नंबर लिखें।");
        valid = false;
        firstInvalid = firstInvalid || mobileEl;
      } else {
        setFieldError(mobileEl, "error-customer-mobile", "");
      }

      if (!villageVal) {
        setFieldError(villageEl, "error-village-mohalla", "कृपया गांव या मोहल्ले का नाम लिखें।");
        valid = false;
        firstInvalid = firstInvalid || villageEl;
      } else {
        setFieldError(villageEl, "error-village-mohalla", "");
      }

      if (!dateVal) {
        setFieldError(dateEl, "error-pickup-date", "कृपया पसंदीदा Pickup तारीख चुनें।");
        valid = false;
        firstInvalid = firstInvalid || dateEl;
      } else {
        setFieldError(dateEl, "error-pickup-date", "");
      }

      if (!addressVal) {
        setFieldError(addressEl, "error-full-address", "कृपया पूरा पता लिखें।");
        valid = false;
        firstInvalid = firstInvalid || addressEl;
      } else {
        setFieldError(addressEl, "error-full-address", "");
      }

      if (selectedCategories.length === 0) {
        setFieldError(null, "error-scrap-categories", "कृपया कम से कम एक कबाड़ की श्रेणी चुनें।");
        valid = false;
        if (!firstInvalid) {
          firstInvalid = form.querySelector('input[name="scrapCategory"]');
        }
      } else {
        setFieldError(null, "error-scrap-categories", "");
      }

      if (!qtyVal) {
        setFieldError(qtyEl, "error-approx-quantity", "कृपया कबाड़ की अनुमानित मात्रा लिखें।");
        valid = false;
        firstInvalid = firstInvalid || qtyEl;
      } else {
        setFieldError(qtyEl, "error-approx-quantity", "");
      }

      if (!valid) {
        if (firstInvalid && typeof firstInvalid.focus === "function") {
          firstInvalid.focus();
        }
        return;
      }

      // Format clear, structured Hindi WhatsApp booking message with ALL fields
      const formattedMessage = [
        `*नया कबाड़ Pickup अनुरोध — ${business.name || "अपना कबाड़ी वाला"}*`,
        `──────────────────`,
        `• *ग्राहक का नाम:* ${nameVal}`,
        `• *मोबाइल नंबर:* ${mobileVal}`,
        `• *गांव / मोहल्ला:* ${villageVal}`,
        `• *पूरा पता:* ${addressVal}`,
        `• *कबाड़ की श्रेणी:* ${selectedCategories.join(", ")}`,
        `• *अनुमानित मात्रा:* ${qtyVal}`,
        `• *पसंदीदा Pickup तारीख:* ${dateVal}`,
        `• *अतिरिक्त संदेश:* ${msgVal || "कोई नहीं"}`,
        `──────────────────`,
        `कृपया Pickup समय की पुष्टि करें। धन्यवाद!`
      ].join("\n");

      const waUrl = buildWhatsAppUrl(formattedMessage);

      // Show transparent handoff box (NEVER a fake booking confirmation message)
      if (directWaLink) {
        directWaLink.setAttribute("href", waUrl);
      }
      if (placeholderWarn) {
        placeholderWarn.textContent = hasPlaceholderWhatsAppNumber()
          ? "नोट: अभी config.js में प्लेसहोल्डर WhatsApp नंबर (91XXXXXXXXXX) सेट है। लाइव उपयोग के लिए अपना वास्तविक 10-अंकों का नंबर जोड़ें।"
          : "";
      }
      if (handoffBox) {
        handoffBox.classList.add("is-visible");
      }

      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }

  function setupContactForm() {
    const form = document.getElementById("contact-enquiry-form");
    if (!form) return;

    const nameEl = document.getElementById("contact-name");
    const phoneEl = document.getElementById("contact-phone");
    const msgEl = document.getElementById("contact-message");
    const handoffBox = document.getElementById("contact-whatsapp-handoff");
    const directWaLink = document.getElementById("contact-direct-wa-link");

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      let valid = true;

      const nameVal = nameEl.value.trim();
      const phoneVal = phoneEl.value.trim();
      const msgVal = msgEl.value.trim();

      if (!nameVal) {
        setFieldError(nameEl, "error-contact-name", "कृपया अपना नाम लिखें।");
        valid = false;
      } else {
        setFieldError(nameEl, "error-contact-name", "");
      }

      if (!validateIndianPhone(phoneVal)) {
        setFieldError(phoneEl, "error-contact-phone", "कृपया सही 10 अंकों का मोबाइल नंबर लिखें।");
        valid = false;
      } else {
        setFieldError(phoneEl, "error-contact-phone", "");
      }

      if (!msgVal) {
        setFieldError(msgEl, "error-contact-message", "कृपया अपना संदेश लिखें।");
        valid = false;
      } else {
        setFieldError(msgEl, "error-contact-message", "");
      }

      if (!valid) return;

      const formatted = [
        `*संपर्क पूछताछ — ${business.name || "अपना कबाड़ी वाला"}*`,
        `• *नाम:* ${nameVal}`,
        `• *मोबाइल नंबर:* ${phoneVal}`,
        `• *संदेश:* ${msgVal}`
      ].join("\n");

      const waUrl = buildWhatsAppUrl(formatted);
      if (directWaLink) {
        directWaLink.setAttribute("href", waUrl);
      }
      if (handoffBox) {
        handoffBox.classList.add("is-visible");
      }

      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }

  function setupScrollAnimations() {
    const revealItems = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      revealItems.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -10px 0px" }
    );

    revealItems.forEach((el) => observer.observe(el));
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindBusinessInfo();
    renderCategories();
    renderServiceAreasAndMap();
    renderReviews();
    setupMobileMenu();
    setupDateInputDefaults();
    setupBookingForm();
    setupContactForm();
    setupScrollAnimations();
  });
})();
