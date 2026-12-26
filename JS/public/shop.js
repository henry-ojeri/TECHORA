
/* ========================================
   TECHORA - SHOP PAGE JAVASCRIPT
======================================== */


/* ========================================
   1. PRODUCT CATALOGUE
======================================== */

const products = window.TECHORA_PRODUCTS || [];

const productGrid = document.getElementById("productGrid");
const resultsCount = document.getElementById("resultsCount");
const emptyProducts = document.getElementById("emptyProducts");
const resetFilters = document.getElementById("resetFilters");


const featuredOrder = [
    "iphone-15",
    "everyday-laptop",
    "studio-headphones",
    "smart-watch",
    "galaxy-smartphone",
    "performance-laptop",
    "wireless-earbuds"
];


const orderedProducts = [

    ...featuredOrder
        .map(id => products.find(product => product.id === id))
        .filter(Boolean),

    ...products.filter(product => {
        return !featuredOrder.includes(product.id);
    })

];


/* ========================================
   2. STORAGE KEYS
======================================== */

const WISHLIST_STORAGE_KEY = "techora-wishlist";

const COMPARE_STORAGE_KEY = "techora-compare";


/* ========================================
   3. SAFE HTML OUTPUT
======================================== */

function escapeHTML(value) {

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


/* ========================================
   4. PRICE FORMATTING
======================================== */

function formatPrice(amount) {

    if (typeof window.formatTechoraPrice === "function") {
        return window.formatTechoraPrice(amount);
    }

    return `₦${Number(amount).toLocaleString("en-NG")}`;

}


/* ========================================
   5. CART STORAGE
======================================== */

function getCart() {

    try {

        const storedCart = localStorage.getItem("techora-cart");

        if (!storedCart) return [];

        const parsedCart = JSON.parse(storedCart);

        return Array.isArray(parsedCart) ? parsedCart : [];

    } catch (error) {

        console.error("Unable to read shopping cart:", error);

        return [];

    }

}


function saveCart(cart) {

    try {

        localStorage.setItem(
            "techora-cart",
            JSON.stringify(cart)
        );

        return true;

    } catch (error) {

        console.error("Unable to save shopping cart:", error);

        return false;

    }

}


/* ========================================
   6. WISHLIST STORAGE
======================================== */

function getWishlist() {

    try {

        const storedWishlist = localStorage.getItem(
            WISHLIST_STORAGE_KEY
        );

        if (!storedWishlist) return [];

        const parsedWishlist = JSON.parse(storedWishlist);

        return Array.isArray(parsedWishlist) ? parsedWishlist : [];

    } catch (error) {

        console.error("Unable to read wishlist:", error);

        return [];

    }

}


function getWishlistProductId(item) {

    if (typeof item === "string" || typeof item === "number") {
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


function saveWishlist(wishlist) {

    try {

        localStorage.setItem(
            WISHLIST_STORAGE_KEY,
            JSON.stringify(wishlist)
        );

        return true;

    } catch (error) {

        console.error("Unable to save wishlist:", error);

        return false;

    }

}


function isProductInWishlist(productId) {

    return getWishlist().some(item => {

        return getWishlistProductId(item) === String(productId);

    });

}


function toggleWishlistProduct(productId) {

    const wishlist = getWishlist();

    const existingIndex = wishlist.findIndex(item => {

        return getWishlistProductId(item) === String(productId);

    });


    if (existingIndex !== -1) {

        wishlist.splice(existingIndex, 1);

    } else {

        wishlist.push(String(productId));

    }


    if (!saveWishlist(wishlist)) {
        return null;
    }


    return existingIndex === -1;

}


/* ========================================
   7. PRODUCT COMPARISON STORAGE
======================================== */


/*
    Comparison storage is shared with:

    PAGES/public/compare.html

    Maximum number of products: 3

    Example:

    [
        "iphone-15",
        "galaxy-smartphone"
    ]
*/


const MAX_COMPARE_PRODUCTS = 3;


function getComparedProducts() {

    try {

        const storedProducts = localStorage.getItem(
            COMPARE_STORAGE_KEY
        );

        if (!storedProducts) return [];

        const parsedProducts = JSON.parse(storedProducts);

        if (!Array.isArray(parsedProducts)) return [];


        return parsedProducts
            .map(id => String(id))
            .filter((id, index, array) => {

                return (
                    array.indexOf(id) === index &&
                    products.some(product => product.id === id)
                );

            })
            .slice(0, MAX_COMPARE_PRODUCTS);

    } catch (error) {

        console.error(
            "Unable to read comparison list:",
            error
        );

        return [];

    }

}


function saveComparedProducts(productIds) {

    try {

        localStorage.setItem(
            COMPARE_STORAGE_KEY,
            JSON.stringify(productIds)
        );

        return true;

    } catch (error) {

        console.error(
            "Unable to save comparison list:",
            error
        );

        return false;

    }

}


function isProductBeingCompared(productId) {

    return getComparedProducts().includes(String(productId));

}


/*
    Add or remove a product from comparison.

    Returns:
    true  = added
    false = removed
    null  = unable to save
*/


function toggleComparedProduct(productId) {

    const comparedProducts = getComparedProducts();

    const existingIndex = comparedProducts.indexOf(
        String(productId)
    );


    if (existingIndex !== -1) {

        comparedProducts.splice(existingIndex, 1);

        if (!saveComparedProducts(comparedProducts)) {
            return null;
        }

        return false;

    }


    if (comparedProducts.length >= MAX_COMPARE_PRODUCTS) {

        alert(
            "You can compare a maximum of three products. Remove a product before adding another."
        );

        return null;

    }


    comparedProducts.push(String(productId));


    if (!saveComparedProducts(comparedProducts)) {
        return null;
    }

    return true;

}


/* ========================================
   8. COMPARE PAGE SHORTCUT
======================================== */


/*
    Add a shortcut above the product grid.

    This avoids needing to change the existing
    Shop HTML structure.
*/


function createCompareShortcut() {

    if (!productGrid) return;


    if (document.getElementById("shopCompareShortcut")) {
        return;
    }


    const shortcut = document.createElement("div");

    shortcut.id = "shopCompareShortcut";

    shortcut.style.display = "flex";
    shortcut.style.alignItems = "center";
    shortcut.style.justifyContent = "space-between";
    shortcut.style.flexWrap = "wrap";
    shortcut.style.gap = "12px";
    shortcut.style.marginBottom = "22px";


    shortcut.innerHTML = `

        <p style="margin:0; font-size:13px; color:var(--color-muted, #777F89);">
            Compare your favourite devices before buying.
        </p>


        <a
            href="compare.html"
            class="button button-primary"
            style="display:inline-flex; align-items:center; gap:8px;"
        >
            Compare Products

            <span
                id="shopCompareCount"
                style="font-weight:800;"
            >
                (0)
            </span>

        </a>

    `;


    productGrid.parentElement.insertBefore(
        shortcut,
        productGrid
    );

}


/* ========================================
   9. UPDATE COMPARISON COUNT
======================================== */

function updateCompareCount() {

    const compareCount = document.getElementById(
        "shopCompareCount"
    );


    if (!compareCount) return;


    const totalCompared = getComparedProducts().length;


    compareCount.textContent = `(${totalCompared})`;

}


/* ========================================
   10. UPDATE CART COUNT
======================================== */

const cartCount = document.getElementById("cartCount");

const cartButton = document.querySelector(".cart-button");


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


/* ========================================
   11. DEFAULT PRODUCT OPTIONS
======================================== */

function getDefaultProductOptions(product) {

    const selectedOptions = {};

    let unitPrice = Number(product.price);

    const options = product.options || [];


    options.forEach(option => {

        if (!Array.isArray(option.choices)) return;

        if (option.choices.length === 0) return;


        const firstChoice = option.choices[0];

        selectedOptions[option.name] = firstChoice.value;


        if (
            option.type === "storage" &&
            Number.isFinite(Number(firstChoice.price))
        ) {

            unitPrice = Number(firstChoice.price);

        }

    });


    return {
        selectedOptions,
        unitPrice
    };

}


/* ========================================
   12. ADD PRODUCT TO CART
======================================== */

function addProductToCart(product, button) {

    if (!product) return;


    const cart = getCart();

    const {
        selectedOptions,
        unitPrice
    } = getDefaultProductOptions(product);


    const selectedOptionsKey = JSON.stringify(selectedOptions);


    const existingItem = cart.find(item => {

        return (
            item.productId === product.id &&
            JSON.stringify(item.options || {}) === selectedOptionsKey
        );

    });


    if (existingItem) {

        existingItem.quantity =
            (Number(existingItem.quantity) || 0) + 1;

        existingItem.unitPrice = unitPrice;

    } else {

        cart.push({

            productId: product.id,

            quantity: 1,

            options: selectedOptions,

            unitPrice: unitPrice

        });

    }


    const saved = saveCart(cart);


    if (!saved) {

        alert(
            "We couldn't add this product to your cart. Please check your browser storage."
        );

        return;

    }


    updateCartCount();

    showAddToCartFeedback(button);

}


/* ========================================
   13. ADD TO CART FEEDBACK
======================================== */

function showAddToCartFeedback(button) {

    if (!button) return;


    if (cartButton) {

        cartButton.classList.remove("is-bouncing");

        void cartButton.offsetWidth;

        cartButton.classList.add("is-bouncing");

    }


    const originalText = button.textContent;

    button.textContent = "✓";

    button.classList.add("added");

    button.disabled = true;


    setTimeout(() => {

        button.textContent = originalText;

        button.classList.remove("added");

        button.disabled = false;

    }, 700);

}


/* ========================================
   14. GENERATE PRODUCT CARDS
======================================== */

function createProductCard(product, index) {

    const productUrl =
        `product.html?id=${encodeURIComponent(product.id)}`;

    const productName = escapeHTML(product.name);

    const productCategory = escapeHTML(product.category);

    const categoryLabel = escapeHTML(
        product.categoryLabel || product.category
    );

    const productImage = escapeHTML(product.image);

    const imageAlt = escapeHTML(
        product.imageAlt || product.name
    );

    const productPrice = formatPrice(product.price);


    const productBadge = product.badge
        ? `
            <span class="product-label">
                ${escapeHTML(product.badge)}
            </span>
        `
        : "";


    const isWishlisted = isProductInWishlist(product.id);

    const isCompared = isProductBeingCompared(product.id);


    return `

        <article
            class="product-card shop-product-card"
            data-product-id="${escapeHTML(product.id)}"
            data-category="${productCategory}"
            data-price="${Number(product.price)}"
            data-name="${productName}"
            data-featured-order="${index}"
        >

            <div class="product-image">

                ${productBadge}


                <button
                    class="wishlist-button ${isWishlisted ? "is-liked" : ""}"
                    type="button"
                    aria-label="${isWishlisted
                        ? `Remove ${productName} from wishlist`
                        : `Add ${productName} to wishlist`}"
                    aria-pressed="${isWishlisted}"
                >
                    ${isWishlisted ? "♥" : "♡"}
                </button>


                <a
                    href="${productUrl}"
                    aria-label="View ${productName} details"
                >

                    <img
                        src="${productImage}"
                        alt="${imageAlt}"
                        loading="lazy"
                    >

                </a>

            </div>


            <div class="product-details">

                <p class="product-category">
                    ${escapeHTML(categoryLabel.toUpperCase())}
                </p>


                <h3>
                    <a href="${productUrl}">
                        ${productName}
                    </a>
                </h3>


                <div class="product-bottom">

                    <p class="product-price">
                        ${productPrice}
                    </p>


                    <button
                        class="add-to-cart"
                        type="button"
                        aria-label="Add ${productName} to cart"
                    >
                        +
                    </button>

                </div>


                <button
                    class="compare-product-button"
                    type="button"
                    aria-pressed="${isCompared}"
                    aria-label="${isCompared
                        ? `Remove ${productName} from comparison`
                        : `Add ${productName} to comparison`}"
                >
                    ${isCompared ? "✓ Added to Compare" : "⇄ Compare"}
                </button>

            </div>

        </article>

    `;

}


/* ========================================
   15. RENDER ALL PRODUCTS
======================================== */

function renderProducts() {

    if (!productGrid) return;


    if (products.length === 0) {

        productGrid.innerHTML = `
            <p class="product-loading-message">
                No products are currently available.
            </p>
        `;

        if (resultsCount) {
            resultsCount.textContent = "Showing 0 products";
        }

        return;

    }


    productGrid.innerHTML = orderedProducts
        .map((product, index) => {

            return createProductCard(product, index);

        })
        .join("");


    if (resultsCount) {

        const productWord = products.length === 1
            ? "product"
            : "products";

        resultsCount.textContent =
            `Showing ${products.length} ${productWord}`;

    }

}


/* ========================================
   16. THEME TOGGLE
======================================== */

const themeToggle = document.getElementById("themeToggle");

const systemTheme = window.matchMedia(
    "(prefers-color-scheme: dark)"
);


function applyTheme(theme, savePreference = false) {

    document.documentElement.setAttribute("data-theme", theme);


    if (savePreference) {
        localStorage.setItem("techora-theme", theme);
    }


    const themeMeta = document.querySelector(
        'meta[name="theme-color"]'
    );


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


function handleSystemThemeChange(event) {

    const savedTheme = localStorage.getItem("techora-theme");

    if (!savedTheme) {

        applyTheme(
            event.matches ? "dark" : "light"
        );

    }

}


if (typeof systemTheme.addEventListener === "function") {

    systemTheme.addEventListener(
        "change",
        handleSystemThemeChange
    );

} else if (typeof systemTheme.addListener === "function") {

    systemTheme.addListener(handleSystemThemeChange);

}


/* ========================================
   17. MOBILE NAVIGATION
======================================== */

const menuToggle = document.getElementById("menuToggle");

const mainNav = document.getElementById("mainNav");


function closeMenu() {

    if (!menuToggle || !mainNav) return;

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute(
        "aria-label",
        "Open navigation menu"
    );

    mainNav.classList.remove("is-open");

}


if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", () => {

        const isExpanded =
            menuToggle.getAttribute("aria-expanded") === "true";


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


        mainNav.classList.toggle("is-open");

    });


    mainNav.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMenu);

    });


    document.addEventListener("keydown", event => {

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
   18. PRODUCT FILTERING AND SEARCH
======================================== */

const filterButtons = document.querySelectorAll(".filter-button");

const productSearch = document.getElementById("productSearch");

const sortProducts = document.getElementById("sortProducts");


let activeCategory = "all";


const searchParams = new URLSearchParams(window.location.search);

const initialSearch = searchParams.get("search");


if (productSearch && initialSearch) {

    productSearch.value = initialSearch;

}


function filterAndSortProducts() {

    if (!productGrid) return;


    const productCards = Array.from(
        productGrid.querySelectorAll(".shop-product-card")
    );


    const searchTerm = productSearch
        ? productSearch.value.trim().toLowerCase()
        : "";


    const selectedProducts = productCards.filter(product => {

        const productCategory = product.dataset.category.toLowerCase();

        const productName = product.dataset.name.toLowerCase();

        const productPrice = Number(product.dataset.price);


        const categoryMatches =
            activeCategory === "all" ||
            productCategory === activeCategory;


        const searchMatches =
            productName.includes(searchTerm) ||
            productCategory.includes(searchTerm) ||
            String(productPrice).includes(searchTerm);


        return categoryMatches && searchMatches;

    });


    const sortValue = sortProducts
        ? sortProducts.value
        : "featured";


    if (sortValue === "price-low") {

        selectedProducts.sort((a, b) => {

            return Number(a.dataset.price) -
                Number(b.dataset.price);

        });

    }


    if (sortValue === "price-high") {

        selectedProducts.sort((a, b) => {

            return Number(b.dataset.price) -
                Number(a.dataset.price);

        });

    }


    if (sortValue === "name") {

        selectedProducts.sort((a, b) => {

            return a.dataset.name.localeCompare(
                b.dataset.name
            );

        });

    }


    if (sortValue === "featured") {

        selectedProducts.sort((a, b) => {

            return Number(a.dataset.featuredOrder) -
                Number(b.dataset.featuredOrder);

        });

    }


    productCards.forEach(product => {

        product.hidden = true;

    });


    selectedProducts.forEach(product => {

        product.hidden = false;

        productGrid.appendChild(product);

    });


    if (resultsCount) {

        const productWord = selectedProducts.length === 1
            ? "product"
            : "products";

        resultsCount.textContent =
            `Showing ${selectedProducts.length} ${productWord}`;

    }


    if (emptyProducts) {

        emptyProducts.hidden =
            selectedProducts.length !== 0;

    }

}


/* ========================================
   19. CATEGORY FILTERS
======================================== */

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        activeCategory = button.dataset.filter;


        filterButtons.forEach(filterButton => {

            const isActive = filterButton === button;

            filterButton.classList.toggle(
                "active",
                isActive
            );

            filterButton.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });


        filterAndSortProducts();

    });

});


