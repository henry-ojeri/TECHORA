
/* ========================================
   TECHORA - CHECKOUT JAVASCRIPT
======================================== */


/* ========================================
   1. STORAGE AND DELIVERY SETTINGS
======================================== */

const CART_STORAGE_KEY = "techora-cart";
const ORDER_STORAGE_KEY = "techora-orders";

const DELIVERY_CHARGES = {
    standard: 2500,
    express: 5000
};


/* ========================================
   2. DOM ELEMENTS
======================================== */

const checkoutForm = document.getElementById("checkoutForm");

const checkoutItems = document.getElementById("checkoutItems");

const checkoutSubtotal = document.getElementById("checkoutSubtotal");
const checkoutDelivery = document.getElementById("checkoutDelivery");
const checkoutTotal = document.getElementById("checkoutTotal");

const placeOrderButton = document.getElementById("placeOrderButton");

const cartCount = document.getElementById("cartCount");

const currentYear = document.getElementById("currentYear");

const themeToggle = document.getElementById("themeToggle");

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");


/* ========================================
   3. FORM ELEMENTS
======================================== */

const customerName = document.getElementById("customerName");
const customerEmail = document.getElementById("customerEmail");
const customerPhone = document.getElementById("customerPhone");

const deliveryState = document.getElementById("deliveryState");
const deliveryCity = document.getElementById("deliveryCity");
const deliveryAddress = document.getElementById("deliveryAddress");
const deliveryNote = document.getElementById("deliveryNote");


/* ========================================
   4. STORAGE FUNCTIONS
======================================== */

function getCart() {

    try {

        const savedCart = localStorage.getItem(CART_STORAGE_KEY);

        const cart = savedCart ? JSON.parse(savedCart) : [];

        return Array.isArray(cart) ? cart : [];

    } catch (error) {

        console.error("Unable to read cart:", error);

        return [];

    }

}


function getOrders() {

    try {

        const savedOrders = localStorage.getItem(ORDER_STORAGE_KEY);

        const orders = savedOrders ? JSON.parse(savedOrders) : [];

        return Array.isArray(orders) ? orders : [];

    } catch (error) {

        console.error("Unable to read orders:", error);

        return [];

    }

}


function saveOrders(orders) {

    localStorage.setItem(
        ORDER_STORAGE_KEY,
        JSON.stringify(orders)
    );

}


function saveCart(cart) {

    localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify(cart)
    );

}


/* ========================================
   5. PRODUCT FUNCTIONS
======================================== */

function getProduct(productId) {

    const products = window.TECHORA_PRODUCTS || [];

    return products.find(product => product.id === productId);

}


function getValidCartItems() {

    const cart = getCart();

    return cart
        .map(item => {

            const product = getProduct(item.productId);

            if (!product) {
                return null;
            }

            const quantity = Math.max(
                1,
                Number(item.quantity) || 1
            );

            const unitPrice = Number(item.unitPrice) || Number(product.price);

            return {
                ...item,
                product,
                quantity,
                unitPrice
            };

        })
        .filter(Boolean);

}


function hasInvalidCartItems() {

    const cart = getCart();

    return cart.some(item => !getProduct(item.productId));

}


/* ========================================
   6. PRICE FORMATTING
======================================== */

function formatPrice(amount) {

    if (typeof window.formatTechoraPrice === "function") {

        return window.formatTechoraPrice(amount);

    }

    return `₦${Number(amount).toLocaleString("en-NG")}`;

}


/* ========================================
   7. DELIVERY AND PAYMENT SETTINGS
======================================== */

function getDeliveryMethod() {

    const selectedMethod = document.querySelector(
        'input[name="deliveryMethod"]:checked'
    );

    return selectedMethod ? selectedMethod.value : "standard";

}


function getDeliveryCharge() {

    const method = getDeliveryMethod();

    return DELIVERY_CHARGES[method] || DELIVERY_CHARGES.standard;

}


function getPaymentMethod() {

    const selectedPayment = document.querySelector(
        'input[name="paymentMethod"]:checked'
    );

    return selectedPayment ? selectedPayment.value : "card";

}


/* ========================================
   8. CART COUNT
======================================== */

function updateCartCount() {

    if (!cartCount) {
        return;
    }

    const cart = getCart();

    const totalQuantity = cart.reduce((total, item) => {

        return total + (Number(item.quantity) || 0);

    }, 0);

    cartCount.textContent = totalQuantity;

}


/* ========================================
   9. PRODUCT OPTIONS
======================================== */

