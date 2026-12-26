
/* ========================================
   TECHORA - ORDER CONFIRMATION JAVASCRIPT
======================================== */


/* ========================================
   1. STORAGE
======================================== */

const ORDER_STORAGE_KEY = "techora-orders";
const CART_STORAGE_KEY = "techora-cart";


/* ========================================
   2. DOM ELEMENTS
======================================== */

const confirmationSuccess = document.getElementById("confirmationSuccess");
const confirmationContent = document.getElementById("confirmationContent");
const confirmationActions = document.getElementById("confirmationActions");
const orderNotFound = document.getElementById("orderNotFound");

const orderReference = document.getElementById("orderReference");
const orderStatus = document.getElementById("orderStatus");

const confirmationItems = document.getElementById("confirmationItems");

const deliveryRecipient = document.getElementById("deliveryRecipient");
const deliveryPhone = document.getElementById("deliveryPhone");
const deliveryAddress = document.getElementById("deliveryAddress");
const deliveryMethod = document.getElementById("deliveryMethod");
const deliveryNote = document.getElementById("deliveryNote");

const paymentMethod = document.getElementById("paymentMethod");
const paymentStatus = document.getElementById("paymentStatus");

const summarySubtotal = document.getElementById("summarySubtotal");
const summaryDelivery = document.getElementById("summaryDelivery");
const summaryTotal = document.getElementById("summaryTotal");

const copyReferenceButton = document.getElementById("copyReferenceButton");
const printOrderButton = document.getElementById("printOrderButton");

const cartCount = document.getElementById("cartCount");
const currentYear = document.getElementById("currentYear");

const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");


/* ========================================
   3. READ SAVED ORDERS
======================================== */

function getOrders() {

    try {

        const savedOrders = localStorage.getItem(ORDER_STORAGE_KEY);

        const orders = savedOrders ? JSON.parse(savedOrders) : [];

        return Array.isArray(orders) ? orders : [];

    } catch (error) {

        console.error("Unable to read saved orders:", error);

        return [];

    }

}


/* ========================================
   4. FIND THE CURRENT ORDER
======================================== */

function getCurrentOrder() {

    const params = new URLSearchParams(window.location.search);

    const reference = params.get("order");

    if (!reference) {
        return null;
    }

    const orders = getOrders();

    return orders.find(order => order.orderId === reference) || null;

}


/* ========================================
   5. FORMAT PRICES
======================================== */

function formatPrice(amount) {

    if (typeof window.formatTechoraPrice === "function") {

        return window.formatTechoraPrice(amount);

    }

    return `₦${Number(amount || 0).toLocaleString("en-NG")}`;

}


/* ========================================
   6. HTML SECURITY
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
   7. FORMAT OPTIONS
======================================== */

function formatOptions(options) {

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
   8. DISPLAY ORDER ITEMS
======================================== */

function renderOrderItems(order) {

    if (!confirmationItems) {
        return;
    }

    if (!Array.isArray(order.items) || order.items.length === 0) {

        confirmationItems.innerHTML = `
            <p>No product details are available for this order.</p>
        `;

        return;

    }

    confirmationItems.innerHTML = order.items.map(item => {

        const quantity = Math.max(1, Number(item.quantity) || 1);

        const unitPrice = Number(item.unitPrice) || 0;

        const totalPrice = Number(item.totalPrice) || (unitPrice * quantity);

        const options = formatOptions(item.options);

        return `
            <article class="confirmation-item">

                <div class="confirmation-item-image">

                    <img
                        src="${escapeHTML(item.image || "")}"
                        alt="${escapeHTML(item.name || "Ordered product")}"
                    >

                </div>

                <div class="confirmation-item-details">

                    <h3>${escapeHTML(item.name || "Product")}</h3>

                    ${
                        options
                            ? `<p>${escapeHTML(options)}</p>`
                            : ""
                    }

                    <span>
                        Quantity: ${quantity}
                    </span>

                </div>

                <strong class="confirmation-item-price">
                    ${formatPrice(totalPrice)}
                </strong>

            </article>
        `;

    }).join("");

}


/* ========================================
   9. DELIVERY METHOD LABEL
======================================== */

function getDeliveryMethodLabel(method) {

    const methods = {
        standard: "Standard Delivery",
        express: "Express Delivery"
    };

    return methods[method] || method || "Not specified";

}


/* ========================================
   10. PAYMENT METHOD LABEL
======================================== */

function getPaymentMethodLabel(method) {

    const methods = {
        card: "Card Payment",
        "bank-transfer": "Bank Transfer",
        "cash-on-delivery": "Cash on Delivery"
    };

    return methods[method] || method || "Not specified";

}


/* ========================================
   11. DISPLAY DELIVERY DETAILS
======================================== */

function renderDeliveryDetails(order) {

    const customer = order.customer || {};
    const delivery = order.delivery || {};

    deliveryRecipient.textContent = customer.name || "Not provided";

    deliveryPhone.textContent = customer.phone || "Not provided";

    const addressParts = [
        delivery.address,
        delivery.city,
        delivery.state
    ].filter(Boolean);

    deliveryAddress.textContent = addressParts.length
        ? addressParts.join(", ")
        : "Not provided";

    deliveryMethod.textContent = getDeliveryMethodLabel(delivery.method);

    deliveryNote.textContent = delivery.note || "No additional note";

}


/* ========================================
   12. DISPLAY PAYMENT DETAILS
======================================== */

function renderPaymentDetails(order) {

    const payment = order.payment || {};

    paymentMethod.textContent = getPaymentMethodLabel(payment.method);

    paymentStatus.textContent = payment.status || "Pending";

}


/* ========================================
   13. DISPLAY ORDER SUMMARY
======================================== */

function renderOrderSummary(order) {

    summarySubtotal.textContent = formatPrice(order.subtotal);

    summaryDelivery.textContent = formatPrice(order.deliveryCharge);

    summaryTotal.textContent = formatPrice(order.total);

}


/* ========================================
   14. DISPLAY ORDER REFERENCE
======================================== */

function renderOrderReference(order) {

    orderReference.textContent = order.orderId || "Unavailable";

    orderStatus.textContent = order.status || "Order confirmed";

}


/* ========================================
   15. DISPLAY ORDER DATE
======================================== */

function formatOrderDate(dateValue) {

    if (!dateValue) {
        return "Date unavailable";
    }

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
        return "Date unavailable";
    }

    return date.toLocaleString("en-NG", {
        dateStyle: "long",
        timeStyle: "short"
    });

}


