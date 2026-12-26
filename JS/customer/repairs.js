/* ========================================
   TECHORA - MY REPAIR BOOKINGS
======================================== */


/* ========================================
   1. STORAGE
======================================== */

const REPAIRS_STORAGE_KEY = "techora-repairs";
const CART_STORAGE_KEY = "techora-cart";
const THEME_STORAGE_KEY = "techora-theme";


function getRepairBookings() {

    try {

        const savedRepairs = localStorage.getItem(REPAIRS_STORAGE_KEY);

        const repairs = savedRepairs ? JSON.parse(savedRepairs) : [];

        return Array.isArray(repairs) ? repairs : [];

    } catch (error) {

        console.error("Unable to load repair bookings:", error);

        return [];

    }

}



/* ========================================
   2. PAGE ELEMENTS
======================================== */

const repairsList = document.getElementById("repairsList");

const totalRepairsElement = document.getElementById("totalRepairs");
const activeRepairsElement = document.getElementById("activeRepairs");
const completedRepairsElement = document.getElementById("completedRepairs");

const repairFilter = document.getElementById("repairFilter");

const repairsEmptyState = document.getElementById("repairsEmptyState");
const emptyStateTitle = document.getElementById("emptyStateTitle");
const emptyStateMessage = document.getElementById("emptyStateMessage");

const noFilterResults = document.getElementById("noFilterResults");
const clearRepairFilterButton = document.getElementById("clearRepairFilter");



/* ========================================
   3. REPAIR STATUS HELPERS
======================================== */

const completedStatuses = [
    "completed",
    "delivered",
    "repair completed",
    "ready for collection",
    "ready for delivery"
];


function normalizeStatus(status) {

    return String(status || "Booking received")
        .trim()
        .toLowerCase();

}


function isCompletedRepair(repair) {

    const status = normalizeStatus(repair.status);

    return completedStatuses.includes(status);

}


function isActiveRepair(repair) {

    return !isCompletedRepair(repair);

}


function getStatusClass(repair) {

    if (isCompletedRepair(repair)) {
        return "status-completed";
    }

    return "status-active";

}



/* ========================================
   4. TEXT AND DATE HELPERS
======================================== */

