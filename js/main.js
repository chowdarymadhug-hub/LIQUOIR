"use strict";
const expressions = {
  whisky: {
    name: "Cinder & Oak",
    category: "Whisky",
    image: "assets/images/products/whisky.webp",
    description:
      "A warm amber concept expression with a rounded, gently smoky character.",
    aroma: "Vanilla, caramel and toasted oak",
    palate: "Warm malt, mellow spice and caramel",
    finish: "Dry oak with a soft smoky note",
    spec: "42% ABV / 750 ml",
  },
  gin: {
    name: "Verdant No. 7",
    category: "Gin",
    image: "assets/images/products/gin.webp",
    description:
      "A botanical concept expression built around fresh, green aromatic notes.",
    aroma: "Juniper, lemon zest and garden herbs",
    palate: "Crisp citrus and botanical spice",
    finish: "Clean, dry and herbal",
    spec: "40% ABV / 750 ml",
  },
  vodka: {
    name: "Veil",
    category: "Vodka",
    image: "assets/images/products/vodka.webp",
    description:
      "A restrained, clear concept expression with a smooth and crisp character.",
    aroma: "Subtle grain and fresh mineral notes",
    palate: "Soft texture and delicate grain",
    finish: "Clean, cool and crisp",
    spec: "40% ABV / 750 ml",
  },
};
const navigation = document.querySelector("#navigation");
const menuToggle = document.querySelector(".menu-toggle");
const siteHeader = document.querySelector(".site-header");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const desktopMotion = window.matchMedia(
  "(min-width: 801px) and (pointer: fine)",
);

function setMenu(open) {
  if (!navigation || !menuToggle) return;
  navigation.classList.toggle("is-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute(
    "aria-label",
    open ? "Close navigation" : "Open navigation",
  );
  menuToggle.querySelector("img").src = open
    ? "assets/icons/x.svg"
    : "assets/icons/menu.svg";
}
menuToggle?.addEventListener("click", () =>
  setMenu(!navigation.classList.contains("is-open")),
);
navigation?.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navigation?.classList.contains("is-open")) {
    setMenu(false);
    menuToggle.focus();
  }
});

const filters = [...document.querySelectorAll(".filter")];
const cards = [...document.querySelectorAll(".product")];
const search = document.querySelector("#product-search");
const emptyState = document.querySelector("#empty-state");
const results = document.querySelector("#results");
let selectedCategory = "all";

function applyFilters() {
  if (!search) return;
  const query = search.value.trim().toLowerCase();
  let count = 0;
  cards.forEach((card) => {
    const matches =
      (selectedCategory === "all" ||
        card.dataset.category === selectedCategory) &&
      card.dataset.search.includes(query);
    card.hidden = !matches;
    if (matches) count += 1;
  });
  results.textContent =
    count === 1 ? "Showing 1 expression" : `Showing ${count} expressions`;
  emptyState.hidden = count !== 0;
}
function selectCategory(category) {
  selectedCategory = category;
  filters.forEach((button) => {
    const active = button.dataset.category === category;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  applyFilters();
}
filters.forEach((button) =>
  button.addEventListener("click", () =>
    selectCategory(button.dataset.category),
  ),
);
search?.addEventListener("input", applyFilters);
document.querySelector("#reset-filters")?.addEventListener("click", () => {
  search.value = "";
  selectCategory("all");
  filters[0].focus();
});
document.querySelectorAll("[data-category-link]").forEach((link) => {
  link.addEventListener("click", () => {
    if (search) search.value = "";
    selectCategory(link.dataset.categoryLink);
  });
});

const productDialog = document.querySelector("#product-dialog");
const expressionIds = Object.keys(expressions);
let currentProduct = expressionIds[0];
let switchTimer;
function showProduct(id) {
  const item = expressions[id];
  if (!item || !productDialog) return;
  currentProduct = id;
  const image = document.querySelector("#dialog-image");
  image.src = item.image;
  image.alt = `${item.name} concept bottle`;
  Object.entries({
    "dialog-category": item.category,
    "dialog-title": item.name,
    "dialog-intro": item.description,
    "dialog-aroma": item.aroma,
    "dialog-palate": item.palate,
    "dialog-finish": item.finish,
    "dialog-spec": item.spec,
  }).forEach(([elementId, value]) => {
    document.getElementById(elementId).textContent = value;
  });
  document.querySelector("#dialog-position").textContent =
    `${expressionIds.indexOf(id) + 1} / ${expressionIds.length}`;
  const layout = productDialog.querySelector(".dialog-layout");
  if (!productDialog.open) {
    productDialog.showModal();
    return;
  }
  layout.classList.remove("is-switching");
  clearTimeout(switchTimer);
  requestAnimationFrame(() => {
    layout.classList.add("is-switching");
    switchTimer = setTimeout(
      () => layout.classList.remove("is-switching"),
      450,
    );
  });
}
function switchProduct(direction) {
  const index = expressionIds.indexOf(currentProduct);
  const next =
    (index + direction + expressionIds.length) % expressionIds.length;
  showProduct(expressionIds[next]);
}
document
  .querySelectorAll("[data-product]")
  .forEach((button) =>
    button.addEventListener("click", () => showProduct(button.dataset.product)),
  );
productDialog
  ?.querySelector(".dialog-close")
  .addEventListener("click", () => productDialog.close());
productDialog
  ?.querySelector(".product-prev")
  .addEventListener("click", () => switchProduct(-1));
productDialog
  ?.querySelector(".product-next")
  .addEventListener("click", () => switchProduct(1));
productDialog?.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    switchProduct(event.key === "ArrowLeft" ? -1 : 1);
  }
});
function closeOnBackdrop(dialog) {
  dialog?.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom
    )
      dialog.close();
  });
}
closeOnBackdrop(productDialog);
document
  .querySelector("#print-guide")
  ?.addEventListener("click", () => window.print());

