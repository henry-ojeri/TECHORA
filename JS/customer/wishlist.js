
/* ========================================
   TECHORA - CUSTOMER WISHLIST JAVASCRIPT
======================================== */


/* ========================================
   1. STORAGE KEYS
======================================== */

const WISHLIST_STORAGE_KEY = "techora-wishlist";
const WISHLIST_CART_KEY = "techora-cart";
const WISHLIST_THEME_KEY = "techora-theme";


/* ========================================
   2. DOM ELEMENTS
======================================== */

const wishlistProductGrid = document.getElementById("wishlistProductGrid");
const wishlistEmptyState = document.getElementById("wishlistEmptyState");
const wishlistTotalCount = document.getElementById("wishlistTotalCount");

const wishlistCartCount = document.getElementById("wishlistCartCount");

const clearWishlistButton = document.getElementById("clearWishlistButton");

const wishlistUnavailableState = document.getElementById("wishlistUnavailableState");
const removeUnavailableButton = document.getElementById("removeUnavailableButton");

const wishlistThemeToggle = document.getElementById("wishlistThemeToggle");


/* ========================================
   3. SAFE STORAGE HELPERS
======================================== */

function readWishlistStorage(key) {

    try {

        const savedData = localStorage.getItem(key);

        if (!savedData) {
            return [];
        }

        const parsedData = JSON.parse(savedData);

        return Array.isArray(parsedData) ? parsedData : [];

    } catch (error) {

        console.error(`Unable to read ${key}:`, error);

        return [];

    }

}


function saveWishlistStorage(key, data) {

    try {

        localStorage.setItem(key, JSON.stringify(data));

        return true;

    } catch (error) {

        console.error(`Unable to save ${key}:`, error);

        alert("Your changes could not be saved. Please check your browser storage.");

        return false;

    }

}


/* ========================================
   4. WISHLIST DATA
======================================== */

function getWishlistItems() {

    return readWishlistStorage(WISHLIST_STORAGE_KEY);

}


function getWishlistProductId(item) {

    if (typeof item === "string") {
        return item;
    }

    if (typeof item === "number") {
        return String(item);
    }

    if (item && typeof item === "object") {

        return String(
            item.productId ||
            item.id ||
            item.productID ||
            ""
        );

    }

    return "";

}


function getNormalisedWishlist() {

    const wishlist = getWishlistItems();

    const productIds = wishlist
        .map(item => getWishlistProductId(item))
        .filter(Boolean);

    // Remove duplicate product IDs while preserving their order.
    return [...new Set(productIds)];

}


function getWishlistProduct(productId) {

    if (!Array.isArray(window.TECHORA_PRODUCTS)) {
        return undefined;
    }

    return window.getTechoraProduct
        ? window.getTechoraProduct(productId)
        : window.TECHORA_PRODUCTS.find(
            product => String(product.id) === String(productId)
        );

}


/* ========================================
   5. GENERAL HELPERS
======================================== */

function escapeWishlistHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, character => {

        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return characters[character];

    });

}


function formatWishlistPrice(amount) {

    const price = Number(amount);

    if (!Number.isFinite(price)) {
        return "Price unavailable";
    }

    return window.formatTechoraPrice
        ? window.formatTechoraPrice(price)
        : `₦${price.toLocaleString("en-NG")}`;

}


function getProductDetailLink(productId) {

    return `../public/product.html?id=${encodeURIComponent(productId)}`;

}


/* ========================================
   6. CART COUNT
======================================== */

function updateWishlistCartCount() {

    const cart = readWishlistStorage(WISHLIST_CART_KEY);

    const totalItems = cart.reduce((total, item) => {

        return total + (Number(item?.quantity) || 0);

    }, 0);


    if (wishlistCartCount) {
        wishlistCartCount.textContent = totalItems;
    }

}


/* ========================================
   7. WISHLIST SUMMARY
======================================== */

function updateWishlistSummary(count) {

    if (wishlistTotalCount) {
        wishlistTotalCount.textContent = count;
    }

    if (clearWishlistButton) {
        clearWishlistButton.hidden = count === 0;
    }

}


/* ========================================
   8. EMPTY STATE
======================================== */

function showWishlistEmptyState() {

    if (wishlistProductGrid) {
        wishlistProductGrid.hidden = true;
        wishlistProductGrid.innerHTML = "";
    }

    if (wishlistEmptyState) {
        wishlistEmptyState.hidden = false;
    }

    if (wishlistUnavailableState) {
        wishlistUnavailableState.hidden = true;
    }

    updateWishlistSummary(0);

}