function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, function (character) {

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


function formatDate(dateValue) {

    if (!dateValue) {
        return "Not specified";
    }

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
        return String(dateValue);
    }

    return date.toLocaleDateString("en-NG", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

}


function getDeviceName(repair) {

    const device = repair.device || {};

    if (typeof device === "string") {
        return device;
    }

    return (
        device.name ||
        device.model ||
        repair.deviceName ||
        repair.deviceType ||
        "Device repair"
    );

}


function getDeviceCategory(repair) {

    const device = repair.device || {};

    if (typeof device === "object" && device.category) {
        return device.category;
    }

    return repair.deviceCategory || repair.deviceType || "Device";

}


function getRepairReference(repair) {

    return repair.repairId || repair.reference || "Reference unavailable";

}


function getRepairDate(repair) {

    return repair.createdAt || repair.bookingDate || repair.dateCreated || "";

}



/* ========================================
   5. DEVICE ICONS
======================================== */

function getDeviceIcon(repair) {

    const category = String(getDeviceCategory(repair)).toLowerCase();
    const device = String(getDeviceName(repair)).toLowerCase();

    if (
        category.includes("phone") ||
        category.includes("mobile") ||
        device.includes("iphone") ||
        device.includes("galaxy")
    ) {

        return `
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="6.5" y="2.5" width="11" height="19" rx="2" stroke="currentColor" stroke-width="1.7"/>
                <path d="M10 5H14M11 18.5H13" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
            </svg>
        `;

    }


    if (
        category.includes("laptop") ||
        device.includes("laptop")
    ) {

        return `
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="4" y="3.5" width="16" height="13" rx="1.5" stroke="currentColor" stroke-width="1.7"/>
                <path d="M2 20H22L20 16.5H4L2 20Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
            </svg>
        `;

    }


    if (
        category.includes("tablet") ||
        device.includes("tablet")
    ) {

        return `
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="4.5" y="2.5" width="15" height="19" rx="2" stroke="currentColor" stroke-width="1.7"/>
                <circle cx="12" cy="18.5" r=".7" fill="currentColor"/>
            </svg>
        `;

    }


    if (
        category.includes("computer") ||
        category.includes("desktop") ||
        device.includes("desktop")
    ) {

        return `
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="3" width="18" height="13" rx="1.5" stroke="currentColor" stroke-width="1.7"/>
                <path d="M12 16V20M8 21H16M9 20H15" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
            </svg>
        `;

    }


    return `
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="4" y="4" width="16" height="16" rx="3" stroke="currentColor" stroke-width="1.7"/>
            <path d="M9 9H15V15H9V9Z" stroke="currentColor" stroke-width="1.7"/>
            <path d="M9 2V4M15 2V4M9 20V22M15 20V22M2 9H4M2 15H4M20 9H22M20 15H22" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
        </svg>
    `;

}



/* ========================================
   6. REPAIR SUMMARY
======================================== */

function updateRepairSummary(repairs) {

    const total = repairs.length;

    const active = repairs.filter(isActiveRepair).length;

    const completed = repairs.filter(isCompletedRepair).length;


    totalRepairsElement.textContent = total;

    activeRepairsElement.textContent = active;

    completedRepairsElement.textContent = completed;

}



/* ========================================
   7. REPAIR BOOKING CARD
======================================== */

function createRepairCard(repair) {

    const repairName = getDeviceName(repair);

    const reference = getRepairReference(repair);

    const status = repair.status || "Booking received";

    const repairDate = formatDate(getRepairDate(repair));

    const preferredDate = formatDate(repair.preferredDate);

    const serviceMethod = repair.serviceMethod
        ? String(repair.serviceMethod)
        : "Not specified";


    const trackingURL = `../public/repair-tracking.html?repair=${encodeURIComponent(reference)}`;


    return `

        <article class="repair-booking-card">

            <div class="repair-card-top">

                <div class="repair-device-information">

                    <div class="repair-device-icon">
                        ${getDeviceIcon(repair)}
                    </div>

                    <div>

                        <h3>${escapeHTML(repairName)}</h3>

                        <p>
                            ${escapeHTML(getDeviceCategory(repair))}
                        </p>

                    </div>

                </div>


                <span class="repair-status ${getStatusClass(repair)}">
                    ${escapeHTML(status)}
                </span>

            </div>



            <div class="repair-card-details">

                <div class="repair-detail-item">

                    <span>Booking date</span>

                    <strong>${escapeHTML(repairDate)}</strong>

                </div>


                <div class="repair-detail-item">

                    <span>Preferred repair date</span>

                    <strong>${escapeHTML(preferredDate)}</strong>

                </div>


                <div class="repair-detail-item">

                    <span>Service method</span>

                    <strong>${escapeHTML(serviceMethod)}</strong>

                </div>

            </div>



            <div class="repair-card-bottom">

                <div class="repair-reference">
                    Booking ID:
                    <strong>${escapeHTML(reference)}</strong>
                </div>


                <div class="repair-card-actions">

                    <button
                        class="button button-secondary copy-repair-reference"
                        type="button"
                        data-reference="${escapeHTML(reference)}"
                    >
                        Copy ID
                    </button>


                    <a
                        href="${trackingURL}"
                        class="button button-primary"
                    >
                        Track Repair
                    </a>

                </div>

            </div>

        </article>

    `;

}



/* ========================================
   8. RENDER REPAIR BOOKINGS
======================================== */

function renderRepairBookings() {

    const repairs = getRepairBookings();


    updateRepairSummary(repairs);


    repairsList.innerHTML = "";

    repairsEmptyState.hidden = true;

    noFilterResults.hidden = true;


    if (repairs.length === 0) {

        repairsEmptyState.hidden = false;

        emptyStateTitle.textContent = "No repair bookings yet";

        emptyStateMessage.textContent =
            "You haven't submitted a repair request. When you do, your bookings will appear here.";

        return;

    }


    const selectedFilter = repairFilter.value;


    let filteredRepairs = [...repairs];


    if (selectedFilter === "active") {

        filteredRepairs = filteredRepairs.filter(isActiveRepair);

    }


    if (selectedFilter === "completed") {

        filteredRepairs = filteredRepairs.filter(isCompletedRepair);

    }


    filteredRepairs.sort(function (first, second) {

        const firstDate = new Date(getRepairDate(first) || 0).getTime();

        const secondDate = new Date(getRepairDate(second) || 0).getTime();

        return secondDate - firstDate;

    });


    if (filteredRepairs.length === 0) {

        noFilterResults.hidden = false;

        return;

    }


    repairsList.innerHTML = filteredRepairs
        .map(createRepairCard)
        .join("");

}



/* ========================================
   9. FILTER BOOKINGS
======================================== */

repairFilter.addEventListener("change", function () {

    renderRepairBookings();

});


clearRepairFilterButton.addEventListener("click", function () {

    repairFilter.value = "all";

    renderRepairBookings();

});



/* ========================================
   10. COPY REPAIR REFERENCE
======================================== */

repairsList.addEventListener("click", async function (event) {

    const copyButton = event.target.closest(".copy-repair-reference");

    if (!copyButton) {
        return;
    }


    const reference = copyButton.dataset.reference;

    if (!reference) {
        return;
    }


    try {

        await navigator.clipboard.writeText(reference);

        const originalText = copyButton.textContent;

        copyButton.textContent = "Copied!";

        setTimeout(function () {

            copyButton.textContent = originalText;

        }, 1600);

    } catch (error) {

        console.error("Unable to copy repair reference:", error);

        window.prompt("Copy your repair reference:", reference);

    }

});



/* ========================================
   11. CART COUNT
======================================== */

function updateCartCount() {

    const cartCountElement = document.getElementById("cartCount");

    if (!cartCountElement) {
        return;
    }


    try {

        const cart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY)) || [];

        const totalItems = cart.reduce(function (total, item) {

            return total + Number(item.quantity || 1);

        }, 0);


        cartCountElement.textContent = totalItems;

    } catch (error) {

        cartCountElement.textContent = "0";

    }

}



