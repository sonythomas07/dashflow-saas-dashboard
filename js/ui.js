// ===============================
// Sidebar Active Navigation
// ===============================

const navItems = document.querySelectorAll(".nav-item");
const restoredMenuPage = localStorage.getItem("activePage") || localStorage.getItem("activeMenu");

function setActiveNav(pageName) {
  navItems.forEach((nav) => nav.classList.remove("active"));

  navItems.forEach((item) => {
    if (item.textContent.trim() === pageName) {
      item.classList.add("active");
    }
  });
}

if (restoredMenuPage) {
  setActiveNav(restoredMenuPage);
}

navItems.forEach((item) => {
  item.addEventListener("click", (e) => {
    e.preventDefault();

    navItems.forEach((nav) => {
      nav.classList.remove("active");
    });

    item.classList.add("active");

    // Save selected menu
    const pageName = item.textContent.trim();
    localStorage.setItem("activeMenu", pageName);
    localStorage.setItem("activePage", pageName);
  });
});

// ===============================
// Sidebar Search
// ===============================

const searchInput = document.querySelector(".search-box input");

if (searchInput) {
  searchInput.addEventListener("keyup", () => {
    const value = searchInput.value.toLowerCase();

    navItems.forEach((item) => {
      const text = item.textContent.toLowerCase();

      if (text.includes(value)) {
        item.style.display = "flex";
      } else {
        item.style.display = "none";
      }
    });
  });
}

// ===============================
// Restore Active Menu
// ===============================

const activeMenu = localStorage.getItem("activeMenu");

if (activeMenu) {
  navItems.forEach((item) => {
    if (item.textContent.trim() === activeMenu) {
      navItems.forEach((nav) => nav.classList.remove("active"));
      item.classList.add("active");
    }
  });
}

// ===============================
// Theme Toggle
// ===============================

// ===============================
// Theme Toggle
// ===============================

const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = themeToggle ? themeToggle.querySelector("i") : null;

if (themeToggle && themeIcon) {
  // Restore theme
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
    document.documentElement.dataset.theme = "dark";
    themeIcon.classList.remove("fa-moon");
    themeIcon.classList.add("fa-sun");
  }

  themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-theme");

    if (document.body.classList.contains("dark-theme")) {

      localStorage.setItem("theme", "dark");
      document.documentElement.dataset.theme = "dark";

      themeIcon.classList.remove("fa-moon");
      themeIcon.classList.add("fa-sun");

    } else {

      localStorage.setItem("theme", "light");
      document.documentElement.dataset.theme = "light";

      themeIcon.classList.remove("fa-sun");
      themeIcon.classList.add("fa-moon");

    }

  });
}

// ==============================
// Notification Dropdown
// ==============================

const notificationBtn = document.getElementById("notificationBtn");
const notificationDropdown = document.getElementById("notificationDropdown");

if (notificationBtn && notificationDropdown) {
  notificationBtn.addEventListener("click", (e) => {

    e.stopPropagation();

    if (notificationDropdown.style.display === "block") {

      notificationDropdown.style.display = "none";

    } else {

      notificationDropdown.style.display = "block";

    }

  });

  document.addEventListener("click", () => {

    notificationDropdown.style.display = "none";

  });
}

const viewAllBtn = document.querySelector(".notification-dropdown a");

if (viewAllBtn && notificationDropdown) {
  viewAllBtn.addEventListener("click", (e) => {

      e.preventDefault();

      notificationDropdown.style.display = "none";

      alert("All notifications viewed!");

  });
}

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.classList.add("hidden");
    }, 1500);

});