/* ========================================
   9. PRODUCT CARD
======================================== */

function createWishlistProductCard(product) {

    const productId = escapeWishlistHTML(product.id);

    const productName = escapeWishlistHTML(product.name);

    const category = escapeWishlistHTML(
        product.categoryLabel || product.category || "Technology"
    );

    const description = escapeWishlistHTML(
        product.description || "Explore this product at TECHORA."
    );

    const image = escapeWishlistHTML(product.image || "");

    const imageAlt = escapeWishlistHTML(
        product.imageAlt || product.name
    );

    const price = formatWishlistPrice(product.price);

    const productLink = getProductDetailLink(product.id);

    const badge = product.badge
        ? `
            <span class="wishlist-product-badge">
                ${escapeWishlistHTML(product.badge)}
            </span>
        `
        : "";


    return `

        <article class="wishlist-product-card" data-product-id="${productId}">

            <div class="wishlist-product-image-wrap">

                ${badge}

                <a
                    href="${productLink}"
                    class="wishlist-product-image-link"
                    aria-label="View ${productName}"
                >

                    <img
                        src="${image}"
                        alt="${imageAlt}"
                        class="wishlist-product-image"
                        loading="lazy"
                    >

                </a>


                <button
                    class="wishlist-remove-button"
                    type="button"
                    data-wishlist-action="remove"
                    data-product-id="${productId}"
                    aria-label="Remove ${productName} from wishlist"
                    title="Remove from wishlist"
                >
                    ×
                </button>

            </div>


            <div class="wishlist-product-information">

                <p class="wishlist-product-category">
                    ${category}
                </p>


                <h3 class="wishlist-product-name">

                    <a href="${productLink}">
                        ${productName}
                    </a>

                </h3>


                <p class="wishlist-product-description">
                    ${description}
                </p>


                <p class="wishlist-product-price">
                    ${price}
                </p>


                <div class="wishlist-product-actions">

                    <button
                        class="wishlist-add-cart"
                        type="button"
                        data-wishlist-action="add-to-cart"
                        data-product-id="${productId}"
                    >
                        Add to cart
                    </button>


                    <a
                        href="${productLink}"
                        class="wishlist-view-product"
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


/* ========================================
   10. RENDER WISHLIST
======================================== */

function renderWishlist() {

    if (!wishlistProductGrid) {
        return;
    }

    const wishlistIds = getNormalisedWishlist();

    const availableProducts = [];

    let unavailableCount = 0;


    wishlistIds.forEach(productId => {

        const product = getWishlistProduct(productId);

        if (product) {
            availableProducts.push(product);
        } else {
            unavailableCount++;
        }

    });


    updateWishlistSummary(wishlistIds.length);


    if (wishlistEmptyState) {
        wishlistEmptyState.hidden = wishlistIds.length !== 0;
    }


    if (wishlistUnavailableState) {
        wishlistUnavailableState.hidden = unavailableCount === 0;
    }


    if (wishlistProductGrid) {
        wishlistProductGrid.hidden = availableProducts.length === 0;
    }


    if (wishlistIds.length === 0) {

        showWishlistEmptyState();

        return;

    }


    if (availableProducts.length === 0) {

        wishlistProductGrid.innerHTML = "";

        return;

    }


    wishlistProductGrid.innerHTML = availableProducts
        .map(product => createWishlistProductCard(product))
        .join("");

}


/* ========================================
   11. REMOVE PRODUCT
======================================== */

function removeWishlistProduct(productId) {

    const wishlist = getWishlistItems();

    const updatedWishlist = wishlist.filter(item => {

        return getWishlistProductId(item) !== productId;

    });


    if (saveWishlistStorage(WISHLIST_STORAGE_KEY, updatedWishlist)) {

        renderWishlist();

    }

}


/* ========================================
   12. CLEAR WISHLIST
======================================== */

function clearWishlist() {

    const wishlist = getWishlistItems();

    if (wishlist.length === 0) {
        return;
    }

    const confirmed = window.confirm(
        "Are you sure you want to remove all saved products from your wishlist?"
    );

    if (!confirmed) {
        return;
    }


    if (saveWishlistStorage(WISHLIST_STORAGE_KEY, [])) {

        renderWishlist();

    }

}


if (clearWishlistButton) {

    clearWishlistButton.addEventListener("click", clearWishlist);

}


/* ========================================
   13. REMOVE UNAVAILABLE PRODUCTS
======================================== */

function removeUnavailableWishlistProducts() {

    const wishlist = getWishlistItems();

    const availableWishlist = wishlist.filter(item => {

        const productId = getWishlistProductId(item);

        return Boolean(productId && getWishlistProduct(productId));

    });


    if (saveWishlistStorage(WISHLIST_STORAGE_KEY, availableWishlist)) {

        renderWishlist();

    }

}


if (removeUnavailableButton) {

    removeUnavailableButton.addEventListener(
        "click",
        removeUnavailableWishlistProducts
    );

}


/* ========================================
   14. ADD PRODUCT TO CART
======================================== */

function addWishlistProductToCart(productId) {

    const product = getWishlistProduct(productId);

    if (!product) {

        alert("This product is currently unavailable.");

        return;

    }


    const cart = readWishlistStorage(WISHLIST_CART_KEY);

    // A wishlist item is added without product options.
    // Do not merge it into a cart item with different selected options.
    const existingItem = cart.find(item => {

        if (!item || String(item.productId) !== String(productId)) {
            return false;
        }

        const options = item.options || {};

        return (
            typeof options === "object" &&
            !Array.isArray(options) &&
            Object.keys(options).length === 0
        );

    });


    if (existingItem) {

        existingItem.quantity = (Number(existingItem.quantity) || 0) + 1;

    } else {

        cart.push({

            productId: productId,

            quantity: 1,

            options: {},

            unitPrice: Number(product.price) || 0

        });

    }


    if (saveWishlistStorage(WISHLIST_CART_KEY, cart)) {

        updateWishlistCartCount();

        alert(`${product.name} has been added to your cart.`);

    }

}


/* ========================================
   15. PRODUCT ACTIONS
======================================== */

if (wishlistProductGrid) {

    wishlistProductGrid.addEventListener("click", event => {

        const actionButton = event.target.closest("[data-wishlist-action]");

        if (!actionButton) {
            return;
        }


        const action = actionButton.dataset.wishlistAction;

        const productId = actionButton.dataset.productId;


        if (!productId) {
            return;
        }


        if (action === "remove") {

            removeWishlistProduct(productId);

        }


        if (action === "add-to-cart") {

            addWishlistProductToCart(productId);

        }

    });

}


/* ========================================
   16. THEME MANAGEMENT
======================================== */

function getWishlistPreferredTheme() {

    const savedTheme = localStorage.getItem(WISHLIST_THEME_KEY);

    if (savedTheme === "dark" || savedTheme === "light") {
        return savedTheme;
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";

}


function updateWishlistTheme() {

    const theme = getWishlistPreferredTheme();

    document.documentElement.setAttribute("data-theme", theme);

}


function toggleWishlistTheme() {

    const currentTheme = document.documentElement.getAttribute("data-theme")
        || getWishlistPreferredTheme();

    const newTheme = currentTheme === "dark" ? "light" : "dark";

    try {

        localStorage.setItem(WISHLIST_THEME_KEY, newTheme);

    } catch (error) {

        console.error("Unable to save theme preference:", error);

    }

    document.documentElement.setAttribute("data-theme", newTheme);

}


if (wishlistThemeToggle) {

    wishlistThemeToggle.addEventListener("click", toggleWishlistTheme);

}


/* ========================================
   17. FOOTER YEAR
======================================== */

function updateWishlistFooterYear() {

    const yearElement = document.getElementById("wishlistCurrentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

}


/* ========================================
   18. REFRESH WISHLIST PAGE
======================================== */

function refreshWishlistPage() {

    renderWishlist();

    updateWishlistCartCount();

    updateWishlistFooterYear();

}


/* ========================================
   19. INITIALISE PAGE
======================================== */

document.addEventListener("DOMContentLoaded", () => {

    updateWishlistTheme();

    refreshWishlistPage();

});


/* ========================================
   20. LISTEN FOR STORAGE CHANGES
======================================== */

window.addEventListener("storage", event => {

    const relevantKeys = [
        WISHLIST_STORAGE_KEY,
        WISHLIST_CART_KEY,
        WISHLIST_THEME_KEY
    ];

    if (relevantKeys.includes(event.key)) {

        if (event.key === WISHLIST_THEME_KEY) {
            updateWishlistTheme();
        }

        refreshWishlistPage();

    }

});
