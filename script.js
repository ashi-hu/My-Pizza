
const navbar = document.querySelector(".navbar");

const searchToggle = document.getElementById("searchToggle");
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");

// باز و بسته کردن جستجو
searchToggle.addEventListener("click", () => {

    const isOpen = navbar.classList.toggle("search-open");

    if (isOpen) {
        searchInput.focus();
    }

});

// ثبت جستجو
searchForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const searchValue = searchInput.value.trim();

    if (searchValue === "") {
        searchInput.focus();
        return;
    }

    console.log("عبارت جستجو:", searchValue);

    navbar.classList.remove("search-open");
    searchInput.value = "";

});

// بستن جستجو با کلیک بیرون
document.addEventListener("click", (event) => {

    if (!navbar.contains(event.target)) {
        navbar.classList.remove("search-open");
    }

});

// بستن با Escape
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        navbar.classList.remove("search-open");
    }

});
