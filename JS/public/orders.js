
/* ========================================
   TECHORA - MY ORDERS JAVASCRIPT
======================================== */


/* ========================================
   1. STORAGE
======================================== */

const ORDER_STORAGE_KEY = "techora-orders";
const CART_STORAGE_KEY = "techora-cart";


/* ========================================
   2. DOM ELEMENTS
======================================== */

const ordersList = document.getElementById("ordersList");

const ordersEmpty = document.getElementById("ordersEmpty");
const noFilteredOrders = document.getElementById("noFilteredOrders");

const totalOrders = document.getElementById("totalOrders");
const confirmedOrders = document.getElementById("confirmedOrders");
const deliveredOrders = document.getElementById("deliveredOrders");

const ordersCount = document.getElementById("ordersCount");

const orderStatusFilter = document.getElementById("orderStatusFilter");
const clearOrderFilter = document.getElementById("clearOrderFilter");

const cartCount = document.getElementById("cartCount");

const currentYear = document.getElementById("currentYear");

const themeToggle = document.getElementById("themeToggle");

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");


/* ========================================
   3. READ ORDERS
======================================== */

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


/* ========================================
   4. PRICE FORMATTING
======================================== */

function formatPrice(amount) {

    if (typeof window.formatTechoraPrice === "function") {

        return window.formatTechoraPrice(amount);

    }

    return `₦${Number(amount || 0).toLocaleString("en-NG")}`;

}


/* ========================================
   5. HTML SECURITY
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
   6. DATE FORMATTING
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
        dateStyle: "medium",
        timeStyle: "short"
    });

}


/* ========================================
   7. ORDER STATUS CLASS
======================================== */

function getStatusClass(status) {

    const statusClasses = {
        "Order confirmed": "status-confirmed",
        "Processing": "status-processing",
        "Dispatched": "status-dispatched",
        "Out for delivery": "status-out-for-delivery",
        "Delivered": "status-delivered",
        "Cancelled": "status-cancelled"
    };

    return statusClasses[status] || "status-confirmed";

}


/* ========================================
   8. ORDER OVERVIEW COUNTS
======================================== */

function updateOrderOverview(orders) {

    if (totalOrders) {
        totalOrders.textContent = orders.length;
    }

    if (confirmedOrders) {

        confirmedOrders.textContent = orders.filter(order => {

            return order.status === "Order confirmed";

        }).length;

    }

    if (deliveredOrders) {

        deliveredOrders.textContent = orders.filter(order => {

            return order.status === "Delivered";

        }).length;

    }

}


/* ========================================
   9. ORDER PRODUCT DISPLAY
======================================== */

function createOrderProduct(item) {

    const quantity = Math.max(1, Number(item.quantity) || 1);

    const unitPrice = Number(item.unitPrice) || 0;

    const totalPrice = Number(item.totalPrice) || (unitPrice * quantity);

    return `
        <article class="order-product">

            <div class="order-product-image">

                <img
                    src="${escapeHTML(item.image || "")}"
                    alt="${escapeHTML(item.name || "Ordered product")}"
                    loading="lazy"
                >

            </div>

            <div class="order-product-details">

                <h3>${escapeHTML(item.name || "Product")}</h3>

                <span>
                    Quantity: ${quantity}
                </span>

            </div>

            <strong class="order-product-price">
                ${formatPrice(totalPrice)}
            </strong>

        </article>
    `;

}


/* ========================================
   10. ORDER CARD
======================================== */

