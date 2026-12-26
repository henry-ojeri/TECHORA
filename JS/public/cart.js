
/* ========================================
   TECHORA - SHOPPING CART JAVASCRIPT
======================================== */


/* ========================================
   1. CART STORAGE
======================================== */

const CART_STORAGE_KEY = "techora-cart";


function getCart() {

    try {

        const savedCart = localStorage.getItem(CART_STORAGE_KEY);

        return savedCart ? JSON.parse(savedCart) : [];

    } catch (error) {

        console.error("Unable to read shopping cart:", error);

        return [];

    }

}


function saveCart(cart) {

    try {

        localStorage.setItem(
            CART_STORAGE_KEY,
            JSON.stringify(cart)
        );

    } catch (error) {

        console.error("Unable to save shopping cart:", error);

        alert("Your cart could not be updated. Please try again.");

    }

}


/* ========================================
   2. PAGE ELEMENTS
======================================== */

const cartLayout = document.getElementById("cartLayout");
const emptyCart = document.getElementById("emptyCart");
const cartItemsList = document.getElementById("cartItemsList");
const cartItemsCount = document.getElementById("cartItemsCount");

const cartSubtotal = document.getElementById("cartSubtotal");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");

const checkoutButton = document.getElementById("checkoutButton");

const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

const currentYear = document.getElementById("currentYear");


/* ========================================
   3. PRICE FORMATTER
======================================== */

function formatPrice(amount) {

    if (typeof window.formatTechoraPrice === "function") {

        return window.formatTechoraPrice(amount);

    }

    return `₦${Number(amount).toLocaleString("en-NG")}`;

}


/* ========================================
   4. PRODUCT INFORMATION
======================================== */

function getProduct(productId) {

    const products = window.TECHORA_PRODUCTS || [];

    return products.find(product => product.id === productId);

}


function getItemTotal(item) {

    const quantity = Number(item.quantity) || 1;

    const product = getProduct(item.productId);

    const unitPrice = Number(item.unitPrice) || Number(product?.price) || 0;

    return quantity * unitPrice;

}


/* ========================================
   5. CART COUNT
======================================== */

function updateCartCount() {

    const cart = getCart();

    const totalQuantity = cart.reduce((total, item) => {

        return total + (Number(item.quantity) || 0);

    }, 0);

    if (cartCount) {

        cartCount.textContent = totalQuantity;

    }

}


/* ========================================
   6. CREATE CART ITEM
======================================== */

function createCartItem(item, index) {

    const product = getProduct(item.productId);

    if (!product) {

        return "";

    }

    const quantity = Math.max(1, Number(item.quantity) || 1);

    const unitPrice = Number(item.unitPrice) || Number(product.price);

    const itemTotal = quantity * unitPrice;

    const selectedOptions = item.options || {};


    const optionsHTML = Object.entries(selectedOptions)
        .map(([key, value]) => {

            return `
                <span class="cart-item-option">
                    ${key}: ${value}
                </span>
            `;

        })
        .join("");


    return `

        <article class="cart-item" data-index="${index}">

            <div class="cart-item-image">

                <img
                    src="${product.image}"
                    alt="${product.imageAlt || product.name}"
                >

            </div>


            <div class="cart-item-details">

                <div class="cart-item-information">

                    <span class="cart-item-category">
                        ${product.categoryLabel || product.category || ""}
                    </span>

                    <h3>
                        ${product.name}
                    </h3>

                    <div class="cart-item-options">
                        ${optionsHTML}
                    </div>

                </div>


                <div class="cart-item-bottom">

                    <div class="cart-item-quantity">

                        <button
                            type="button"
                            class="quantity-button"
                            data-action="decrease"
                            data-index="${index}"
                            aria-label="Decrease quantity"
                            ${quantity <= 1 ? "disabled" : ""}
                        >
                            −
                        </button>

                        <span class="quantity-value">
                            ${quantity}
                        </span>

                        <button
                            type="button"
                            class="quantity-button"
                            data-action="increase"
                            data-index="${index}"
                            aria-label="Increase quantity"
                            ${quantity >= 10 ? "disabled" : ""}
                        >
                            +
                        </button>

                    </div>


                    <button
                        type="button"
                        class="cart-item-remove"
                        data-action="remove"
                        data-index="${index}"
                    >
                        Remove
                    </button>

                </div>

            </div>


            <div class="cart-item-price">

                <strong>
                    ${formatPrice(itemTotal)}
                </strong>

                <span>
                    ${formatPrice(unitPrice)} each
                </span>

            </div>

        </article>

    `;

}