const searchDialog = document.querySelector("#search-dialog");
const overlayInput = document.querySelector("#overlay-search");
const overlayResults = document.querySelector("#overlay-results");
const overlayStatus = document.querySelector("#overlay-status");
function renderOverlayResults() {
  const query = overlayInput.value.trim().toLowerCase();
  const matching = expressionIds.filter((id) => {
    const item = expressions[id];
    const haystack = [
      item.name,
      item.category,
      item.description,
      item.aroma,
      item.palate,
      item.finish,
      item.spec,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(query);
  });
  overlayStatus.textContent =
    matching.length === 1
      ? "1 matching expression"
      : `${matching.length} matching expressions`;
  overlayResults.replaceChildren();
  if (matching.length === 0) {
    const message = document.createElement("p");
    message.className = "overlay-status";
    message.textContent =
      "No matches. Try a category, product name or tasting note.";
    overlayResults.append(message);
    return;
  }
  matching.forEach((id) => {
    const item = expressions[id];
    const button = document.createElement("button");
    button.type = "button";
    button.className = "overlay-result";
    const image = new Image();
    image.src = item.image;
    image.alt = "";
    image.width = 58;
    image.height = 70;
    const copy = document.createElement("span");
    const title = document.createElement("strong");
    title.textContent = item.name;
    const details = document.createElement("small");
    details.textContent = item.category + " · " + item.spec;
    copy.append(title, details);
    const arrow = new Image();
    arrow.src = "assets/icons/arrow-up-right.svg";
    arrow.alt = "";
    arrow.width = 20;
    arrow.height = 20;
    button.append(image, copy, arrow);
    button.addEventListener("click", () => {
      searchDialog.close();
      showProduct(id);
    });
    overlayResults.append(button);
  });
}
document.querySelector(".header-search")?.addEventListener("click", () => {
  if (!searchDialog) return;
  setMenu(false);
  overlayInput.value = "";
  renderOverlayResults();
  searchDialog.showModal();
  overlayInput.focus();
});
overlayInput?.addEventListener("input", renderOverlayResults);
searchDialog
  ?.querySelector(".search-close")
  .addEventListener("click", () => searchDialog.close());
searchDialog?.querySelector(".search-all").addEventListener("click", () => {
  searchDialog.close();
  if (search) search.value = "";
  selectCategory("all");
});
closeOnBackdrop(searchDialog);
searchDialog?.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  event.preventDefault();
  event.stopPropagation();
  searchDialog.close();
});

