const menuToggle = document.querySelector(".menu-toggle");
const navPanel = document.querySelector(".nav-panel");
const navLinks = document.querySelectorAll(".nav-panel a");
const themeSwitch = document.querySelector(".theme-switch");

const savedTheme = localStorage.getItem("neypier-theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-theme");
  themeSwitch?.setAttribute("aria-pressed", "true");
  themeSwitch?.setAttribute("aria-label", "Switch to light theme");
}

function setMenu(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  navPanel.classList.toggle("open", open);
  document.body.classList.toggle("menu-open", open);
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  setMenu(!isOpen);
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

themeSwitch?.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark-theme");
  themeSwitch.setAttribute("aria-pressed", String(isDark));
  themeSwitch.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
  localStorage.setItem("neypier-theme", isDark ? "dark" : "light");
});

const revealItems = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item) => revealObserver.observe(item));

const signupForm = document.querySelector("#signupForm");
const formNote = document.querySelector("#formNote");
const levelChecks = document.querySelectorAll("input[name='english_level']");

levelChecks.forEach((checkbox) => {
  checkbox.addEventListener("change", () => {
    if (!checkbox.checked) return;

    levelChecks.forEach((option) => {
      if (option !== checkbox) option.checked = false;
    });
  });
});

signupForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const selectedLevels = signupForm.querySelectorAll("input[name='english_level']:checked");

  if (!selectedLevels.length) {
    formNote.textContent = "Please select at least one English level.";
    return;
  }

  formNote.textContent = "Thank you. Your information was registered for this academic project preview.";
  signupForm.reset();
});