function formatProductOptions(options) {

    if (!options) {
        return "";
    }

    if (Array.isArray(options)) {

        return options
            .map(option => {

                if (typeof option === "string") {
                    return option;
                }

                if (option && typeof option === "object") {

                    return Object.values(option)
                        .filter(Boolean)
                        .join(": ");

                }

                return "";

            })
            .filter(Boolean)
            .join(" · ");

    }

    if (typeof options === "object") {

        return Object.entries(options)
            .map(([key, value]) => `${key}: ${value}`)
            .join(" · ");

    }

    return String(options);

}


/* ========================================
   10. HTML SECURITY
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
   11. CHECKOUT PRODUCT DISPLAY
======================================== */

function createCheckoutItem(item) {

    const product = item.product;

    const itemTotal = item.unitPrice * item.quantity;

    const options = formatProductOptions(item.options);

    return `
        <article class="checkout-item">

            <div class="checkout-item-image">

                <img
                    src="${escapeHTML(product.image)}"
                    alt="${escapeHTML(product.imageAlt || product.name)}"
                >

                <span class="checkout-item-quantity">
                    ${item.quantity}
                </span>

            </div>

            <div class="checkout-item-details">

                <h4>${escapeHTML(product.name)}</h4>

                ${
                    options
                        ? `<p class="checkout-item-options">${escapeHTML(options)}</p>`
                        : ""
                }

                <span class="checkout-item-unit-price">
                    ${formatPrice(item.unitPrice)} each
                </span>

            </div>

            <strong class="checkout-item-total">
                ${formatPrice(itemTotal)}
            </strong>

        </article>
    `;

}


function renderCheckoutItems() {

    if (!checkoutItems) {
        return;
    }

    const cart = getValidCartItems();

    if (hasInvalidCartItems()) {

        checkoutItems.innerHTML = `
            <p class="checkout-empty-message">
                Some products in your cart are no longer available.
                Please return to your cart and review your items.
            </p>
        `;

        if (placeOrderButton) {
            placeOrderButton.disabled = true;
        }

        return;

    }

    if (cart.length === 0) {

        checkoutItems.innerHTML = `
            <p class="checkout-empty-message">
                Your shopping cart is empty.
                <a href="shop.html">Continue shopping</a>.
            </p>
        `;

        if (placeOrderButton) {
            placeOrderButton.disabled = true;
        }

        return;

    }

    checkoutItems.innerHTML = cart
        .map(createCheckoutItem)
        .join("");

    if (placeOrderButton) {
        placeOrderButton.disabled = false;
    }

}


/* ========================================
   12. ORDER SUMMARY
======================================== */

function calculateSubtotal() {

    const cart = getValidCartItems();

    return cart.reduce((total, item) => {

        return total + (item.unitPrice * item.quantity);

    }, 0);

}


function updateOrderSummary() {

    if (!checkoutSubtotal || !checkoutDelivery || !checkoutTotal) {
        return;
    }

    const subtotal = calculateSubtotal();

    const deliveryCharge = subtotal > 0
        ? getDeliveryCharge()
        : 0;

    const total = subtotal + deliveryCharge;

    checkoutSubtotal.textContent = formatPrice(subtotal);

    checkoutDelivery.textContent = formatPrice(deliveryCharge);

    checkoutTotal.textContent = formatPrice(total);

}


/* ========================================
   13. UPDATE CHECKOUT PAGE
======================================== */

function updateCheckoutPage() {

    renderCheckoutItems();

    updateOrderSummary();

    updateCartCount();

}


/* ========================================
   14. DELIVERY METHOD EVENTS
======================================== */

document.querySelectorAll(
    'input[name="deliveryMethod"]'
).forEach(method => {

    method.addEventListener("change", updateOrderSummary);

});


/* ========================================
   15. PAYMENT METHOD EVENTS
======================================== */

document.querySelectorAll(
    'input[name="paymentMethod"]'
).forEach(method => {

    method.addEventListener("change", () => {

        console.log(
            "Selected payment method:",
            getPaymentMethod()
        );

    });

});


/* ========================================
   16. ORDER REFERENCE
======================================== */

function generateOrderReference() {

    const date = new Date();

    const datePart = [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0")
    ].join("");

    const randomPart = Math.random()
        .toString(36)
        .substring(2, 8)
        .toUpperCase();

    return `TECH-${datePart}-${randomPart}`;

}


/* ========================================
   17. CUSTOMER INFORMATION
======================================== */

function getCustomerInformation() {

    return {

        name: customerName.value.trim(),

        email: customerEmail.value.trim(),

        phone: customerPhone.value.trim()

    };

}


