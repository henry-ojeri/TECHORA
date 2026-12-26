
/* ========================================
   TECHORA - CUSTOMER DASHBOARD JAVASCRIPT
======================================== */


/* ========================================
   1. STORAGE KEYS
======================================== */

const DASHBOARD_CART_KEY = "techora-cart";
const DASHBOARD_ORDERS_KEY = "techora-orders";
const DASHBOARD_REPAIRS_KEY = "techora-repairs";
const DASHBOARD_WISHLIST_KEY = "techora-wishlist";
const DASHBOARD_THEME_KEY = "techora-theme";
const DASHBOARD_SESSION_KEY = "techora-current-user";


/* ========================================
   2. CUSTOMER SESSION
======================================== */

function getDashboardCustomerSession() {

    try {

        const savedSession = localStorage.getItem(
            DASHBOARD_SESSION_KEY
        );

        if (!savedSession) {
            return null;
        }

        const customer = JSON.parse(savedSession);

        if (
            !customer ||
            typeof customer !== "object" ||
            !customer.name ||
            !customer.email
        ) {

            localStorage.removeItem(DASHBOARD_SESSION_KEY);

            return null;

        }

        return customer;

    } catch (error) {

        console.error("Unable to read customer session:", error);

        localStorage.removeItem(DASHBOARD_SESSION_KEY);

        return null;

    }

}


const dashboardCustomerSession = getDashboardCustomerSession();

if (!dashboardCustomerSession) {

    window.location.replace("login.html");

}


/* ========================================
   3. DOM ELEMENTS
======================================== */

const dashboardCartCount = document.getElementById("dashboardCartCount");
const sidebarCartCount = document.getElementById("sidebarCartCount");

const dashboardTotalOrders = document.getElementById("dashboardTotalOrders");
const dashboardActiveOrders = document.getElementById("dashboardActiveOrders");
const dashboardTotalRepairs = document.getElementById("dashboardTotalRepairs");
const dashboardWishlistCount = document.getElementById("dashboardWishlistCount");

const dashboardRecentOrders = document.getElementById("dashboardRecentOrders");
const dashboardRecentRepairs = document.getElementById("dashboardRecentRepairs");

const dashboardThemeToggle = document.getElementById("dashboardThemeToggle");
const dashboardMenuToggle = document.getElementById("dashboardMenuToggle");
const dashboardSidebar = document.getElementById("dashboardSidebar");
const dashboardSidebarOverlay = document.getElementById("dashboardSidebarOverlay");


/* ========================================
   4. SAFE LOCAL STORAGE
======================================== */

