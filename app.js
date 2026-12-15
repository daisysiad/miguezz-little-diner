/**
 * MIGUEZZ'S LITTLE DINER - INTERACTIVE LOGIC
 * Handles Entrance transition, Mobile Hamburger Menu, Indonesian Dish Gallery,
 * Appreciation Notes, Catering Order Slip, and Reserved Table Envelope.
 */
(function () {
  "use strict";

  const content = window.DINER_CONTENT;
  if (!content) return;

  /* --------------------------------------------------------------------------
     1. POPULATE EDITABLE TEXT CONTENT FROM DINER_CONTENT
     -------------------------------------------------------------------------- */
  function getNestedValue(obj, path) {
    return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : ""), obj);
  }

  document.querySelectorAll("[data-content]").forEach((el) => {
    const key = el.getAttribute("data-content");
    const val = getNestedValue(content, key);
    if (val) {
      el.innerHTML = val;
    }
  });

  // Populate Welcome Paragraphs
  const welcomeParaContainer = document.getElementById("welcome-paragraphs");
  if (welcomeParaContainer && Array.isArray(content.welcome.paragraphs)) {
    welcomeParaContainer.innerHTML = content.welcome.paragraphs
      .map((text) => `<p>${text}</p>`)
      .join("");
  }

  // Populate Letter Paragraphs
  const letterParaContainer = document.getElementById("letter-body-paragraphs");
  if (letterParaContainer && Array.isArray(content.letterSection.paragraphs)) {
    letterParaContainer.innerHTML = content.letterSection.paragraphs
      .map((text) => `<p>${text}</p>`)
      .join("");
  }

  /* --------------------------------------------------------------------------
     2. PAGE 01: THE ENTRANCE INTERACTION
     -------------------------------------------------------------------------- */
  const entranceOverlay = document.getElementById("page-entrance");
  const woodenDoors = document.getElementById("wooden-doors");
  const enterBtn = document.getElementById("enter-diner-btn");

  function openEntranceDoors() {
    if (!entranceOverlay) return;
    if (woodenDoors) {
      woodenDoors.classList.add("doors-opening");
    }
    setTimeout(() => {
      entranceOverlay.classList.add("is-hidden");
      document.body.classList.remove("entrance-locked", "drawer-open");
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      revealVisibleSections();
      updateActiveNav();
    }, 450);
  }

  function showEntranceOverlay() {
    if (!entranceOverlay) return;
    if (woodenDoors) {
      woodenDoors.classList.remove("doors-opening");
    }
    entranceOverlay.classList.remove("is-hidden");
    document.body.classList.add("entrance-locked");
  }

  if (enterBtn) {
    enterBtn.addEventListener("click", openEntranceDoors);
  }

  document.querySelectorAll('[data-action="show-entrance"]').forEach((btn) => {
    btn.addEventListener("click", () => {
      closeMobileDrawer();
      showEntranceOverlay();
    });
  });

  /* --------------------------------------------------------------------------
     3. MOBILE HAMBURGER NAVIGATION MENU
     -------------------------------------------------------------------------- */
  const hamburgerBtn = document.getElementById("hamburger-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");

  function openMobileDrawer() {
    if (!hamburgerBtn || !mobileDrawer) return;
    hamburgerBtn.setAttribute("aria-expanded", "true");
    hamburgerBtn.setAttribute("aria-label", "Tutup menu navigasi");
    mobileDrawer.hidden = false;
    document.body.classList.add("drawer-open");
  }

  function closeMobileDrawer() {
    if (!hamburgerBtn || !mobileDrawer) return;
    hamburgerBtn.setAttribute("aria-expanded", "false");
    hamburgerBtn.setAttribute("aria-label", "Buka menu navigasi");
    mobileDrawer.hidden = true;
    document.body.classList.remove("drawer-open");
  }

  if (hamburgerBtn && mobileDrawer) {
    hamburgerBtn.addEventListener("click", () => {
      const isExpanded = hamburgerBtn.getAttribute("aria-expanded") === "true";
      if (isExpanded) {
        closeMobileDrawer();
      } else {
        openMobileDrawer();
      }
    });

    // Auto-close drawer when any navigation link or button is selected
    mobileDrawer.querySelectorAll(".mobile-nav-item").forEach((item) => {
      item.addEventListener("click", () => {
        closeMobileDrawer();
      });
    });

    // Close drawer if tapping outside header/drawer on mobile
    document.addEventListener("click", (e) => {
      const isExpanded = hamburgerBtn.getAttribute("aria-expanded") === "true";
      if (isExpanded && !e.target.closest("#site-header")) {
        closeMobileDrawer();
      }
    });

    // Close drawer if Escape key is pressed
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeMobileDrawer();
        closeAllModals();
      }
    });
  }

  /* --------------------------------------------------------------------------
     4. PAGE 03: INDONESIAN CULINARY GALLERY & CUSTOM ILLUSTRATIONS
     -------------------------------------------------------------------------- */
  function getDishIllustrationSVG(type) {
    switch (type) {
      case "tumpeng":
        return `
          <svg class="dish-illustration-svg" viewBox="0 0 240 145" fill="none" aria-hidden="true">
            <ellipse cx="120" cy="118" rx="94" ry="18" fill="#DFC99B" stroke="#80664C" stroke-width="1.6"/>
            <ellipse cx="120" cy="115" rx="84" ry="14" fill="#68734D"/>
            <path d="M84 114L120 32L156 114H84Z" fill="#DFAA3E" stroke="#80664C" stroke-width="1.6" stroke-linejoin="round"/>
            <path d="M108 58L120 32L132 58C124 62 116 62 108 58Z" fill="#68734D"/>
            <circle cx="66" cy="112" r="11" fill="#B8755B" stroke="#80664C" stroke-width="1.2"/>
            <circle cx="174" cy="112" r="11" fill="#B8755B" stroke="#80664C" stroke-width="1.2"/>
            <ellipse cx="88" cy="116" rx="13" ry="7" fill="#80664C"/>
            <ellipse cx="152" cy="116" rx="13" ry="7" fill="#B49A67"/>
            <circle cx="120" cy="118" r="8" fill="#B8755B"/>
          </svg>`;
      case "nasikotak":
        return `
          <svg class="dish-illustration-svg" viewBox="0 0 240 145" fill="none" aria-hidden="true">
            <rect x="44" y="42" width="152" height="78" rx="4" fill="#FAF6EE" stroke="#80664C" stroke-width="1.8"/>
            <rect x="52" y="50" width="136" height="62" rx="2" fill="#68734D" fill-opacity="0.22" stroke="#68734D" stroke-width="1.2"/>
            <circle cx="86" cy="81" r="22" fill="#FAF6EE" stroke="#80664C" stroke-width="1.3"/>
            <rect x="118" y="56" width="28" height="22" rx="3" fill="#B8755B" stroke="#80664C" stroke-width="1.2"/>
            <rect x="152" y="56" width="28" height="22" rx="3" fill="#B49A67" stroke="#80664C" stroke-width="1.2"/>
            <rect x="118" y="84" width="28" height="22" rx="3" fill="#68734D" stroke="#4F583A" stroke-width="1.2"/>
            <circle cx="166" cy="95" r="9" fill="#B8755B"/>
          </svg>`;
      case "soto":
        return `
          <svg class="dish-illustration-svg" viewBox="0 0 240 145" fill="none" aria-hidden="true">
            <path d="M62 66h116c0 34-22 52-58 52s-58-18-58-52Z" fill="#FAF6EE" stroke="#80664C" stroke-width="1.8"/>
            <ellipse cx="120" cy="66" rx="58" ry="13" fill="#E3B95F" stroke="#80664C" stroke-width="1.5"/>
            <ellipse cx="106" cy="65" rx="14" ry="5" fill="#FAF6EE"/>
            <circle cx="136" cy="67" r="6" fill="#68734D"/>
            <path d="M98 44c-4-8 4-14 0-22M120 40c-4-8 4-14 0-22M142 44c-4-8 4-14 0-22" stroke="#80664C" stroke-width="1.5" stroke-linecap="round"/>
            <ellipse cx="120" cy="121" rx="34" ry="5" fill="#B49A67" fill-opacity="0.45"/>
          </svg>`;
      case "lemper":
        return `
          <svg class="dish-illustration-svg" viewBox="0 0 240 145" fill="none" aria-hidden="true">
            <ellipse cx="120" cy="112" rx="82" ry="15" fill="#FAF6EE" stroke="#80664C" stroke-width="1.6"/>
            <g transform="rotate(-8 115 78)">
              <rect x="64" y="64" width="102" height="28" rx="8" fill="#68734D" stroke="#4F583A" stroke-width="1.6"/>
              <line x1="82" y1="64" x2="82" y2="92" stroke="#80664C" stroke-width="2"/>
              <line x1="148" y1="64" x2="148" y2="92" stroke="#80664C" stroke-width="2"/>
            </g>
            <g transform="rotate(6 125 96)">
              <rect x="74" y="84" width="102" height="28" rx="8" fill="#7D8A5E" stroke="#4F583A" stroke-width="1.6"/>
              <line x1="92" y1="84" x2="92" y2="112" stroke="#80664C" stroke-width="2"/>
              <line x1="158" y1="84" x2="158" y2="112" stroke="#80664C" stroke-width="2"/>
            </g>
          </svg>`;
      case "rumahan":
        return `
          <svg class="dish-illustration-svg" viewBox="0 0 240 145" fill="none" aria-hidden="true">
            <ellipse cx="120" cy="84" rx="76" ry="38" fill="#FAF6EE" stroke="#80664C" stroke-width="1.8"/>
            <ellipse cx="120" cy="84" rx="62" ry="29" stroke="#B49A67" stroke-width="1"/>
            <circle cx="96" cy="84" r="18" fill="#F5F0E5" stroke="#80664C" stroke-width="1.2"/>
            <ellipse cx="136" cy="74" rx="14" ry="10" fill="#B8755B" stroke="#80664C" stroke-width="1.2"/>
            <rect x="126" y="88" width="22" height="14" rx="2" fill="#B49A67" stroke="#80664C" stroke-width="1.2"/>
            <circle cx="156" cy="92" r="7" fill="#68734D"/>
          </svg>`;
      default:
        return `
          <svg class="dish-illustration-svg" viewBox="0 0 240 145" fill="none" aria-hidden="true">
            <ellipse cx="120" cy="112" rx="80" ry="14" fill="#FAF6EE" stroke="#80664C" stroke-width="1.6"/>
            <path d="M68 98L96 64H152L130 98H68Z" fill="#6E4A35" stroke="#4A3122" stroke-width="1.5" stroke-linejoin="round"/>
            <path d="M130 98L152 64V86L130 110V98Z" fill="#563827" stroke="#4A3122" stroke-width="1.5" stroke-linejoin="round"/>
            <path d="M134 94L156 66L176 94H134Z" fill="#F4DFB6" stroke="#80664C" stroke-width="1.4" stroke-linejoin="round"/>
          </svg>`;
    }
  }

  const dishesGrid = document.getElementById("dishes-grid");
  const dishModal = document.getElementById("dish-modal");
  const dishModalBody = document.getElementById("dish-modal-body");

  function renderDishes(filterCategory) {
    if (!dishesGrid) return;
    const list =
      filterCategory === "all"
        ? content.dishes.items
        : content.dishes.items.filter((item) => item.category === filterCategory);

    dishesGrid.innerHTML = list
      .map(
        (dish) => `
        <article class="dish-plate-card" tabindex="0" role="button" data-dish-id="${dish.id}" aria-label="Buka detail ${dish.title}">
          <div class="dish-visual-box">
            ${dish.tag ? `<span class="dish-badge">${dish.tag}</span>` : ""}
            ${getDishIllustrationSVG(dish.illustrationType)}
          </div>
          <div class="dish-card-body">
            <h3 class="dish-title">${dish.title}</h3>
            <p class="dish-subtitle">${dish.subtitle}</p>
            <p class="dish-personal-remark">${dish.remark}</p>
            <div class="dish-lauk-pills">
              ${dish.sideDishes.map((lauk) => `<span class="lauk-pill">${lauk}</span>`).join("")}
            </div>
          </div>
        </article>
      `
      )
      .join("");

    dishesGrid.querySelectorAll(".dish-plate-card").forEach((card) => {
      const openHandler = () => {
        const id = card.getAttribute("data-dish-id");
        const found = content.dishes.items.find((d) => d.id === id);
        if (found) openDishModal(found);
      };
      card.addEventListener("click", openHandler);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openHandler();
        }
      });
    });
  }

  function openDishModal(dish) {
    if (!dishModal || !dishModalBody) return;
    dishModalBody.innerHTML = `
      ${dish.tag ? `<span class="eyebrow-tag">${dish.tag}</span>` : ""}
      <h3 id="dish-modal-title" class="editorial-heading" style="font-size:1.75rem;">${dish.title}</h3>
      <div class="dish-visual-box" style="margin:14px 0; border-radius:4px;">
        ${getDishIllustrationSVG(dish.illustrationType)}
      </div>
      <p style="margin:0 0 12px; color:var(--brown);">${dish.subtitle}</p>
      <div class="dish-personal-remark" style="margin-bottom:14px;">
        <strong>Catatan Dede:</strong> ${dish.remark}
      </div>
      <p style="font-family:var(--font-mono); font-size:0.8rem; color:var(--olive-dark); margin:0 0 10px;">
        Penyajian: ${dish.servingNote}
      </p>
      <div class="dish-lauk-pills">
        ${dish.sideDishes.map((lauk) => `<span class="lauk-pill">${lauk}</span>`).join("")}
      </div>
    `;
    dishModal.hidden = false;
  }

  document.querySelectorAll(".filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".filter-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      renderDishes(tab.getAttribute("data-filter"));
    });
  });

  renderDishes("all");

  /* --------------------------------------------------------------------------
     5. PAGE 04: CATATAN DARI DAPUR (APPRECIATION NOTICEBOARD)
     -------------------------------------------------------------------------- */
  const notesBoard = document.getElementById("notes-board");
  const noteModal = document.getElementById("note-modal");
  const noteModalBody = document.getElementById("note-modal-body");

  if (notesBoard && Array.isArray(content.notes.items)) {
    notesBoard.innerHTML = content.notes.items
      .map(
        (note) => `
        <button type="button" class="kitchen-note-card" data-note-id="${note.id}">
          <span class="note-pin ${note.pinColor}" aria-hidden="true"></span>
          <span class="note-meta-label">${note.label}</span>
          <h3 class="note-card-title">${note.title}</h3>
          <p class="note-card-preview">${note.preview}</p>
          <span class="note-open-hint">Klik buat baca catatan lengkap &rarr;</span>
        </button>
      `
      )
      .join("");

    notesBoard.querySelectorAll(".kitchen-note-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        const noteId = btn.getAttribute("data-note-id");
        const found = content.notes.items.find((n) => n.id === noteId);
        if (found && noteModal && noteModalBody) {
          noteModalBody.innerHTML = `
            <span class="eyebrow-tag">${found.label}</span>
            <h3 id="note-modal-title" class="editorial-heading" style="font-size:1.75rem;">${found.title}</h3>
            <p style="font-size:1.03rem; line-height:1.75; color:var(--brown-dark); margin:14px 0 18px;">
              ${found.fullText}
            </p>
            <p class="handwritten-annotation" style="margin:0;">${found.footerTag}</p>
          `;
          noteModal.hidden = false;
        }
      });
    });
  }

  /* Modal Close Handlers */
  function closeAllModals() {
    if (dishModal) dishModal.hidden = true;
    if (noteModal) noteModal.hidden = true;
  }

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", () => {
      const targetId = el.getAttribute("data-close-modal");
      const targetModal = document.getElementById(targetId);
      if (targetModal) targetModal.hidden = true;
    });
  });

  /* --------------------------------------------------------------------------
     6. PAGE 05: PESANAN KHUSUS (INTERACTIVE CATERING ORDER SLIP)
     -------------------------------------------------------------------------- */
  const receiptItemsList = document.getElementById("receipt-items-list");
  const receiptItemCode = document.getElementById("receipt-item-code");
  const receiptItemTitle = document.getElementById("receipt-item-title");
  const receiptItemMessage = document.getElementById("receipt-item-message");
  const receiptItemAnnotation = document.getElementById("receipt-item-annotation");

  function selectReceiptItem(index) {
    const item = content.receipt.items[index];
    if (!item) return;

    if (receiptItemCode) receiptItemCode.textContent = `#ITEM-${item.code}`;
    if (receiptItemTitle) receiptItemTitle.textContent = item.name;
    if (receiptItemMessage) receiptItemMessage.textContent = item.note;
    if (receiptItemAnnotation) receiptItemAnnotation.textContent = item.annotation;

    if (receiptItemsList) {
      receiptItemsList.querySelectorAll(".slip-item-btn").forEach((btn, idx) => {
        const isSelected = idx === index;
        btn.classList.toggle("is-selected", isSelected);
        btn.setAttribute("aria-selected", isSelected ? "true" : "false");
      });
    }
  }

  if (receiptItemsList && Array.isArray(content.receipt.items)) {
    receiptItemsList.innerHTML = content.receipt.items
      .map(
        (item, idx) => `
        <li>
          <button type="button" class="slip-item-btn ${idx === 0 ? "is-selected" : ""}" role="option" aria-selected="${idx === 0 ? "true" : "false"}" data-receipt-idx="${idx}">
            <span>${item.code}. ${item.name}</span>
            <span class="slip-item-qty">[${item.qty}]</span>
          </button>
        </li>
      `
      )
      .join("");

    receiptItemsList.querySelectorAll(".slip-item-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-receipt-idx"));
        selectReceiptItem(idx);
      });
    });

    selectReceiptItem(0);
  }

  /* --------------------------------------------------------------------------
     7. PAGE 06: MEJA UNTUK BUBU (INTERACTIVE ENVELOPE & LETTER)
     -------------------------------------------------------------------------- */
  const vintageEnvelope = document.getElementById("vintage-envelope");
  const toggleLetterBtn = document.getElementById("toggle-letter-btn");
  const foldLetterBtn = document.getElementById("fold-letter-btn");
  const letterSheet = document.getElementById("letter-sheet");

  function openEnvelopeLetter() {
    if (!vintageEnvelope || !letterSheet || !toggleLetterBtn) return;
    vintageEnvelope.classList.add("is-open");
    letterSheet.hidden = false;
    toggleLetterBtn.setAttribute("aria-expanded", "true");
    const sealText = toggleLetterBtn.querySelector(".wax-seal-circle");
    if (sealText) sealText.textContent = "Terbuka";
  }

  function closeEnvelopeLetter() {
    if (!vintageEnvelope || !letterSheet || !toggleLetterBtn) return;
    vintageEnvelope.classList.remove("is-open");
    letterSheet.hidden = true;
    toggleLetterBtn.setAttribute("aria-expanded", "false");
    const sealText = toggleLetterBtn.querySelector(".wax-seal-circle");
    if (sealText) sealText.textContent = "Buka";
  }

  if (toggleLetterBtn) {
    toggleLetterBtn.addEventListener("click", () => {
      const isOpen = toggleLetterBtn.getAttribute("aria-expanded") === "true";
      if (isOpen) {
        closeEnvelopeLetter();
      } else {
        openEnvelopeLetter();
      }
    });
  }

  if (foldLetterBtn) {
    foldLetterBtn.addEventListener("click", closeEnvelopeLetter);
  }

  /* --------------------------------------------------------------------------
     8. ACTIVE NAVIGATION HIGHLIGHT ON SCROLL
     -------------------------------------------------------------------------- */
  const sections = document.querySelectorAll("main section[id]");
  const navAnchors = document.querySelectorAll('.desktop-nav a[href^="#"], .mobile-nav-list a[href^="#"]');

  function revealVisibleSections() {
    const triggerBottom = window.innerHeight * 0.92;
    sections.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top < triggerBottom || window.scrollY < 80) {
        sec.classList.add("is-visible");
      }
    });
  }

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    sections.forEach((sec) => sectionObserver.observe(sec));
  }

  function updateActiveNav() {
    let currentId = "sugeng-rawuh";
    const scrollPosition = window.scrollY + 150;

    sections.forEach((sec) => {
      if (scrollPosition >= sec.offsetTop) {
        currentId = sec.getAttribute("id");
      }
    });

    navAnchors.forEach((a) => {
      const hrefId = a.getAttribute("href").replace("#", "");
      a.classList.toggle("active", hrefId === currentId);
    });
  }

  window.addEventListener("scroll", () => {
    updateActiveNav();
    revealVisibleSections();
  }, { passive: true });

  revealVisibleSections();
  updateActiveNav();
})();