/* ========================================
   12. THEME TOGGLE
======================================== */

const themeToggle = document.getElementById("themeToggle");


function applyTheme(theme) {

    document.documentElement.setAttribute("data-theme", theme);

    localStorage.setItem(THEME_STORAGE_KEY, theme);

}


if (themeToggle) {

    themeToggle.addEventListener("click", function () {

        const currentTheme =
            document.documentElement.getAttribute("data-theme") || "light";

        const newTheme = currentTheme === "dark" ? "light" : "dark";

        applyTheme(newTheme);

    });

}



/* ========================================
   13. MOBILE NAVIGATION
======================================== */

const menuToggle = document.getElementById("menuToggle");

const mainNav = document.getElementById("mainNav");


if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", function () {

        const isOpen = mainNav.classList.toggle("active");

        menuToggle.classList.toggle("active", isOpen);

        menuToggle.setAttribute("aria-expanded", String(isOpen));

    });


    mainNav.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            mainNav.classList.remove("active");

            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}



/* ========================================
   14. CURRENT YEAR
======================================== */

const currentYearElement = document.getElementById("currentYear");

if (currentYearElement) {

    currentYearElement.textContent = new Date().getFullYear();

}



/* ========================================
   15. STORAGE SYNCHRONISATION
======================================== */

window.addEventListener("storage", function (event) {

    if (
        event.key === REPAIRS_STORAGE_KEY ||
        event.key === CART_STORAGE_KEY
    ) {

        renderRepairBookings();

        updateCartCount();

    }

});



/* ========================================
   16. INITIALISE PAGE
======================================== */

document.addEventListener("DOMContentLoaded", function () {

    renderRepairBookings();

    updateCartCount();

});