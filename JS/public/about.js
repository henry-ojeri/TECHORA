
/* ========================================
   TECHORA - ABOUT PAGE JAVASCRIPT
======================================== */


/* ========================================
   1. PAGE ELEMENTS
======================================== */

const themeToggle = document.getElementById("themeToggle");

const menuToggle = document.getElementById("menuToggle");

const mainNav = document.getElementById("mainNav");

const cartCount = document.getElementById("cartCount");

const currentYear = document.getElementById("currentYear");


/* ========================================
   2. THEME MANAGEMENT
======================================== */

const THEME_STORAGE_KEY = "techora-theme";

const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");


function getPreferredTheme() {

    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);

    if (savedTheme === "light" || savedTheme === "dark") {
        return savedTheme;
    }

    return systemTheme.matches ? "dark" : "light";

}


function applyTheme(theme, savePreference = false) {

    document.documentElement.setAttribute("data-theme", theme);

    if (savePreference) {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
    }

    const themeMeta = document.querySelector('meta[name="theme-color"]');

    if (themeMeta) {

        themeMeta.setAttribute(
            "content",
            theme === "dark" ? "#191D23" : "#F5F5F0"
        );

    }

    if (themeToggle) {

        const label = theme === "dark"
            ? "Switch to light mode"
            : "Switch to dark mode";

        themeToggle.setAttribute("aria-label", label);

        themeToggle.setAttribute("title", label);

    }

}


/* Apply saved or system theme */

applyTheme(getPreferredTheme());


/* Theme button */

if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        const currentTheme =
            document.documentElement.getAttribute("data-theme");

        const newTheme = currentTheme === "dark"
            ? "light"
            : "dark";

        applyTheme(newTheme, true);

    });

}


/* Follow system changes only when no saved preference exists */

function handleSystemThemeChange(event) {

    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);

    if (!savedTheme) {

        applyTheme(event.matches ? "dark" : "light");

    }

}


if (typeof systemTheme.addEventListener === "function") {

    systemTheme.addEventListener("change", handleSystemThemeChange);

} else if (typeof systemTheme.addListener === "function") {

    systemTheme.addListener(handleSystemThemeChange);

}


/* ========================================
   3. MOBILE NAVIGATION
======================================== */

function closeMenu() {

    if (!menuToggle || !mainNav) return;

    mainNav.classList.remove("is-open");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute(
        "aria-label",
        "Open navigation menu"
    );

}


if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", () => {

        const isExpanded =
            menuToggle.getAttribute("aria-expanded") === "true";

        mainNav.classList.toggle("is-open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(!isExpanded)
        );

        menuToggle.setAttribute(
            "aria-label",
            isExpanded
                ? "Open navigation menu"
                : "Close navigation menu"
        );

    });


    /* Close menu after selecting a link */

    mainNav.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMenu);

    });


    /* Close menu using Escape */

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeMenu();
        }

    });


    /* Close menu when returning to desktop width */

    window.addEventListener("resize", () => {

        if (window.innerWidth > 768) {
            closeMenu();
        }

    });

}


/* ========================================
   4. CART COUNT
======================================== */

function getCart() {

    try {

        const storedCart = localStorage.getItem("techora-cart");

        if (!storedCart) {
            return [];
        }

        const parsedCart = JSON.parse(storedCart);

        return Array.isArray(parsedCart)
            ? parsedCart
            : [];

    } catch (error) {

        console.error("Unable to read shopping cart:", error);

        return [];

    }

}


function updateCartCount() {

    if (!cartCount) return;

    const cart = getCart();

    const totalQuantity = cart.reduce((total, item) => {

        return total + Math.max(
            0,
            Number(item.quantity) || 0
        );

    }, 0);


    cartCount.textContent = totalQuantity;

    cartCount.setAttribute(
        "aria-label",
        `${totalQuantity} items in cart`
    );

}


updateCartCount();


/* ========================================
   5. CURRENT YEAR
======================================== */

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


/* ========================================
   6. INITIALISE ABOUT PAGE
======================================== */

document.addEventListener("DOMContentLoaded", () => {

    document.body.classList.add("about-page-loaded");

});
