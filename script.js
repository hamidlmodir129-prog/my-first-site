// Feature-detect native Popover API and load polyfill only when needed
if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
  import("https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js");
}

const header = document.getElementById("site-header");
const headerInner = document.getElementById("header-inner");
const menu = document.getElementById("site-menu");

if (header && headerInner && menu) {
  let lastCollapsedWidth = 0;

  const updateNavLayout = () => {
    const wasWide = header.classList.contains("is-wide");
    const wasOpen = !wasWide && menu.matches(":popover-open");

    if (!wasWide && header.clientWidth <= lastCollapsedWidth) {
      return;
    }

    header.classList.add("is-measuring");
    header.classList.add("is-wide");
    menu.removeAttribute("popover");

    const fitsInline = headerInner.scrollWidth <= headerInner.clientWidth + 1;

    if (fitsInline) {
      lastCollapsedWidth = 0;
    } else {
      header.classList.remove("is-wide");
      menu.setAttribute("popover", "auto");
      lastCollapsedWidth = header.clientWidth;
      if (wasOpen && typeof menu.showPopover === "function") {
        menu.showPopover();
      }
    }

    requestAnimationFrame(() => {
      header.classList.remove("is-measuring");
    });
  };

  const observer = new ResizeObserver(updateNavLayout);
  observer.observe(header);
  observer.observe(menu);
  updateNavLayout();

  // Close mobile popover when clicking a section link
  menu.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (link && !header.classList.contains("is-wide") && typeof menu.hidePopover === "function") {
      menu.hidePopover();
    }
  });
}

// Contact form feedback
const form = document.getElementById("contact-form");
const emailInput = document.getElementById("email-input");
const feedback = document.getElementById("form-feedback");

if (form && emailInput && feedback) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = emailInput.value.trim();

    if (!value || !emailInput.checkValidity()) {
      feedback.textContent = "يرجى إدخال بريد إلكتروني صحيح.";
      feedback.classList.add("is-error");
      emailInput.focus();
      return;
    }

    feedback.classList.remove("is-error");
    feedback.textContent = "شكراً لك! تم استلام بريدك بنجاح وسنتواصل معك قريباً.";
    form.reset();
  });
}
