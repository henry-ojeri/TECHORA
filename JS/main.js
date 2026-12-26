/* ========================================
   TECHORA - MAIN JAVASCRIPT
======================================== */


/* ========================================
   1. THEME TOGGLE
======================================== */

const themeToggle = document.getElementById("themeToggle");
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

function applyTheme(theme, savePreference = false) {
    document.documentElement.setAttribute("data-theme", theme);

    if (savePreference) {
        localStorage.setItem("techora-theme", theme);
    }

    const themeColor = theme === "dark" ? "#191D23" : "#F5F5F0";
    const themeMeta = document.querySelector('meta[name="theme-color"]');

    if (themeMeta) {
        themeMeta.setAttribute("content", themeColor);
    }

    if (themeToggle) {
        const label = theme === "dark"
            ? "Switch to light mode"
            : "Switch to dark mode";

        themeToggle.setAttribute("aria-label", label);
        themeToggle.setAttribute("title", label);
    }
}

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const currentTheme =
            document.documentElement.getAttribute("data-theme");

        const newTheme = currentTheme === "dark" ? "light" : "dark";

        applyTheme(newTheme, true);
    });
}

systemTheme.addEventListener("change", (event) => {
    const userTheme = localStorage.getItem("techora-theme");

    if (!userTheme) {
        applyTheme(event.matches ? "dark" : "light");
    }
});


/* ========================================
   2. MOBILE NAVIGATION
======================================== */

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

function closeMenu() {
    if (!menuToggle || !mainNav) return;

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");

    mainNav.classList.remove("is-open");
}

if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", () => {
        const isExpanded =
            menuToggle.getAttribute("aria-expanded") === "true";

        menuToggle.setAttribute("aria-expanded", String(!isExpanded));

        menuToggle.setAttribute(
            "aria-label",
            isExpanded ? "Open navigation menu" : "Close navigation menu"
        );

        mainNav.classList.toggle("is-open");
    });

    mainNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 768) {
            closeMenu();
        }
    });
}


/* ========================================
   3. SCROLL REVEAL ANIMATIONS
======================================== */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach((element) => {
        element.classList.add("is-visible");
    });

}


/* ========================================
   4. PRODUCT CATALOGUE
======================================== */

/*
    The homepage uses the same product catalogue
    as the Shop page.

    We select a few products for the homepage.
    The Shop page will continue displaying all
    products from the catalogue.
*/

const featuredProductIds = [
    "iphone-15",
    "everyday-laptop",
    "desktop-computer",
    "mechanical-keyboard",
    "wireless-mouse",
    "studio-headphones",
    "digital-camera",
    "led-ring-light"
];

const homeProductGrid = document.getElementById("homeFeaturedProducts");

const allTechoraProducts = window.TECHORA_PRODUCTS || [];

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, (character) => {
        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return characters[character];
    });
}

function getHomeFeaturedProducts() {

    const selectedProducts = featuredProductIds
        .map((productId) => {
            return allTechoraProducts.find(
                (product) => product.id === productId
            );
        })
        .filter(Boolean);

    /*
        If a selected ID is not found in the catalogue,
        fill the remaining spaces with other products.
    */

    if (selectedProducts.length < 8) {

        const remainingProducts = allTechoraProducts.filter(
            (product) => !selectedProducts.some(
                (selected) => selected.id === product.id
            )
        );

        return [
            ...selectedProducts,
            ...remainingProducts
        ].slice(0, 8);
    }

    return selectedProducts;
}

function createHomeProductCard(product, index) {

    const productUrl =
        `PAGES/public/product.html?id=${encodeURIComponent(product.id)}`;

    const productName = escapeHTML(product.name);
    const productCategory = escapeHTML(
        product.categoryLabel || product.category
    );

    const productImage = escapeHTML(product.image);
    const imageAlt = escapeHTML(product.imageAlt || product.name);

    const productPrice = window.formatTechoraPrice
        ? window.formatTechoraPrice(product.price)
        : `₦${Number(product.price).toLocaleString("en-NG")}`;

    const badge = product.badge
        ? `<span class="product-label">${escapeHTML(product.badge)}</span>`
        : "";

    return `
        <article class="product-card reveal" style="--product-index: ${index}">

            <div class="product-image">

                ${badge}

                <button
                    class="wishlist-button"
                    type="button"
                    data-product-id="${escapeHTML(product.id)}"
                    aria-label="Add ${productName} to wishlist"
                    aria-pressed="false"
                >
                    ♡
                </button>

                <a href="${productUrl}" aria-label="View ${productName}">
                    <img
                        src="${productImage}"
                        alt="${imageAlt}"
                        loading="lazy"
                    >
                </a>

            </div>

            <div class="product-details">

                <p class="product-category">${productCategory}</p>

                <h3>
                    <a href="${productUrl}">${productName}</a>
                </h3>

                <div class="product-bottom">

                    <p class="product-price">${productPrice}</p>

                    <a
                        href="${productUrl}"
                        class="add-to-cart"
                        aria-label="View ${productName}"
                        title="View product"
                    >
                        →
                    </a>

                </div>

            </div>

        </article>
    `;
}

function renderHomeProducts() {

    if (!homeProductGrid) return;

    if (allTechoraProducts.length === 0) {

        homeProductGrid.innerHTML = `
            <p class="empty-products-message">
                Products will appear here soon.
            </p>
        `;

        return;
    }

    const featuredProducts = getHomeFeaturedProducts();

    homeProductGrid.innerHTML = featuredProducts
        .map((product, index) => {
            return createHomeProductCard(product, index);
        })
        .join("");

    /*
        Observe the newly generated product cards
        so their reveal animations still work.
    */

    const newRevealElements = homeProductGrid.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const productObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        newRevealElements.forEach((element) => {
            productObserver.observe(element);
        });

    } else {

        newRevealElements.forEach((element) => {
            element.classList.add("is-visible");
        });

    }

}

renderHomeProducts();


/* ========================================
   5. WISHLIST INTERACTION
======================================== */

document.addEventListener("click", (event) => {

    const button = event.target.closest(".wishlist-button");

    if (!button) return;

    const isLiked = button.classList.toggle("is-liked");

    button.textContent = isLiked ? "♥" : "♡";

    button.setAttribute("aria-pressed", String(isLiked));

    button.setAttribute(
        "aria-label",
        isLiked ? "Remove from wishlist" : "Add to wishlist"
    );

});


/* ========================================
   6. CART COUNT
======================================== */

const cartCount = document.getElementById("cartCount");

function updateCartCount() {

    if (!cartCount) return;

    try {

        const savedCart = JSON.parse(
            localStorage.getItem("techora-cart")
        ) || [];

        const totalItems = savedCart.reduce((total, item) => {
            return total + Number(item.quantity || 0);
        }, 0);

        cartCount.textContent = totalItems;

    } catch (error) {

        cartCount.textContent = "0";

    }

}

updateCartCount();


/* ========================================
   7. CART ICON ANIMATION
======================================== */

const cartButton = document.querySelector(".cart-button");

document.addEventListener("click", (event) => {

    const cartLink = event.target.closest(".cart-button");

    if (!cartLink) return;

    cartLink.classList.remove("is-bouncing");

    void cartLink.offsetWidth;

    cartLink.classList.add("is-bouncing");

});


/* ========================================
   8. CURRENT YEAR
======================================== */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}