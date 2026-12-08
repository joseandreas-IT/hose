// =====================================================
// EDIT: Masukkan nomor WhatsApp Anda (format 628xxx tanpa + atau spasi)
// Contoh: "6281234567890"
// =====================================================
const WHATSAPP_NUMBER = "6285169074340";

document.addEventListener("DOMContentLoaded", () => {
  // 1. Tahun otomatis di footer
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Toggle menu navigasi di layar mobile
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Tab interaktif untuk Program Studi ITB Carnegie Campus
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const targetId = `panel-${button.dataset.tab}`;

      tabButtons.forEach((btn) => {
        btn.classList.remove("active");
        btn.setAttribute("aria-selected", "false");
      });

      tabPanels.forEach((panel) => {
        const isTarget = panel.id === targetId;
        panel.classList.toggle("active", isTarget);
        panel.hidden = !isTarget;
      });

      button.classList.add("active");
      button.setAttribute("aria-selected", "true");
    });
  });

  // 4. Otomatis pilih topik di form kontak saat tombol CTA diklik
  const topicSelect = document.getElementById("topic");
  const topicTriggers = document.querySelectorAll("[data-topic]");

  topicTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const chosenTopic = trigger.getAttribute("data-topic");
      if (topicSelect && chosenTopic) {
        const matchingOption = Array.from(topicSelect.options).find(
          (opt) => opt.value === chosenTopic
        );
        if (matchingOption) {
          topicSelect.value = chosenTopic;
        }
      }
    });
  });

  // 5. Kirim pesan cepat ke WhatsApp
  const waForm = document.getElementById("waForm");
  if (waForm) {
    waForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("senderName").value.trim();
      const topic = document.getElementById("topic").value;
      const message = document.getElementById("message").value.trim();

      const formattedText = [
        `Halo, saya ${name}.`,
        `Keperluan: ${topic}`,
        ``,
        `Pesan:`,
        message,
      ].join("\n");

      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        formattedText
      )}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }

  // 6. Modal Lightbox (Poster Resmi & Galeri Experience Marketing)
  const posterModal = document.getElementById("posterModal");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const openPosterBtn = document.getElementById("openPosterBtn");
  const posterThumbBtn = document.getElementById("posterThumbBtn");
  const closePosterBtn = document.getElementById("closePosterBtn");
  const posterBackdrop = document.getElementById("posterBackdrop");
  const galleryCards = document.querySelectorAll("[data-lightbox-src]");

  const openLightbox = (src, alt, caption) => {
    if (!posterModal) return;
    if (lightboxImage) {
      lightboxImage.src = src;
      lightboxImage.alt = alt || caption || "Pratinjau Gambar";
    }
    if (lightboxCaption) {
      lightboxCaption.textContent = caption || alt || "";
      lightboxCaption.hidden = !lightboxCaption.textContent;
    }
    posterModal.hidden = false;
    posterModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    if (!posterModal) return;
    posterModal.hidden = true;
    posterModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  const openOfficialPoster = () =>
    openLightbox(
      "assets/itbc-intake-2027.jpg",
      "Poster Resmi ITB Carnegie Campus Intake 2027/2028 50% Scholarship",
      "Poster Resmi ITB Carnegie Campus — Intake 2027/2028 (Beasiswa 50%)"
    );

  if (openPosterBtn) openPosterBtn.addEventListener("click", openOfficialPoster);
  if (posterThumbBtn) posterThumbBtn.addEventListener("click", openOfficialPoster);

  galleryCards.forEach((card) => {
    card.addEventListener("click", () => {
      const src = card.getAttribute("data-lightbox-src");
      const alt = card.getAttribute("data-lightbox-alt");
      if (src) openLightbox(src, alt, alt);
    });
  });

  if (closePosterBtn) closePosterBtn.addEventListener("click", closeLightbox);
  if (posterBackdrop) posterBackdrop.addEventListener("click", closeLightbox);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && posterModal && !posterModal.hidden) {
      closeLightbox();
    }
  });

  // 7. Animasi muncul saat scroll
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }
});
