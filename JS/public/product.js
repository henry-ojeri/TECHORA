
/* ========================================
   TECHORA - PRODUCT DETAILS JAVASCRIPT
======================================== */


/* ========================================
   1. PRODUCT CATALOGUE AND PAGE ELEMENTS
======================================== */

const products = window.TECHORA_PRODUCTS || [];

const productDetails = document.getElementById("productDetails");
const productNotFound = document.getElementById("productNotFound");

const productMainImage = document.getElementById("productMainImage");
const productBadge = document.getElementById("productBadge");
const productCategory = document.getElementById("productCategory");
const productName = document.getElementById("productName");
const productShortDescription = document.getElementById("productShortDescription");

const productPrice = document.getElementById("productPrice");
const productTotalPrice = document.getElementById("productTotalPrice");

const productOptions = document.getElementById("productOptions");
const productQuantity = document.getElementById("productQuantity");

const productFullDescription = document.getElementById("productFullDescription");
const productSpecifications = document.getElementById("productSpecifications");

const productBreadcrumbName = document.getElementById("productBreadcrumbName");
const productCategoryBreadcrumb = document.getElementById("productCategoryBreadcrumb");

const relatedProductsContainer = document.getElementById("relatedProducts");

const addToCartButton = document.getElementById("addToCart");
const wishlistButton = document.getElementById("productWishlist");

const cartCount = document.getElementById("cartCount");


/* Read product ID from URL */

const urlParameters = new URLSearchParams(window.location.search);
const productId = urlParameters.get("id");


/* Find requested product */

const currentProduct = products.find(product => {
    return product.id === productId;
});


/* Selected product information */

let selectedOptions = {};

let currentPrice = 0;