/* ========================================
   20. PRODUCT SEARCH
======================================== */

if (productSearch) {

    productSearch.addEventListener(
        "input",
        filterAndSortProducts
    );

}


/* ========================================
   21. PRODUCT SORTING
======================================== */

if (sortProducts) {

    sortProducts.addEventListener(
        "change",
        filterAndSortProducts
    );

}


/* ========================================
   22. RESET FILTERS
======================================== */

if (resetFilters) {

    resetFilters.addEventListener("click", () => {

        activeCategory = "all";


        if (productSearch) {
            productSearch.value = "";
        }


        if (sortProducts) {
            sortProducts.value = "featured";
        }


        filterButtons.forEach(button => {

            const isAll = button.dataset.filter === "all";

            button.classList.toggle("active", isAll);

            button.setAttribute(
                "aria-pressed",
                String(isAll)
            );

        });


        filterAndSortProducts();

    });

}


/* ========================================
   23. WISHLIST INTERACTION
======================================== */

if (productGrid) {

    productGrid.addEventListener("click", event => {

        const button = event.target.closest(".wishlist-button");

        if (!button) return;


        const productCard = button.closest(".shop-product-card");

        if (!productCard) return;


        const productId = productCard.dataset.productId;

        const productName = productCard.dataset.name;


        const isNowWishlisted = toggleWishlistProduct(productId);


        if (isNowWishlisted === null) {

            alert(
                "We couldn't update your wishlist. Please check your browser storage."
            );

            return;

        }


        button.classList.toggle(
            "is-liked",
            isNowWishlisted
        );


        button.textContent = isNowWishlisted ? "♥" : "♡";


        button.setAttribute(
            "aria-pressed",
            String(isNowWishlisted)
        );


        button.setAttribute(
            "aria-label",
            isNowWishlisted
                ? `Remove ${productName} from wishlist`
                : `Add ${productName} to wishlist`
        );

    });

}