function readDashboardStorage(key) {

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


/* ========================================
   5. DATA HELPERS
======================================== */

function getDashboardCart() {
    return readDashboardStorage(DASHBOARD_CART_KEY);
}


function getDashboardOrders() {
    return readDashboardStorage(DASHBOARD_ORDERS_KEY);
}


function getDashboardRepairs() {
    return readDashboardStorage(DASHBOARD_REPAIRS_KEY);
}


function getDashboardWishlist() {
    return readDashboardStorage(DASHBOARD_WISHLIST_KEY);
}


function formatDashboardPrice(amount) {

    const price = Number(amount);

    if (!Number.isFinite(price)) {
        return "₦0";
    }

    return `₦${price.toLocaleString("en-NG")}`;

}


function escapeDashboardHTML(value) {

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


function formatDashboardDate(dateValue) {

    if (!dateValue) {
        return "Date unavailable";
    }

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
        return "Date unavailable";
    }

    return date.toLocaleDateString("en-NG", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

}


/* ========================================
   6. CART SUMMARY
======================================== */

function updateDashboardCartCount() {

    const cart = getDashboardCart();

    const totalItems = cart.reduce((total, item) => {

        const quantity = Number(item.quantity) || 0;

        return total + quantity;

    }, 0);


    if (dashboardCartCount) {
        dashboardCartCount.textContent = totalItems;
    }

    if (sidebarCartCount) {
        sidebarCartCount.textContent = totalItems;
    }

}


/* ========================================
   7. ORDER STATUS HELPERS
======================================== */

function getOrderStatus(order) {

    return order.status || "Order confirmed";

}


function getOrderStatusClass(status) {

    const normalisedStatus = String(status).toLowerCase();

    if (
        normalisedStatus.includes("delivered") ||
        normalisedStatus.includes("completed")
    ) {
        return "status-success";
    }

    if (
        normalisedStatus.includes("cancelled") ||
        normalisedStatus.includes("failed")
    ) {
        return "status-cancelled";
    }

    if (
        normalisedStatus.includes("processing") ||
        normalisedStatus.includes("dispatched") ||
        normalisedStatus.includes("out for delivery")
    ) {
        return "status-progress";
    }

    return "status-default";

}


function getOrderTotal(order) {

    if (
        order.total !== undefined &&
        order.total !== null &&
        order.total !== "" &&
        Number.isFinite(Number(order.total))
    ) {
        return Number(order.total);
    }

    if (
        order.orderTotal !== undefined &&
        order.orderTotal !== null &&
        order.orderTotal !== "" &&
        Number.isFinite(Number(order.orderTotal))
    ) {
        return Number(order.orderTotal);
    }

    if (Array.isArray(order.items)) {

        return order.items.reduce((total, item) => {

            const quantity = Number(item.quantity) || 1;
            const price = Number(item.unitPrice) || 0;

            return total + (quantity * price);

        }, 0);

    }

    return 0;

}


function getOrderItemCount(order) {

    if (!Array.isArray(order.items)) {
        return 0;
    }

    return order.items.reduce((total, item) => {

        return total + (Number(item.quantity) || 1);

    }, 0);

}


/* ========================================
   8. ORDER STATISTICS
======================================== */

function updateDashboardOrderStatistics() {

    const orders = getDashboardOrders();

    const activeOrders = orders.filter(order => {

        const status = getOrderStatus(order).toLowerCase();

        return (
            !status.includes("delivered") &&
            !status.includes("cancelled") &&
            !status.includes("completed")
        );

    });


    if (dashboardTotalOrders) {
        dashboardTotalOrders.textContent = orders.length;
    }

    if (dashboardActiveOrders) {
        dashboardActiveOrders.textContent = activeOrders.length;
    }

}


/* ========================================
   9. RENDER RECENT ORDERS
======================================== */

function renderDashboardRecentOrders() {

    if (!dashboardRecentOrders) {
        return;
    }

    const orders = getDashboardOrders();

    if (orders.length === 0) {

        dashboardRecentOrders.innerHTML = `
            <div class="dashboard-empty-state">

                <strong>No orders yet</strong>

                Your shopping orders will appear here after checkout.

                <a href="../public/shop.html">Explore the store →</a>

            </div>
        `;

        return;

    }


    const recentOrders = [...orders]
        .sort((first, second) => {

            const firstDate = new Date(first.createdAt || 0).getTime();
            const secondDate = new Date(second.createdAt || 0).getTime();

            return secondDate - firstDate;

        })
        .slice(0, 4);


    dashboardRecentOrders.innerHTML = recentOrders.map(order => {

        const reference = escapeDashboardHTML(
            order.orderId || order.reference || "Order reference unavailable"
        );

        const status = getOrderStatus(order);

        const safeStatus = escapeDashboardHTML(status);

        const statusClass = getOrderStatusClass(status);

        const itemCount = getOrderItemCount(order);

        const orderDate = formatDashboardDate(order.createdAt);

        const total = formatDashboardPrice(getOrderTotal(order));

        const orderLink = order.orderId
            ? `../public/order-confirmation.html?order=${encodeURIComponent(order.orderId)}`
            : "../public/orders.html";


        return `

            <article class="recent-order-item">

                <div class="recent-order-information">

                    <p class="recent-order-reference">${reference}</p>

                    <p class="recent-order-meta">
                        ${itemCount} item(s) · ${orderDate}
                    </p>

                </div>


                <div class="recent-order-side">

                    <span class="recent-order-total">${total}</span>

                    <span class="order-status-badge ${statusClass}">
                        ${safeStatus}
                    </span>

                    <a
                        href="${orderLink}"
                        aria-label="View order ${reference}"
                        class="recent-order-meta"
                    >
                        View order
                    </a>

                </div>

            </article>

        `;

    }).join("");

}


/* ========================================
   10. REPAIR STATISTICS
======================================== */

function updateDashboardRepairStatistics() {

    const repairs = getDashboardRepairs();

    if (dashboardTotalRepairs) {
        dashboardTotalRepairs.textContent = repairs.length;
    }

}


/* ========================================
   11. REPAIR STATUS HELPERS
======================================== */

function getRepairStatusClass(status) {

    const normalisedStatus = String(status).toLowerCase();

    if (
        normalisedStatus.includes("delivered") ||
        normalisedStatus.includes("ready for delivery")
    ) {
        return "status-success";
    }

    if (
        normalisedStatus.includes("cancelled") ||
        normalisedStatus.includes("rejected")
    ) {
        return "status-cancelled";
    }

    if (
        normalisedStatus.includes("diagnosis") ||
        normalisedStatus.includes("approval") ||
        normalisedStatus.includes("repair in progress") ||
        normalisedStatus.includes("quality testing") ||
        normalisedStatus.includes("received")
    ) {
        return "status-progress";
    }

    return "status-default";

}


function getRepairDeviceName(repair) {

    const parts = [
        repair.deviceBrand,
        repair.deviceModel
    ].filter(Boolean);

    if (parts.length > 0) {
        return parts.join(" ");
    }

    return repair.deviceType || "Device repair";

}


/* ========================================
   12. RENDER RECENT REPAIRS
======================================== */

function renderDashboardRecentRepairs() {

    if (!dashboardRecentRepairs) {
        return;
    }

    const repairs = getDashboardRepairs();

    if (repairs.length === 0) {

        dashboardRecentRepairs.innerHTML = `

            <div class="dashboard-empty-state">

                <strong>No repair bookings yet</strong>

                Your device repair requests will appear here.

                <a href="../public/repair.html">Book a repair →</a>

            </div>

        `;

        return;

    }


    const recentRepairs = [...repairs]
        .sort((first, second) => {

            const firstDate = new Date(first.createdAt || 0).getTime();
            const secondDate = new Date(second.createdAt || 0).getTime();

            return secondDate - firstDate;

        })
        .slice(0, 3);


    dashboardRecentRepairs.innerHTML = recentRepairs.map(repair => {

        const reference = escapeDashboardHTML(
            repair.repairId || "Repair reference unavailable"
        );

        const deviceName = escapeDashboardHTML(
            getRepairDeviceName(repair)
        );

        const status = repair.status || "Booking received";

        const safeStatus = escapeDashboardHTML(status);

        const statusClass = getRepairStatusClass(status);

        const bookingDate = formatDashboardDate(repair.createdAt);

        const trackingLink = repair.repairId
            ? `../public/repair-tracking.html?reference=${encodeURIComponent(repair.repairId)}`
            : "../public/repair-tracking.html";


        return `

            <article class="recent-repair-item">

                <div class="repair-item-information">

                    <p class="repair-item-device">${deviceName}</p>

                    <p class="repair-item-reference">${reference}</p>

                </div>


                <div class="repair-item-side">

                    <span class="repair-status-badge ${statusClass}">
                        ${safeStatus}
                    </span>

                    <span class="repair-item-date">${bookingDate}</span>

                    <a
                        href="${trackingLink}"
                        class="repair-item-reference"
                        aria-label="Track repair ${reference}"
                    >
                        Track repair
                    </a>

                </div>

            </article>

        `;

    }).join("");

}


/* ========================================
   13. WISHLIST SUMMARY
======================================== */

function updateDashboardWishlistCount() {

    const wishlist = getDashboardWishlist();

    if (dashboardWishlistCount) {
        dashboardWishlistCount.textContent = wishlist.length;
    }

}


/* ========================================
   14. CUSTOMER PROFILE DISPLAY
======================================== */

function getCustomerInitials(name) {

    return String(name || "")
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .map(part => part.charAt(0))
        .join("")
        .substring(0, 2)
        .toUpperCase();

}


function updateDashboardCustomerProfile() {

    const customerName = dashboardCustomerSession.name;

    const customerEmail = dashboardCustomerSession.email;

    const initials = getCustomerInitials(customerName);


    const sidebarName = document.getElementById("sidebarCustomerName");

    const profileInitials = document.getElementById("profileInitials");

    const accountSummaryName = document.getElementById("accountSummaryName");

    const accountSummaryEmail = document.getElementById("accountSummaryEmail");

    const accountSummaryInitials = document.getElementById("accountSummaryInitials");


    if (sidebarName) {
        sidebarName.textContent = customerName;
    }

    if (profileInitials) {
        profileInitials.textContent = initials;
    }

    if (accountSummaryName) {
        accountSummaryName.textContent = customerName;
    }

    if (accountSummaryEmail) {
        accountSummaryEmail.textContent = customerEmail;
    }

    if (accountSummaryInitials) {
        accountSummaryInitials.textContent = initials;
    }

}


/* ========================================
   15. SIGN OUT
======================================== */

function setupDashboardSignOut() {

    const signOutLink = document.querySelector(".sidebar-logout-link");

    if (!signOutLink) {
        return;
    }

    signOutLink.textContent = "Sign out";

    signOutLink.setAttribute("href", "login.html");

    signOutLink.setAttribute("aria-label", "Sign out of your TECHORA account");

    signOutLink.addEventListener("click", event => {

        event.preventDefault();

        /*
            Clear only the active customer session.
            Keep account records, cart, orders,
            repairs, wishlist and theme preferences.
        */

        localStorage.removeItem(DASHBOARD_SESSION_KEY);

        window.location.replace("login.html");

    });

}


/* ========================================
   16. CUSTOMER PAGE LINKS
======================================== */

function updateDashboardSupportLinks() {

    const dashboardLinks = document.querySelectorAll(
        "#dashboardSidebar a"
    );

    dashboardLinks.forEach(link => {

        const linkText = link.textContent.trim().toLowerCase();

        if (
            linkText === "help centre" ||
            linkText === "contact support"
        ) {

            link.href = "../public/support.html";

        }

    });

}


/* ========================================
   17. THEME MANAGEMENT
======================================== */

function updateDashboardTheme() {

    const savedTheme = localStorage.getItem(DASHBOARD_THEME_KEY);

    if (savedTheme === "dark") {

        document.documentElement.setAttribute("data-theme", "dark");

    } else {

        document.documentElement.removeAttribute("data-theme");

    }

}


function toggleDashboardTheme() {

    const currentTheme = localStorage.getItem(DASHBOARD_THEME_KEY);

    const newTheme = currentTheme === "dark" ? "light" : "dark";

    localStorage.setItem(DASHBOARD_THEME_KEY, newTheme);

    updateDashboardTheme();

}


if (dashboardThemeToggle) {

    dashboardThemeToggle.addEventListener("click", toggleDashboardTheme);

}


/* ========================================
   18. MOBILE SIDEBAR
======================================== */

function openDashboardSidebar() {

    if (!dashboardSidebar || !dashboardSidebarOverlay) {
        return;
    }

    dashboardSidebar.classList.add("is-open");

    dashboardSidebarOverlay.classList.add("is-visible");

    if (dashboardMenuToggle) {
        dashboardMenuToggle.setAttribute("aria-expanded", "true");
    }

    document.body.style.overflow = "hidden";

}


function closeDashboardSidebar() {

    if (!dashboardSidebar || !dashboardSidebarOverlay) {
        return;
    }

    dashboardSidebar.classList.remove("is-open");

    dashboardSidebarOverlay.classList.remove("is-visible");

    if (dashboardMenuToggle) {
        dashboardMenuToggle.setAttribute("aria-expanded", "false");
    }

    document.body.style.overflow = "";

}


if (dashboardMenuToggle) {

    dashboardMenuToggle.addEventListener("click", () => {

        if (!dashboardSidebar) {
            return;
        }

        const sidebarIsOpen = dashboardSidebar.classList.contains("is-open");

        if (sidebarIsOpen) {
            closeDashboardSidebar();
        } else {
            openDashboardSidebar();
        }

    });

}


if (dashboardSidebarOverlay) {

    dashboardSidebarOverlay.addEventListener("click", closeDashboardSidebar);

}


if (dashboardSidebar) {

    dashboardSidebar.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeDashboardSidebar);

    });

}