// Scale presets shared by all scroll-controlled image compositions.
const scalePresets = Object.freeze({
  "scale-in": { start: 0.75, peak: 1, end: 1 },
  "scale-out": { start: 1, peak: 1, end: 0.8 },
  "soft-zoom": { start: 1, peak: 1.12, end: 1.04 },
  "cinematic-zoom": { start: 1.25, peak: 1, end: 1 },
  "product-hover": { start: 1, peak: 1.12, end: 1 },
  "editorial-reveal": { start: 1.18, peak: 1.09, end: 1 },
  "depth-scale": { start: 1, peak: 1.08, end: 1 },
});
const hero = document.querySelector(".hero");
const story = document.querySelector(".scale-story");
const storyStage = story?.querySelector(".scale-story-stage");
const navLinks = [...document.querySelectorAll("#navigation a")];
const navSections = navLinks
  .map((link) => ({
    link,
    section: document.getElementById(link.hash.slice(1)),
  }))
  .filter((entry) => entry.section);
const scaleTargets = new Map();
const activeScaleTargets = new Set();
const pinnedStory = window.matchMedia("(min-width: 901px)");
function clamp(value, low = 0, high = 1) {
  return Math.min(high, Math.max(low, value));
}
function mix(start, end, progress) {
  return start + (end - start) * progress;
}
function smoothStep(progress) {
  return progress * progress * (3 - 2 * progress);
}
function evaluatePreset(preset, progress, amplitude = 1) {
  const scale =
    progress <= 0.5
      ? mix(preset.start, preset.peak, smoothStep(progress * 2))
      : mix(preset.peak, preset.end, smoothStep((progress - 0.5) * 2));
  return 1 + (scale - 1) * amplitude;
}
function registerScaleTargets(selector, presets) {
  document.querySelectorAll(selector).forEach((element, index) => {
    scaleTargets.set(element, scalePresets[presets[index % presets.length]]);
  });
}
registerScaleTargets(".category-tile", [
  "editorial-reveal",
  "soft-zoom",
  "editorial-reveal",
]);
registerScaleTargets(".product-photo", ["product-hover"]);
registerScaleTargets(".craft-image", ["editorial-reveal"]);
registerScaleTargets(".journal-image-frame", [
  "soft-zoom",
  "editorial-reveal",
  "depth-scale",
]);

let framePending = false;
let activeSection = "";
let scaleObserver;
function updateScrollFrame() {
  framePending = false;
  siteHeader?.classList.toggle("is-scrolled", scrollY > 16);
  let active = "#top";
  navSections.forEach(({ link, section }) => {
    if (section.getBoundingClientRect().top <= 125) active = link.hash;
  });
  if (active !== activeSection) {
    activeSection = active;
    navLinks.forEach((link) => {
      if (link.hash === active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  if (reducedMotion.matches) return;
  const desktop = desktopMotion.matches;
  const viewport = innerHeight;
  const mobileAmplitude = desktop ? 1 : 0.48;
  const writes = [];

  if (hero) {
    const bounds = hero.getBoundingClientRect();
    const progress = smoothStep(clamp(-bounds.top / bounds.height));
    writes.push([
      hero,
      {
        "--background-drift": desktop
          ? (progress * 36).toFixed(1) + "px"
          : "0px",
        "--background-scroll-scale": desktop
          ? mix(1, 0.9, progress).toFixed(3)
          : "1",
        "--product-drift": (progress * (desktop ? 24 : 5)).toFixed(1) + "px",
        "--product-scroll-scale": mix(
          1,
          desktop ? 0.8 : 0.92,
          progress,
        ).toFixed(3),
        "--hero-product-opacity": mix(1, desktop ? 0.78 : 1, progress).toFixed(
          3,
        ),
        "--hero-copy-scale": mix(1, desktop ? 0.97 : 1, progress).toFixed(3),
      },
    ]);
  }

  activeScaleTargets.forEach((element) => {
    const bounds = element.getBoundingClientRect();
    if (!bounds.height || bounds.bottom < -200 || bounds.top > viewport + 200)
      return;
    const progress = clamp(
      (viewport - bounds.top) / (viewport + bounds.height),
    );
    const scale = evaluatePreset(
      scaleTargets.get(element),
      progress,
      mobileAmplitude,
    );
    const values = { "--image-scale": scale.toFixed(4) };
    if (element.matches(".craft-image") && desktop) {
      values["--editorial-drift"] =
        clamp((0.5 - progress) * 26, -10, 10).toFixed(1) + "px";
    }
    writes.push([element, values]);
  });

  if (story && storyStage) {
    const bounds = story.getBoundingClientRect();
    const stageHeight = storyStage.clientHeight;
    const isPinned = pinnedStory.matches;
    const progress = isPinned
      ? clamp((80 - bounds.top) / Math.max(1, bounds.height - stageHeight))
      : clamp((viewport - bounds.top) / (viewport + bounds.height));
    const eased = smoothStep(progress);
    const inView = bounds.bottom > 0 && bounds.top < viewport;
    story.classList.toggle("scale-active", inView);
    writes.push([
      story,
      {
        "--story-scale": mix(1.03, isPinned ? 1.28 : 1.1, eased).toFixed(4),
        "--story-copy-scale": mix(isPinned ? 0.92 : 0.98, 1, eased).toFixed(3),
        "--story-progress": progress.toFixed(4),
      },
    ]);
  }

  // Batch style writes after geometry reads to avoid alternating reads and writes.
  writes.forEach(([element, values]) => {
    Object.entries(values).forEach(([property, value]) => {
      if (element.style.getPropertyValue(property) !== value)
        element.style.setProperty(property, value);
    });
  });
}
function requestScrollFrame() {
  if (framePending) return;
  framePending = true;
  requestAnimationFrame(updateScrollFrame);
}
function startScaleObserver() {
  if (
    reducedMotion.matches ||
    !("IntersectionObserver" in window) ||
    scaleObserver
  )
    return;
  scaleObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) activeScaleTargets.add(entry.target);
        else activeScaleTargets.delete(entry.target);
        entry.target.classList.toggle("scale-active", entry.isIntersecting);
      });
      requestScrollFrame();
    },
    { rootMargin: "200px 0px 200px 0px", threshold: 0 },
  );
  scaleTargets.forEach((value, element) => scaleObserver.observe(element));
}
function stopScaleObserver() {
  scaleObserver?.disconnect();
  scaleObserver = undefined;
  activeScaleTargets.clear();
  scaleTargets.forEach((value, element) => {
    element.classList.remove("scale-active");
    element.style.removeProperty("--image-scale");
    element.style.removeProperty("--editorial-drift");
  });
}
window.addEventListener("scroll", requestScrollFrame, { passive: true });
window.addEventListener("resize", requestScrollFrame, { passive: true });
desktopMotion.addEventListener("change", requestScrollFrame);
pinnedStory.addEventListener("change", requestScrollFrame);
reducedMotion.addEventListener("change", () => {
  if (reducedMotion.matches) stopScaleObserver();
  else startScaleObserver();
  requestScrollFrame();
});
startScaleObserver();
updateScrollFrame();