/* ========================================
   24. PRODUCT COMPARISON INTERACTION
======================================== */

if (productGrid) {

    productGrid.addEventListener("click", event => {

        const button = event.target.closest(
            ".compare-product-button"
        );

        if (!button) return;


        const productCard = button.closest(".shop-product-card");

        if (!productCard) return;


        const productId = productCard.dataset.productId;

        const productName = productCard.dataset.name;


        const result = toggleComparedProduct(productId);


        if (result === null) {

            return;

        }


        button.textContent = result
            ? "✓ Added to Compare"
            : "⇄ Compare";


        button.setAttribute(
            "aria-pressed",
            String(result)
        );


        button.setAttribute(
            "aria-label",
            result
                ? `Remove ${productName} from comparison`
                : `Add ${productName} to comparison`
        );


        updateCompareCount();

    });

}


/* ========================================
   25. ADD TO CART INTERACTION
======================================== */

if (productGrid) {

    productGrid.addEventListener("click", event => {

        const button = event.target.closest(".add-to-cart");

        if (!button) return;


        const productCard = button.closest(".shop-product-card");

        if (!productCard) return;


        const productId = productCard.dataset.productId;

        const selectedProduct = products.find(product => {

            return product.id === productId;

        });


        if (!selectedProduct) {

            console.error(
                "Product not found in catalogue:",
                productId
            );

            return;

        }


        addProductToCart(selectedProduct, button);

    });

}