/* ========================================
   18. DELIVERY INFORMATION
======================================== */

function getDeliveryInformation() {

    return {

        state: deliveryState.value,

        city: deliveryCity.value.trim(),

        address: deliveryAddress.value.trim(),

        note: deliveryNote.value.trim(),

        method: getDeliveryMethod(),

        charge: getDeliveryCharge()

    };

}


/* ========================================
   19. FORM VALIDATION
======================================== */

function validateCheckoutForm() {

    if (getCart().length === 0) {

        alert("Your shopping cart is empty.");

        return false;

    }

    if (hasInvalidCartItems()) {

        alert(
            "Some products in your cart are unavailable. Please review your cart."
        );

        return false;

    }

    if (!checkoutForm.checkValidity()) {

        checkoutForm.reportValidity();

        return false;

    }

    if (!document.querySelector(
        'input[name="deliveryMethod"]:checked'
    )) {

        alert("Please select a delivery method.");

        return false;

    }

    if (!document.querySelector(
        'input[name="paymentMethod"]:checked'
    )) {

        alert("Please select a payment method.");

        return false;

    }

    return true;

}


/* ========================================
   20. CREATE ORDER
======================================== */

function createOrder() {

    const cart = getValidCartItems();

    const subtotal = calculateSubtotal();

    const delivery = getDeliveryInformation();

    const orderItems = cart.map(item => {

        return {

            productId: item.product.id,

            name: item.product.name,

            image: item.product.image,

            quantity: item.quantity,

            options: item.options || {},

            unitPrice: item.unitPrice,

            totalPrice: item.unitPrice * item.quantity

        };

    });

    const paymentMethod = getPaymentMethod();

    return {

        orderId: generateOrderReference(),

        date: new Date().toISOString(),

        status: "Order confirmed",

        customer: getCustomerInformation(),

        delivery,

        payment: {

            method: paymentMethod,

            status: "Pending"

        },

        items: orderItems,

        subtotal,

        deliveryCharge: delivery.charge,

        total: subtotal + delivery.charge

    };

}


/* ========================================
   21. SAVE ORDER AND CLEAR CART
======================================== */

function completeOrder(order) {

    const previousOrders = localStorage.getItem(ORDER_STORAGE_KEY);

    const previousCart = localStorage.getItem(CART_STORAGE_KEY);

    try {

        const orders = getOrders();

        orders.push(order);

        saveOrders(orders);

        saveCart([]);

        return true;

    } catch (error) {

        console.error("Unable to complete order:", error);

        // Restore the previous data if saving fails.

        try {

            if (previousOrders === null) {
                localStorage.removeItem(ORDER_STORAGE_KEY);
            } else {
                localStorage.setItem(ORDER_STORAGE_KEY, previousOrders);
            }

            if (previousCart === null) {
                localStorage.removeItem(CART_STORAGE_KEY);
            } else {
                localStorage.setItem(CART_STORAGE_KEY, previousCart);
            }

        } catch (restoreError) {

            console.error("Unable to restore checkout data:", restoreError);

        }

        return false;

    }

}


/* ========================================
   22. PLACE ORDER
======================================== */

function placeOrder(event) {

    event.preventDefault();

    if (!validateCheckoutForm()) {
        return;
    }

    const order = createOrder();

    const orderSaved = completeOrder(order);

    if (!orderSaved) {

        alert(
            "We couldn't save your order. Your cart has been preserved. Please try again."
        );

        return;

    }

    updateCheckoutPage();

    alert(
        `Your order has been placed successfully!\n\nOrder Reference: ${order.orderId}\n\nThank you for shopping with TECHORA.`
    );

    window.location.href = `order-confirmation.html?order=${encodeURIComponent(order.orderId)}`;

}


if (checkoutForm) {

    checkoutForm.addEventListener("submit", placeOrder);

}


/* ========================================
   23. THEME TOGGLE
======================================== */

if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        const currentTheme = document.documentElement.getAttribute(
            "data-theme"
        );

        const newTheme = currentTheme === "dark"
            ? "light"
            : "dark";

        document.documentElement.setAttribute(
            "data-theme",
            newTheme
        );

        localStorage.setItem("techora-theme", newTheme);

    });

}


/* ========================================
   24. MOBILE NAVIGATION
======================================== */

if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", () => {

        const isOpen = mainNav.classList.toggle("is-open");

        menuToggle.classList.toggle("is-active", isOpen);

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });

}


/* ========================================
   25. FOOTER YEAR
======================================== */

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


/* ========================================
   26. INITIALISE CHECKOUT
======================================== */

updateCheckoutPage();
