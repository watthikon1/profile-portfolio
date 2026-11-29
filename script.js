// ==========================================================================
// Minimal Profile & Portfolio Script
// จัดการเปิด/ปิด Modal ดูรายละเอียดผลงาน และปุ่มคัดลอกอีเมล
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // --- Modal รายละเอียดผลงาน ---
  const modal = document.getElementById("work-modal");
  const modalImage = document.getElementById("modal-image");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalDescription = document.getElementById("modal-description");
  const modalTags = document.getElementById("modal-tags");
  const modalLink = document.getElementById("modal-link");
  const closeBtn = document.getElementById("modal-close-btn");

  const openWorkModal = (card) => {
    const { title, category, image, description, tags, link } = card.dataset;

    modalTitle.textContent = title || "";
    modalCategory.textContent = category || "";
    modalDescription.textContent = description || "";
    modalImage.src = image || "";
    modalImage.alt = title ? `ภาพตัวอย่างผลงาน ${title}` : "";

    modalTags.innerHTML = "";
    if (tags) {
      tags.split(",").forEach((tag) => {
        const span = document.createElement("span");
        span.textContent = tag.trim();
        modalTags.appendChild(span);
      });
    }

    if (link) {
      modalLink.href = link;
      modalLink.hidden = false;
    } else {
      modalLink.hidden = true;
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };

  const closeWorkModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  document.querySelectorAll(".work-card").forEach((card) => {
    card.addEventListener("click", () => openWorkModal(card));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openWorkModal(card);
      }
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeWorkModal);
  }

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeWorkModal();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal && !modal.hidden) {
      closeWorkModal();
    }
  });

  // --- ปุ่มคัดลอกอีเมล ---
  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.dataset.email;
      const originalText = copyEmailBtn.textContent;

      try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.textContent = "คัดลอกแล้ว ✓";
      } catch {
        copyEmailBtn.textContent = email;
      }

      setTimeout(() => {
        copyEmailBtn.textContent = originalText;
      }, 2000);
    });
  }
});