// Reveal only meaningful compositions, stagger adjacent cards, and leave the content visible without JavaScript.
if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -5% 0px" },
  );
  const groups = [
    [".intro-title,.values-section>div:first-child,.craft-copy", "left"],
    [
      ".intro-copy,.values-list,.faq-list,.contact-info>div:nth-child(2)",
      "right",
    ],
    [
      ".section-heading,.responsibility-inner,.cta-inner,.faq>div:first-child",
      "up",
    ],
    [".category-tile,.product,.journal-card,.craft-image", "scale"],
  ];
  groups.forEach(([selector, direction]) => {
    document.querySelectorAll(selector).forEach((element, index) => {
      if (element.getBoundingClientRect().top < innerHeight * 0.85) return;
      element.dataset.reveal = direction;
      if (direction === "scale") {
        element.style.setProperty("--stagger", (index % 3) * 85 + "ms");
        element.querySelector("img")?.setAttribute("data-image-reveal", "");
      }
      element.classList.add("motion-pending");
      revealObserver.observe(element);
    });
  });
  reducedMotion.addEventListener("change", (event) => {
    if (!event.matches) return;
    revealObserver.disconnect();
    document
      .querySelectorAll(".motion-pending")
      .forEach((element) => element.classList.add("is-visible"));
  });
}
// Border drawings are independent from image scale transforms and stay visible without JavaScript.
if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const frameObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("frame-visible");
        frameObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.045 },
  );
  const framed = document.querySelectorAll(
    ".category-section,.collection,.values-section,.contact-info,.journal,.category-tile,.craft-image,.journal-image-frame,.scale-story-stage,.cta-inner",
  );
  framed.forEach((element) => {
    if (element.getBoundingClientRect().top < innerHeight * 0.9) return;
    element.classList.add("frame-pending");
    frameObserver.observe(element);
  });
  reducedMotion.addEventListener("change", (event) => {
    if (!event.matches) return;
    frameObserver.disconnect();
    framed.forEach((element) => element.classList.add("frame-visible"));
  });
}
