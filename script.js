
/* =========================
   ELEMENTS
========================= */

const navba = document.querySelector(".navbar");

const searchTogg = document.getElementById("searchToggle");
const searchFo = document.getElementById("searchForm");
const searchInp = document.getElementById("searchInput");

// عناصر منوی کشویی
const menuButtons = document.querySelectorAll(".nav-menu-trigger");
const megaMenu = document.getElementById("megaMenu");
const menuPanels = document.querySelectorAll(".mega-menu-content");


/* =========================
   CLOSE DROPDOWN
========================= */

function closeDropdown() {

    megaMenu.classList.remove("is-open");

    menuButtons.forEach((button) => {
        button.setAttribute("aria-expanded", "false");
    });

    menuPanels.forEach((panel) => {
        panel.classList.remove("is-active");
    });

}


/* =========================
   CLOSE SEARCH
========================= */

function closeSearch() {

    navba.classList.remove("search-open");

}


/* =========================
   DROPDOWN MENU
========================= */

menuButtons.forEach((button) => {

    button.addEventListener("click", (event) => {

        event.stopPropagation();

        const menuName = button.dataset.menu;
        const isSameMenu = button.getAttribute("aria-expanded") === "true";

        // بستن Search Bar
        closeSearch();

        // بستن منوهای قبلی
        closeDropdown();

        // اگر همان منو باز بوده، بسته بماند
        if (isSameMenu) {
            return;
        }

        // پیدا کردن منوی انتخاب شده
        const selectedPanel = document.querySelector(
            `.mega-menu-content[data-panel="${menuName}"]`
        );

        if (selectedPanel) {

            button.setAttribute("aria-expanded", "true");

            selectedPanel.classList.add("is-active");

            megaMenu.classList.add("is-open");

        }

    });

});


/* =========================
   SEARCH BAR
========================= */

searchTogg.addEventListener("click", (event) => {

    event.stopPropagation();

    // بستن منوهای کشویی
    closeDropdown();

    // باز یا بسته کردن Search Bar
    const isOpen = navba.classList.toggle("search-open");

    if (isOpen) {
        searchInp.focus();
    }

});


/* =========================
   SEARCH FORM SUBMIT
========================= */

searchFo.addEventListener("submit", (event) => {

    event.preventDefault();

    event.stopPropagation();

    const searchValue = searchInp.value.trim();

    if (searchValue === "") {

        searchInp.focus();

        return;

    }

    console.log("عبارت جستجو:", searchValue);

    closeSearch();

    searchInp.value = "";

});


/* =========================
   PREVENT CLICK INSIDE
========================= */

megaMenu.addEventListener("click", (event) => {

    event.stopPropagation();

});

searchFo.addEventListener("click", (event) => {

    event.stopPropagation();

});


/* =========================
   CLOSE WHEN CLICK OUTSIDE
========================= */

document.addEventListener("click", (event) => {

    if (!navba.contains(event.target)) {

        closeSearch();

        closeDropdown();

    }

});


/* =========================
   CLOSE WITH ESCAPE
========================= */

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        closeSearch();

        closeDropdown();

    }

});
