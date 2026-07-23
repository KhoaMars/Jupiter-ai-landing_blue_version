(() => {
  const focusableSelector = [
    "a[href]",
    "button:not([disabled])",
    "input:not([disabled])",
    "select:not([disabled])",
    "textarea:not([disabled])",
    "[tabindex]:not([tabindex='-1'])",
  ].join(",");

  const returnFocus = new WeakMap();
  const previousOverflow = new WeakMap();

  function resolveTarget(value) {
    if (!value) return null;
    return document.getElementById(value.replace(/^#/, ""));
  }

  function lockDocument(layer) {
    previousOverflow.set(layer, document.body.style.overflow);
    document.body.style.overflow = "hidden";
  }

  function unlockDocument(layer) {
    document.body.style.overflow = previousOverflow.get(layer) ?? "";
  }

  function openLayer(layer, trigger) {
    if (!layer) return;
    returnFocus.set(layer, trigger ?? document.activeElement);
    layer.hidden = false;
    lockDocument(layer);
    requestAnimationFrame(() => {
      layer.querySelector(focusableSelector)?.focus();
    });
  }

  function closeLayer(layer) {
    if (!layer) return;
    layer.hidden = true;
    unlockDocument(layer);
    const trigger = returnFocus.get(layer);
    if (trigger instanceof HTMLElement) trigger.focus();
  }

  function trapFocus(event, layer) {
    if (event.key !== "Tab") return;
    const focusable = [...layer.querySelectorAll(focusableSelector)].filter(
      (element) => element instanceof HTMLElement && element.offsetParent !== null,
    );
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  document.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    const passwordToggle = target.closest("[data-ui-password-toggle]");
    if (passwordToggle) {
      const input = resolveTarget(passwordToggle.getAttribute("data-ui-password-toggle"));
      if (!(input instanceof HTMLInputElement)) return;
      const reveal = input.type === "password";
      input.type = reveal ? "text" : "password";
      passwordToggle.setAttribute("aria-pressed", String(reveal));
      passwordToggle.setAttribute(
        "aria-label",
        reveal
          ? passwordToggle.getAttribute("data-ui-label-hide") || "Hide password"
          : passwordToggle.getAttribute("data-ui-label-show") || "Show password",
      );
      const use = passwordToggle.querySelector("use");
      if (use) {
        const sprite = passwordToggle.getAttribute("data-ui-icon-sprite") || "./design-system/icons.svg";
        use.setAttribute("href", `${sprite}#ui-icon-${reveal ? "eye-off" : "eye"}`);
      }
      return;
    }

    const modalTrigger = target.closest("[data-ui-modal-open]");
    if (modalTrigger) {
      openLayer(resolveTarget(modalTrigger.getAttribute("data-ui-modal-open")), modalTrigger);
      return;
    }

    const modalClose = target.closest("[data-ui-modal-close]");
    if (modalClose) {
      closeLayer(modalClose.closest(".ui-modal"));
      const toastId = modalClose.getAttribute("data-ui-toast-open");
      const toast = resolveTarget(toastId);
      if (toast) toast.hidden = false;
      return;
    }

    const drawerTrigger = target.closest("[data-ui-drawer-open]");
    if (drawerTrigger) {
      openLayer(resolveTarget(drawerTrigger.getAttribute("data-ui-drawer-open")), drawerTrigger);
      return;
    }

    const drawerClose = target.closest("[data-ui-drawer-close]");
    if (drawerClose) {
      closeLayer(drawerClose.closest(".ui-drawer"));
      return;
    }

    const toastTrigger = target.closest("[data-ui-toast-open]");
    if (toastTrigger) {
      const toast = resolveTarget(toastTrigger.getAttribute("data-ui-toast-open"));
      if (toast) toast.hidden = false;
      return;
    }

    const toastClose = target.closest("[data-ui-toast-close]");
    if (toastClose) {
      const toast = toastClose.closest(".ui-toast");
      if (toast) toast.hidden = true;
      return;
    }

    const dismiss = target.closest("[data-ui-dismiss]");
    if (dismiss) {
      const dismissTarget = resolveTarget(dismiss.getAttribute("data-ui-dismiss")) ?? dismiss.parentElement;
      dismissTarget?.remove();
    }
  });

  document.querySelectorAll("[data-ui-switch]").forEach((control) => {
    control.addEventListener("click", () => {
      const checked = control.getAttribute("aria-checked") !== "true";
      control.setAttribute("aria-checked", String(checked));
      control.classList.toggle("is-on", checked);
      control.dispatchEvent(new CustomEvent("ui:change", { bubbles: true, detail: { checked } }));
    });
  });

  document.querySelectorAll("[data-ui-tabs]").forEach((tabList) => {
    const tabs = [...tabList.querySelectorAll("[role='tab']")];

    function activate(tab, moveFocus = false) {
      tabs.forEach((item) => {
        const active = item === tab;
        item.setAttribute("aria-selected", String(active));
        item.setAttribute("tabindex", active ? "0" : "-1");
        const panel = resolveTarget(item.getAttribute("aria-controls"));
        if (panel) panel.hidden = !active;
      });
      if (moveFocus) tab.focus();
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activate(tab));
      tab.addEventListener("keydown", (event) => {
        if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
        event.preventDefault();
        let nextIndex = index;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
        if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
        if (event.key === "Home") nextIndex = 0;
        if (event.key === "End") nextIndex = tabs.length - 1;
        activate(tabs[nextIndex], true);
      });
    });
  });

  document.addEventListener("keydown", (event) => {
    const activeLayer = [...document.querySelectorAll(".ui-modal:not([hidden]), .ui-drawer:not([hidden])")].at(-1);
    if (!activeLayer) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeLayer(activeLayer);
      return;
    }
    trapFocus(event, activeLayer);
  });

  window.WebUIMaster = Object.freeze({
    openModal(id, trigger) { openLayer(resolveTarget(id), trigger); },
    closeModal(id) { closeLayer(resolveTarget(id)); },
    openDrawer(id, trigger) { openLayer(resolveTarget(id), trigger); },
    closeDrawer(id) { closeLayer(resolveTarget(id)); },
    showToast(id) { const toast = resolveTarget(id); if (toast) toast.hidden = false; },
    hideToast(id) { const toast = resolveTarget(id); if (toast) toast.hidden = true; },
  });
})();
