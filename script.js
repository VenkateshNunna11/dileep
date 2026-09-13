window.lucide?.createIcons();

const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#site-nav");

function setMenuOpen(open) {
  navigation?.classList.toggle("open", open);
  menuButton?.classList.toggle("active", open);
  menuButton?.setAttribute("aria-expanded", String(open));
  menuButton?.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

menuButton?.addEventListener("click", () => {
  setMenuOpen(!navigation?.classList.contains("open"));
});

navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("click", (event) => {
  if (!navigation?.classList.contains("open")) return;
  if (
    !navigation.contains(event.target) &&
    !menuButton?.contains(event.target)
  ) {
    setMenuOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navigation?.classList.contains("open")) {
    setMenuOpen(false);
    menuButton?.focus();
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth >= 1024) setMenuOpen(false);
});

const revealItems = document.querySelectorAll(".reveal");
if (
  "IntersectionObserver" in window &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 },
  );
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

const modal = document.querySelector("#image-modal");
const modalImage = modal?.querySelector("img");
const modalCaption = modal?.querySelector("p");

document.querySelectorAll(".result-card").forEach((card) => {
  card.addEventListener("click", () => {
    if (!modal || !modalImage || !modalCaption) return;
    modalImage.src = card.dataset.fullImage;
    modalImage.alt = `${card.dataset.student} admission achievement`;
    modalCaption.textContent = card.dataset.student;
    document.body.classList.add("modal-open");
    modal.showModal();
  });
});

function closeModal() {
  if (!modal?.open) return;
  modal.close();
  document.body.classList.remove("modal-open");
}

modal?.querySelector(".modal-close")?.addEventListener("click", closeModal);
modal?.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});
modal?.addEventListener("close", () =>
  document.body.classList.remove("modal-open"),
);

document.querySelector("#year").textContent = new Date().getFullYear();