/* ========================================
   26. SYNC STORAGE BETWEEN TABS
======================================== */

window.addEventListener("storage", event => {

    if (event.key === WISHLIST_STORAGE_KEY) {

        const wishlistButtons = productGrid
            ? productGrid.querySelectorAll(".wishlist-button")
            : [];


        wishlistButtons.forEach(button => {

            const productCard = button.closest(".shop-product-card");

            if (!productCard) return;


            const productId = productCard.dataset.productId;

            const productName = productCard.dataset.name;

            const isWishlisted = isProductInWishlist(productId);


            button.classList.toggle(
                "is-liked",
                isWishlisted
            );


            button.textContent = isWishlisted ? "♥" : "♡";


            button.setAttribute(
                "aria-pressed",
                String(isWishlisted)
            );


            button.setAttribute(
                "aria-label",
                isWishlisted
                    ? `Remove ${productName} from wishlist`
                    : `Add ${productName} to wishlist`
            );

        });

    }


    if (event.key === COMPARE_STORAGE_KEY) {

        const compareButtons = productGrid
            ? productGrid.querySelectorAll(".compare-product-button")
            : [];


        compareButtons.forEach(button => {

            const productCard = button.closest(".shop-product-card");

            if (!productCard) return;


            const productId = productCard.dataset.productId;

            const productName = productCard.dataset.name;

            const isCompared = isProductBeingCompared(productId);


            button.textContent = isCompared
                ? "✓ Added to Compare"
                : "⇄ Compare";


            button.setAttribute(
                "aria-pressed",
                String(isCompared)
            );


            button.setAttribute(
                "aria-label",
                isCompared
                    ? `Remove ${productName} from comparison`
                    : `Add ${productName} to comparison`
            );

        });


        updateCompareCount();

    }


    if (event.key === "techora-cart") {

        updateCartCount();

    }

});


/* ========================================
   27. CURRENT YEAR
======================================== */

const currentYear = document.getElementById("currentYear");


if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


/* ========================================
   28. INITIALISE SHOP PAGE
======================================== */

updateCartCount();

renderProducts();

createCompareShortcut();

updateCompareCount();

filterAndSortProducts();