/* ========================================
   7. RENDER CART
======================================== */

function renderCart() {

    const cart = getCart();

    const validCart = cart.filter(item => {

        return getProduct(item.productId);

    });


    /*
        Remove products that no longer exist
        in the central product catalogue.
    */

    if (validCart.length !== cart.length) {

        saveCart(validCart);

    }


    const totalQuantity = validCart.reduce((total, item) => {

        return total + (Number(item.quantity) || 0);

    }, 0);


    const subtotal = validCart.reduce((total, item) => {

        return total + getItemTotal(item);

    }, 0);


    updateCartCount();


    /* EMPTY CART */

    if (validCart.length === 0) {

        if (cartLayout) {

            cartLayout.hidden = true;

        }

        if (emptyCart) {

            emptyCart.hidden = false;

        }

        if (cartItemsList) {

            cartItemsList.innerHTML = "";

        }

        if (cartItemsCount) {

            cartItemsCount.textContent = "0 items";

        }

        if (cartSubtotal) {

            cartSubtotal.textContent = formatPrice(0);

        }

        if (cartTotal) {

            cartTotal.textContent = formatPrice(0);

        }

        return;

    }


    /* CART WITH PRODUCTS */

    if (emptyCart) {

        emptyCart.hidden = true;

    }

    if (cartLayout) {

        cartLayout.hidden = false;

    }


    if (cartItemsList) {

        cartItemsList.innerHTML = validCart
            .map((item, index) => createCartItem(item, index))
            .join("");

    }


    if (cartItemsCount) {

        cartItemsCount.textContent =
            `${totalQuantity} ${totalQuantity === 1 ? "item" : "items"}`;

    }


    if (cartSubtotal) {

        cartSubtotal.textContent = formatPrice(subtotal);

    }

    if (cartTotal) {

        cartTotal.textContent = formatPrice(subtotal);

    }

}


/* ========================================
   8. QUANTITY AND REMOVE ACTIONS
======================================== */

if (cartItemsList) {

    cartItemsList.addEventListener("click", event => {

        const actionButton = event.target.closest("[data-action]");

        if (!actionButton) {

            return;

        }


        const action = actionButton.dataset.action;

        const index = Number(actionButton.dataset.index);

        const cart = getCart();


        if (!Number.isInteger(index) || !cart[index]) {

            return;

        }


        /* INCREASE QUANTITY */

        if (action === "increase") {

            const currentQuantity = Number(cart[index].quantity) || 1;

            if (currentQuantity < 10) {

                cart[index].quantity = currentQuantity + 1;

            }

        }


        /* DECREASE QUANTITY */

        if (action === "decrease") {

            const currentQuantity = Number(cart[index].quantity) || 1;

            if (currentQuantity > 1) {

                cart[index].quantity = currentQuantity - 1;

            }

        }


        /* REMOVE PRODUCT */

        if (action === "remove") {

           cart.splice(index, 1);

        }


        saveCart(cart);

        renderCart();

    });

}


/* ========================================
   9. CHECKOUT NAVIGATION
======================================== */

if (checkoutButton) {

    checkoutButton.addEventListener("click", event => {

        event.preventDefault();

        const cart = getCart();

        const hasProducts = cart.some(item => {

            return getProduct(item.productId);

        });


        if (!hasProducts) {

            alert(
                "Your shopping cart is empty. Add products before proceeding to checkout."
            );

            return;

        }


        window.location.href = "checkout.html";

    });

}


/* ========================================
   10. THEME TOGGLE
======================================== */

function applyTheme(theme) {

    document.documentElement.setAttribute("data-theme", theme);

    localStorage.setItem("techora-theme", theme);

}


if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        const currentTheme =
            document.documentElement.getAttribute("data-theme");

        const newTheme = currentTheme === "dark" ? "light" : "dark";

        applyTheme(newTheme);

    });

}


/* ========================================
   11. MOBILE NAVIGATION
======================================== */

if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", () => {

        const isOpen = mainNav.classList.toggle("is-open");

        menuToggle.classList.toggle("is-active", isOpen);

        menuToggle.setAttribute("aria-expanded", String(isOpen));

    });


    mainNav.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            mainNav.classList.remove("is-open");

            menuToggle.classList.remove("is-active");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


/* ========================================
   12. FOOTER YEAR
======================================== */

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


/* ========================================
   13. INITIALIZE CART
======================================== */

renderCart();