/* ========================================
   2. SAFE HTML OUTPUT
======================================== */

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => {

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
   3. PRICE FORMATTING
======================================== */

function formatPrice(amount) {

    if (typeof window.formatTechoraPrice === "function") {
        return window.formatTechoraPrice(amount);
    }

    return `₦${Number(amount).toLocaleString("en-NG")}`;

}


/* ========================================
   4. LOCAL STORAGE HELPERS
======================================== */

function readStorage(key, fallback = []) {

    try {

        const storedValue = localStorage.getItem(key);

        if (!storedValue) {
            return fallback;
        }

        const parsedValue = JSON.parse(storedValue);

        return Array.isArray(parsedValue)
            ? parsedValue
            : fallback;

    } catch (error) {

        console.error(`Unable to read ${key}:`, error);

        return fallback;

    }

}


function saveStorage(key, value) {

    try {

        localStorage.setItem(key, JSON.stringify(value));

        return true;

    } catch (error) {

        console.error(`Unable to save ${key}:`, error);

        return false;

    }

}


/* ========================================
   5. THEME TOGGLE
======================================== */

const themeToggle = document.getElementById("themeToggle");

const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");


function applyTheme(theme, savePreference = false) {

    document.documentElement.setAttribute("data-theme", theme);

    if (savePreference) {
        localStorage.setItem("techora-theme", theme);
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
        applyTheme(event.matches ? "dark" : "light");
    }

}


if (typeof systemTheme.addEventListener === "function") {

    systemTheme.addEventListener("change", handleSystemThemeChange);

} else if (typeof systemTheme.addListener === "function") {

    systemTheme.addListener(handleSystemThemeChange);

}


/* ========================================
   6. MOBILE NAVIGATION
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
   7. PRODUCT NOT FOUND
======================================== */

function showProductNotFound() {

    if (productDetails) {
        productDetails.hidden = true;
    }

    if (productNotFound) {
        productNotFound.hidden = false;
    }

    document.title = "Product Not Found | TECHORA";

}


if (!currentProduct) {
    showProductNotFound();
}


/* ========================================
   8. DISPLAY PRODUCT INFORMATION
======================================== */

function displayProductInformation() {

    if (!currentProduct) return;

    document.title = `${currentProduct.name} | TECHORA`;

    productCategory.textContent = currentProduct.categoryLabel;

    productName.textContent = currentProduct.name;

    productShortDescription.textContent = currentProduct.description;

    productFullDescription.textContent = currentProduct.description;

    productMainImage.src = currentProduct.image;

    productMainImage.alt =
        currentProduct.imageAlt || currentProduct.name;


    if (currentProduct.badge) {

        productBadge.textContent = currentProduct.badge;
        productBadge.hidden = false;

    } else {

        productBadge.hidden = true;

    }


    productBreadcrumbName.textContent = currentProduct.name;

    productCategoryBreadcrumb.textContent = currentProduct.categoryLabel;


    currentPrice = Number(currentProduct.price);

    updateProductPrice();

    displaySpecifications();

    displayProductOptions();

    updateWishlistButton();

    displayRelatedProducts();

    displayProductReviewsLink();

}


/* ========================================
   9. UPDATE UNIT AND TOTAL PRICES
======================================== */

function updateProductPrice() {

    if (productPrice) {
        productPrice.textContent = formatPrice(currentPrice);
    }

    updateTotalPrice();

}


function updateTotalPrice() {

    if (!productTotalPrice) return;

    const quantity = getQuantity();

    const totalPrice = currentPrice * quantity;

    productTotalPrice.textContent = formatPrice(totalPrice);

}


/* ========================================
   10. DISPLAY PRODUCT OPTIONS
======================================== */

function displayProductOptions() {

    if (!productOptions) return;

    productOptions.innerHTML = "";

    selectedOptions = {};

    const options = currentProduct.options || [];


    if (options.length === 0) {

        productOptions.hidden = true;

        return;

    }


    productOptions.hidden = false;


    options.forEach((option, optionIndex) => {

        const optionName = escapeHTML(option.name);

        const optionGroup = document.createElement("div");

        optionGroup.className = "product-option-group";


        const optionHeading = document.createElement("p");

        optionHeading.className = "option-heading";

        optionHeading.innerHTML = `
            ${optionName}
            <span id="selectedOption${optionIndex}"></span>
        `;


        const choicesContainer = document.createElement("div");

        choicesContainer.className = "option-choices";


        option.choices.forEach((choice, choiceIndex) => {

            const button = document.createElement("button");

            button.type = "button";

            button.className = "option-choice";

            button.textContent = choice.label;

            button.setAttribute("aria-pressed", "false");


            button.addEventListener("click", () => {

                selectProductOption(optionIndex, choiceIndex);

            });


            choicesContainer.appendChild(button);

        });


        optionGroup.appendChild(optionHeading);

        optionGroup.appendChild(choicesContainer);

        productOptions.appendChild(optionGroup);


        if (option.choices.length > 0) {
            selectProductOption(optionIndex, 0);
        }

    });

}


/* ========================================
   11. SELECT PRODUCT OPTION
======================================== */

function selectProductOption(optionIndex, choiceIndex) {

    const option = currentProduct.options[optionIndex];

    if (!option) return;

    const choice = option.choices[choiceIndex];

    if (!choice) return;


    selectedOptions[option.name] = choice.value;


    const selectedLabel = document.getElementById(
        `selectedOption${optionIndex}`
    );

    if (selectedLabel) {
        selectedLabel.textContent = `(${choice.label})`;
    }


    const optionGroup = productOptions.querySelectorAll(
        ".product-option-group"
    )[optionIndex];

    if (optionGroup) {

        const buttons = optionGroup.querySelectorAll(".option-choice");

        buttons.forEach((button, index) => {

            const isSelected = index === choiceIndex;

            button.classList.toggle("is-selected", isSelected);

            button.setAttribute(
                "aria-pressed",
                String(isSelected)
            );

        });

    }


    updateSelectedProductPrice();

}


/* ========================================
   12. UPDATE PRICE FROM OPTIONS
======================================== */

function updateSelectedProductPrice() {

    let updatedPrice = Number(currentProduct.price);


    (currentProduct.options || []).forEach(option => {

        if (option.type !== "storage") return;

        const selectedValue = selectedOptions[option.name];

        const selectedChoice = option.choices.find(choice => {
            return choice.value === selectedValue;
        });


        if (
            selectedChoice &&
            Number.isFinite(Number(selectedChoice.price))
        ) {

            updatedPrice = Number(selectedChoice.price);

        }

    });


    currentPrice = updatedPrice;

    updateProductPrice();

}


/* ========================================
   13. DISPLAY SPECIFICATIONS
======================================== */

function displaySpecifications() {

    if (!productSpecifications) return;

    const specifications = currentProduct.specifications || [];


    if (specifications.length === 0) {

        productSpecifications.innerHTML = `
            <p>Product specifications will be updated soon.</p>
        `;

        return;

    }


    productSpecifications.innerHTML = specifications.map(specification => {

        return `
            <div class="specification-row">

                <span>
                    ${escapeHTML(specification.label)}
                </span>

                <span>
                    ${escapeHTML(specification.value)}
                </span>

            </div>
        `;

    }).join("");

}


/* ========================================
   14. QUANTITY CONTROLS
======================================== */

const decreaseQuantity = document.getElementById("decreaseQuantity");

const increaseQuantity = document.getElementById("increaseQuantity");


function getQuantity() {

    const quantity = Number(productQuantity.value);

    if (!Number.isFinite(quantity)) {
        return 1;
    }

    return Math.min(
        10,
        Math.max(1, Math.floor(quantity))
    );

}


function updateQuantity(value) {

    const quantity = Math.min(
        10,
        Math.max(1, Math.floor(Number(value) || 1))
    );

    productQuantity.value = quantity;

    updateTotalPrice();

}


if (decreaseQuantity) {

    decreaseQuantity.addEventListener("click", () => {

        updateQuantity(getQuantity() - 1);

    });

}


if (increaseQuantity) {

    increaseQuantity.addEventListener("click", () => {

        updateQuantity(getQuantity() + 1);

    });

}


if (productQuantity) {

    productQuantity.addEventListener("input", () => {

        if (productQuantity.value === "") return;

        updateTotalPrice();

    });


    productQuantity.addEventListener("change", () => {

        updateQuantity(productQuantity.value);

    });


    productQuantity.addEventListener("blur", () => {

        updateQuantity(productQuantity.value);

    });

}


/* ========================================
   15. WISHLIST
======================================== */

function getWishlist() {

    return readStorage("techora-wishlist", []);

}


function updateWishlistButton() {

    if (!wishlistButton || !currentProduct) return;

    const wishlist = getWishlist();

    const isLiked = wishlist.includes(currentProduct.id);


    wishlistButton.classList.toggle("is-liked", isLiked);

    wishlistButton.textContent = isLiked ? "♥" : "♡";

    wishlistButton.setAttribute(
        "aria-pressed",
        String(isLiked)
    );

    wishlistButton.setAttribute(
        "aria-label",
        isLiked
            ? "Remove product from wishlist"
            : "Add product to wishlist"
    );

}


if (wishlistButton && currentProduct) {

    wishlistButton.addEventListener("click", () => {

        let wishlist = getWishlist();

        const alreadySaved = wishlist.includes(currentProduct.id);


        if (alreadySaved) {

            wishlist = wishlist.filter(id => {
                return id !== currentProduct.id;
            });

        } else {

            wishlist.push(currentProduct.id);

        }


        const saved = saveStorage("techora-wishlist", wishlist);

        if (saved) {
            updateWishlistButton();
        }

    });

}


/* ========================================
   16. SHARED CART STORAGE
======================================== */


/*
    Cart item structure:

    {
        productId: "iphone-15",
        quantity: 2,
        options: {
            Storage: "128GB",
            Colour: "Black"
        },
        unitPrice: 1250000
    }
*/


function getCart() {

    return readStorage("techora-cart", []);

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


function addProductToCart() {

    if (!currentProduct) return;

    const quantity = getQuantity();

    const cart = getCart();

    const selectedOptionsKey = JSON.stringify(selectedOptions);


    const existingItem = cart.find(item => {

        return (
            item.productId === currentProduct.id &&
            JSON.stringify(item.options || {}) === selectedOptionsKey
        );

    });


    if (existingItem) {

        existingItem.quantity =
            Number(existingItem.quantity) + quantity;

        existingItem.unitPrice = currentPrice;

    } else {

        cart.push({

            productId: currentProduct.id,

            quantity: quantity,

            options: { ...selectedOptions },

            unitPrice: currentPrice

        });

    }


    const saved = saveStorage("techora-cart", cart);


    if (!saved) {

        alert(
            "We couldn't save this item to your cart. Please check your browser storage."
        );

        return;

    }


    updateCartCount();

    showAddToCartFeedback();

}


if (addToCartButton && currentProduct) {

    addToCartButton.addEventListener("click", addProductToCart);

}


/* ========================================
   17. ADD TO CART FEEDBACK
======================================== */

function showAddToCartFeedback() {

    if (!addToCartButton) return;

    addToCartButton.textContent = "Added to Cart ✓";

    addToCartButton.classList.add("added");

    addToCartButton.disabled = true;


    setTimeout(() => {

        addToCartButton.textContent = "Add to Cart";

        addToCartButton.classList.remove("added");

        addToCartButton.disabled = false;

    }, 1000);


    const cartButton = document.querySelector(".cart-button");

    if (cartButton) {

        cartButton.classList.remove("is-bouncing");

        void cartButton.offsetWidth;

        cartButton.classList.add("is-bouncing");

    }

}


/* ========================================
   18. RELATED PRODUCTS
======================================== */

function displayRelatedProducts() {

    if (!relatedProductsContainer) return;

    const otherProducts = products.filter(product => {
        return product.id !== currentProduct.id;
    });


    const sameCategory = otherProducts.filter(product => {
        return product.category === currentProduct.category;
    });


    const otherCategories = otherProducts.filter(product => {
        return product.category !== currentProduct.category;
    });


    const relatedProducts = [
        ...sameCategory,
        ...otherCategories
    ].slice(0, 3);


    relatedProductsContainer.innerHTML = relatedProducts.map(product => {

        const productUrl =
            `product.html?id=${encodeURIComponent(product.id)}`;

        return `
            <article class="related-product-card">

                <a
                    href="${productUrl}"
                    class="related-product-image"
                    aria-label="View ${escapeHTML(product.name)}"
                >

                    <img
                        src="${escapeHTML(product.image)}"
                        alt="${escapeHTML(product.imageAlt || product.name)}"
                        loading="lazy"
                    >

                </a>

                <div class="related-product-details">

                    <p class="related-product-category">
                        ${escapeHTML(product.categoryLabel)}
                    </p>

                    <h3>
                        <a href="${productUrl}">
                            ${escapeHTML(product.name)}
                        </a>
                    </h3>

                    <p class="related-product-price">
                        ${formatPrice(product.price)}
                    </p>

                </div>

            </article>
        `;

    }).join("");

}


/* ========================================
   19. PRODUCT REVIEWS LINK
======================================== */

function displayProductReviewsLink() {

    if (!currentProduct) return;

    /* Prevent duplicate review sections */

    if (document.getElementById("productReviewsLinkSection")) {
        return;
    }


    /* Create the reviews section */

    const reviewsSection = document.createElement("section");

    reviewsSection.className = "product-reviews-link-section";

    reviewsSection.id = "productReviewsLinkSection";


    const reviewsContainer = document.createElement("div");

    reviewsContainer.className = "container";


    const reviewsHeading = document.createElement("h2");

    reviewsHeading.textContent = "Customer Reviews";


    const reviewsDescription = document.createElement("p");

    reviewsDescription.textContent =
        `Read customer experiences or share your thoughts about the ${currentProduct.name}.`;


    const reviewsLink = document.createElement("a");

    reviewsLink.className = "button button-primary";

    reviewsLink.textContent = "Read Reviews & Write a Review";


    /*
        Pass the current product ID to the standalone reviews page.

        Example:
        reviews.html?id=iphone-15
    */

    reviewsLink.href =
        `reviews.html?id=${encodeURIComponent(currentProduct.id)}`;


    reviewsContainer.appendChild(reviewsHeading);

    reviewsContainer.appendChild(reviewsDescription);

    reviewsContainer.appendChild(reviewsLink);

    reviewsSection.appendChild(reviewsContainer);


    /*
        Place the review section before the related products section.
        If that section cannot be found, place it after the product details.
    */

    const relatedProductsSection =
        relatedProductsContainer
            ? relatedProductsContainer.closest("section")
            : null;


    if (relatedProductsSection) {

        relatedProductsSection.insertAdjacentElement(
            "beforebegin",
            reviewsSection
        );

    } else if (productDetails) {

        productDetails.insertAdjacentElement(
            "afterend",
            reviewsSection
        );

    }

}


/* ========================================
   20. CURRENT YEAR
======================================== */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


/* ========================================
   21. INITIALISE PRODUCT PAGE
======================================== */

if (currentProduct) {
    displayProductInformation();
}

updateCartCount();