function createOrderCard(order) {

    const items = Array.isArray(order.items) ? order.items : [];

    const status = order.status || "Order confirmed";

    const statusClass = getStatusClass(status);

    const productMarkup = items.length > 0
        ? items.map(createOrderProduct).join("")
        : `<p>No product details available for this order.</p>`;

    const reference = String(order.orderId || "");

    const confirmationLink = `order-confirmation.html?order=${encodeURIComponent(reference)}`;

    return `
        <article class="order-card">

            <div class="order-card-header">

                <div class="order-reference-group">

                    <span>ORDER REFERENCE</span>

                    <strong>${escapeHTML(reference || "Unavailable")}</strong>

                    <span class="order-date">
                        Placed on ${escapeHTML(formatOrderDate(order.date))}
                    </span>

                </div>

                <span class="order-status-badge ${statusClass}">
                    ${escapeHTML(status)}
                </span>

            </div>


            <div class="order-products">

                ${productMarkup}

            </div>


            <div class="order-card-footer">

                <div class="order-total">

                    <span>Order total</span>

                    <strong>${formatPrice(order.total)}</strong>

                </div>

                <div class="order-card-actions">

                    <a
                        href="${escapeHTML(confirmationLink)}"
                        class="order-details-link"
                    >
                        View Order Details
                    </a>

                </div>

            </div>

        </article>
    `;

}


/* ========================================
   11. FILTER ORDERS
======================================== */

function getFilteredOrders(orders) {

    const selectedStatus = orderStatusFilter
        ? orderStatusFilter.value
        : "all";

    if (selectedStatus === "all") {
        return orders;
    }

    return orders.filter(order => {

        return order.status === selectedStatus;

    });

}


/* ========================================
   12. EMPTY STATES
======================================== */

function showEmptyState() {

    if (ordersEmpty) {
        ordersEmpty.hidden = false;
    }

    if (noFilteredOrders) {
        noFilteredOrders.hidden = true;
    }

    if (ordersList) {
        ordersList.hidden = true;
    }

    const emptyTitle = document.getElementById("emptyOrdersTitle");

    const emptyMessage = document.getElementById("emptyOrdersMessage");

    if (emptyTitle) {
        emptyTitle.textContent = "No orders yet";
    }

    if (emptyMessage) {

        emptyMessage.textContent =
            "Your purchases will appear here after you place an order.";

    }

}


function showNoFilteredOrders() {

    if (ordersEmpty) {
        ordersEmpty.hidden = true;
    }

    if (noFilteredOrders) {
        noFilteredOrders.hidden = false;
    }

    if (ordersList) {
        ordersList.hidden = true;
    }

}


function hideEmptyStates() {

    if (ordersEmpty) {
        ordersEmpty.hidden = true;
    }

    if (noFilteredOrders) {
        noFilteredOrders.hidden = true;
    }

    if (ordersList) {
        ordersList.hidden = false;
    }

}


/* ========================================
   13. RENDER ORDERS
======================================== */

function renderOrders() {

    const orders = getOrders();

    updateOrderOverview(orders);

    if (orders.length === 0) {

        if (ordersCount) {
            ordersCount.textContent = "0 orders";
        }

        showEmptyState();

        return;

    }

    const sortedOrders = [...orders].sort((first, second) => {

        return new Date(second.date || 0) - new Date(first.date || 0);

    });

    const filteredOrders = getFilteredOrders(sortedOrders);

    if (ordersCount) {

        ordersCount.textContent =
            `${filteredOrders.length} ${filteredOrders.length === 1 ? "order" : "orders"}`;

    }

    if (filteredOrders.length === 0) {

        showNoFilteredOrders();

        return;

    }

    hideEmptyStates();

    ordersList.innerHTML = filteredOrders
        .map(createOrderCard)
        .join("");

}


/* ========================================
   14. STATUS FILTER
======================================== */

if (orderStatusFilter) {

    orderStatusFilter.addEventListener("change", renderOrders);

}


/* ========================================
   15. CLEAR FILTER
======================================== */

if (clearOrderFilter) {

    clearOrderFilter.addEventListener("click", () => {

        if (orderStatusFilter) {
            orderStatusFilter.value = "all";
        }

        renderOrders();

    });

}


/* ========================================
   16. CART COUNT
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
   17. THEME TOGGLE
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
   18. MOBILE NAVIGATION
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
   19. FOOTER YEAR
======================================== */

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


/* ========================================
   20. INITIALISE PAGE
======================================== */

renderOrders();

updateCartCount();