/* ========================================
   16. SHOW ORDER DETAILS
======================================== */

function renderOrder(order) {

    renderOrderReference(order);

    renderOrderItems(order);

    renderDeliveryDetails(order);

    renderPaymentDetails(order);

    renderOrderSummary(order);

    confirmationSuccess.hidden = false;

    confirmationContent.hidden = false;

    confirmationActions.hidden = false;

    orderNotFound.hidden = true;

    document.title = `${order.orderId} | TECHORA`;

}


/* ========================================
   17. ORDER NOT FOUND
======================================== */

function showOrderNotFound() {

    confirmationSuccess.hidden = true;

    confirmationContent.hidden = true;

    confirmationActions.hidden = true;

    orderNotFound.hidden = false;

    document.title = "Order Not Found | TECHORA";

}


/* ========================================
   18. CART COUNT
======================================== */

function updateCartCount() {

    if (!cartCount) {
        return;
    }

    try {

        const savedCart = localStorage.getItem(CART_STORAGE_KEY);

        const cart = savedCart ? JSON.parse(savedCart) : [];

        const totalQuantity = Array.isArray(cart)
            ? cart.reduce((total, item) => {

                return total + (Number(item.quantity) || 0);

            }, 0)
            : 0;

        cartCount.textContent = totalQuantity;

    } catch (error) {

        console.error("Unable to update cart count:", error);

        cartCount.textContent = "0";

    }

}


/* ========================================
   19. COPY ORDER REFERENCE
======================================== */

if (copyReferenceButton) {

    copyReferenceButton.addEventListener("click", async () => {

        const reference = orderReference.textContent;

        if (!reference || reference === "Loading..." || reference === "Unavailable") {
            return;
        }

        try {

            await navigator.clipboard.writeText(reference);

            copyReferenceButton.textContent = "Copied!";

            setTimeout(() => {

                copyReferenceButton.textContent = "Copy reference";

            }, 1800);

        } catch (error) {

            console.error("Unable to copy order reference:", error);

            copyReferenceButton.textContent = "Copy unavailable";

        }

    });

}


/* ========================================
   20. PRINT ORDER DETAILS
======================================== */

if (printOrderButton) {

    printOrderButton.addEventListener("click", () => {

        window.print();

    });

}


/* ========================================
   21. THEME TOGGLE
======================================== */

if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        const currentTheme = document.documentElement.getAttribute("data-theme");

        const newTheme = currentTheme === "dark"
            ? "light"
            : "dark";

        document.documentElement.setAttribute("data-theme", newTheme);

        localStorage.setItem("techora-theme", newTheme);

    });

}


/* ========================================
   22. MOBILE NAVIGATION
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
   23. FOOTER YEAR
======================================== */

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


/* ========================================
   24. INITIALISE PAGE
======================================== */

const currentOrder = getCurrentOrder();

if (currentOrder) {

    renderOrder(currentOrder);

} else {

    showOrderNotFound();

}

updateCartCount();