window.addEventListener("resize", () => {

    if (window.innerWidth > 760) {
        closeDashboardSidebar();
    }

});


/* ========================================
   19. DASHBOARD FOOTER YEAR
======================================== */

function updateDashboardFooterYear() {

    const yearElement = document.getElementById("dashboardCurrentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

}


/* ========================================
   20. REFRESH DASHBOARD DATA
======================================== */

function refreshCustomerDashboard() {

    updateDashboardCartCount();

    updateDashboardOrderStatistics();

    renderDashboardRecentOrders();

    updateDashboardRepairStatistics();

    renderDashboardRecentRepairs();

    updateDashboardWishlistCount();

    updateDashboardCustomerProfile();

    updateDashboardFooterYear();

}


/* ========================================
   21. INITIALISE DASHBOARD
======================================== */

document.addEventListener("DOMContentLoaded", () => {

    if (!dashboardCustomerSession) {
        return;
    }

    updateDashboardTheme();

    setupDashboardSignOut();

    updateDashboardSupportLinks();

    refreshCustomerDashboard();

});


/* ========================================
   22. UPDATE WHEN STORAGE CHANGES
======================================== */

window.addEventListener("storage", event => {

    if (event.key === DASHBOARD_SESSION_KEY) {

        if (!getDashboardCustomerSession()) {

            window.location.replace("login.html");

            return;

        }

    }

    const relevantKeys = [
        DASHBOARD_CART_KEY,
        DASHBOARD_ORDERS_KEY,
        DASHBOARD_REPAIRS_KEY,
        DASHBOARD_WISHLIST_KEY
    ];

    if (relevantKeys.includes(event.key)) {
        refreshCustomerDashboard();
    }

});
