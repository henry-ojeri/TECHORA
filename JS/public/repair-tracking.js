
/* ========================================
   TECHORA - REPAIR TRACKING JAVASCRIPT
======================================== */


/* ========================================
   1. ELEMENTS
======================================== */

const trackingSearchForm = document.getElementById("trackingSearchForm");

const repairReferenceInput = document.getElementById("repairReferenceInput");

const trackingSearchError = document.getElementById("trackingSearchError");

const trackingEmptyState = document.getElementById("trackingEmptyState");

const trackingNotFound = document.getElementById("trackingNotFound");

const trackingResults = document.getElementById("trackingResults");

const trackingStatusBadge = document.getElementById("trackingStatusBadge");

const resultRepairReference = document.getElementById("resultRepairReference");

const copyTrackingReferenceButton = document.getElementById("copyTrackingReference");

const tryAgainButton = document.getElementById("tryAgainButton");

const trackAnotherButton = document.getElementById("trackAnotherButton");

const trackingThemeToggle = document.getElementById("trackingThemeToggle");

const trackingMenuToggle = document.getElementById("trackingMenuToggle");

const trackingNav = document.getElementById("trackingNav");

const trackingCartCount = document.getElementById("trackingCartCount");

const trackingCurrentYear = document.getElementById("trackingCurrentYear");

const trackingProgressMessage = document.getElementById("trackingProgressMessage");

const trackingTimeline = document.getElementById("trackingTimeline");

const trackingPickupCard = document.getElementById("trackingPickupCard");


/* ========================================
   2. STORAGE
======================================== */

const REPAIR_STORAGE_KEY = "techora-repairs";

const CART_STORAGE_KEY = "techora-cart";


function getRepairBookings() {

    try {

        const savedBookings = localStorage.getItem(REPAIR_STORAGE_KEY);

        const bookings = savedBookings
            ? JSON.parse(savedBookings)
            : [];

        return Array.isArray(bookings) ? bookings : [];

    } catch (error) {

        console.error("Unable to read repair bookings:", error);

        return [];

    }

}


/* ========================================
   3. REPAIR STATUS WORKFLOW
======================================== */

const repairStatuses = [

    {
        name: "Booking received",
        description: "Your repair request has been recorded."
    },

    {
        name: "Pickup scheduled",
        description: "Collection arrangements are being made."
    },

    {
        name: "Device received",
        description: "Your device has arrived at the repair centre."
    },

    {
        name: "Diagnosis in progress",
        description: "The device is being inspected."
    },

    {
        name: "Awaiting customer approval",
        description: "The repair estimate is ready for your review."
    },

    {
        name: "Repair in progress",
        description: "Approved repair work is underway."
    },

    {
        name: "Quality testing",
        description: "The repaired device is being tested."
    },

    {
        name: "Ready for delivery",
        description: "Your device is ready for collection or return."
    },

    {
        name: "Delivered",
        description: "Your repaired device has been returned."
    }

];


/* ========================================
   4. THEME
======================================== */

function getCurrentTheme() {

    const savedTheme = localStorage.getItem("techora-theme");

    if (savedTheme === "dark" || savedTheme === "light") {
        return savedTheme;
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";

}


function applyTrackingTheme(theme) {

    document.documentElement.dataset.theme = theme;

    try {

        localStorage.setItem("techora-theme", theme);

    } catch (error) {

        console.error("Unable to save theme preference:", error);

    }

}


applyTrackingTheme(getCurrentTheme());


if (trackingThemeToggle) {

    trackingThemeToggle.addEventListener("click", () => {

        const currentTheme = document.documentElement.dataset.theme;

        applyTrackingTheme(
            currentTheme === "dark" ? "light" : "dark"
        );

    });

}


/* ========================================
   5. MOBILE NAVIGATION
======================================== */

if (trackingMenuToggle && trackingNav) {

    trackingMenuToggle.addEventListener("click", () => {

        const isOpen = trackingNav.classList.toggle("is-open");

        trackingMenuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        trackingMenuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });


    trackingNav.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            trackingNav.classList.remove("is-open");

            trackingMenuToggle.setAttribute("aria-expanded", "false");

        });

    });


    document.addEventListener("click", event => {

        if (!event.target.closest(".tracking-header")) {

            trackingNav.classList.remove("is-open");

            trackingMenuToggle.setAttribute("aria-expanded", "false");

        }

    });

}


/* ========================================
   6. CART COUNT
======================================== */

function updateTrackingCartCount() {

    if (!trackingCartCount) {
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

        trackingCartCount.textContent = totalQuantity;

    } catch (error) {

        console.error("Unable to update cart count:", error);

        trackingCartCount.textContent = "0";

    }

}


updateTrackingCartCount();


/* ========================================
   7. FOOTER YEAR
======================================== */

if (trackingCurrentYear) {

    trackingCurrentYear.textContent = new Date().getFullYear();

}


/* ========================================
   8. DATE FORMATTING
======================================== */

function formatTrackingDate(dateValue) {

    if (!dateValue) {
        return "Not provided";
    }

    const date = new Date(`${dateValue}T00:00:00`);

    if (Number.isNaN(date.getTime())) {
        return dateValue;
    }

    return new Intl.DateTimeFormat("en-NG", {
        day: "numeric",
        month: "short",
        year: "numeric"
    }).format(date);

}


function formatTrackingDateTime(dateValue) {

    if (!dateValue) {
        return "Not available";
    }

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
        return "Not available";
    }

    return new Intl.DateTimeFormat("en-NG", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit"
    }).format(date);

}


/* ========================================
   9. SAFE TEXT OUTPUT
======================================== */

function setTrackingText(elementId, value, fallback = "Not provided") {

    const element = document.getElementById(elementId);

    if (!element) {
        return;
    }

    const text = value === null || value === undefined || value === ""
        ? fallback
        : String(value);

    element.textContent = text;

}


/* ========================================
   10. FIND REPAIR BOOKING
======================================== */

function findRepairBooking(reference) {

    const bookings = getRepairBookings();

    const normalizedReference = reference.trim().toUpperCase();

    return bookings.find(booking => {

        return String(booking.repairId || "").toUpperCase() ===
            normalizedReference;

    }) || null;

}


/* ========================================
   11. STATUS HELPERS
======================================== */

function getRepairStatusIndex(status) {

    return repairStatuses.findIndex(item => {

        return item.name.toLowerCase() ===
            String(status || "").trim().toLowerCase();

    });

}


function getRepairStatus(status) {

    const normalizedStatus = String(status || "").trim();

    return normalizedStatus || "Booking received";

}


/* ========================================
   12. STATUS BADGE
======================================== */

function updateTrackingStatusBadge(status) {

    if (!trackingStatusBadge) {
        return;
    }

    const normalizedStatus = getRepairStatus(status);

    trackingStatusBadge.textContent = normalizedStatus;

    trackingStatusBadge.className = "tracking-status-badge";


    if (normalizedStatus === "Delivered") {

        trackingStatusBadge.classList.add("status-complete");

    } else if (normalizedStatus === "Cancelled") {

        trackingStatusBadge.classList.add("status-cancelled");

    } else if (normalizedStatus === "Awaiting customer approval") {

        trackingStatusBadge.classList.add("status-attention");

    }

}


/* ========================================
   13. TIMELINE
======================================== */

function renderRepairTimeline(status) {

    if (!trackingTimeline) {
        return;
    }

    trackingTimeline.replaceChildren();


    const normalizedStatus = getRepairStatus(status);

    const currentIndex = getRepairStatusIndex(normalizedStatus);

    const cancelled = normalizedStatus.toLowerCase() === "cancelled";


    repairStatuses.forEach((item, index) => {

        const timelineItem = document.createElement("div");

        timelineItem.className = "tracking-timeline-item";


        const marker = document.createElement("span");

        marker.className = "tracking-timeline-marker";


        const content = document.createElement("div");

        const heading = document.createElement("h4");

        const description = document.createElement("p");


        heading.textContent = item.name;

        description.textContent = item.description;


        if (!cancelled && currentIndex >= 0 && index < currentIndex) {

            timelineItem.classList.add("is-complete");

        } else if (!cancelled && index === currentIndex) {

            timelineItem.classList.add("is-current");

        }


        content.appendChild(heading);

        content.appendChild(description);

        timelineItem.appendChild(marker);

        timelineItem.appendChild(content);

        trackingTimeline.appendChild(timelineItem);

    });


    if (cancelled) {

        const cancellationItem = document.createElement("div");

        cancellationItem.className =
            "tracking-timeline-item is-current";


        const marker = document.createElement("span");

        marker.className = "tracking-timeline-marker";


        const content = document.createElement("div");

        const heading = document.createElement("h4");

        const description = document.createElement("p");


        heading.textContent = "Repair cancelled";

        description.textContent =
            "This repair request has been marked as cancelled.";


        content.appendChild(heading);

        content.appendChild(description);

        cancellationItem.appendChild(marker);

        cancellationItem.appendChild(content);

        trackingTimeline.appendChild(cancellationItem);

    }


    if (currentIndex === -1 && !cancelled) {

        trackingProgressMessage.textContent =
            "Your repair has a status that is not yet part of the displayed workflow.";

        return;

    }


    if (cancelled) {

        trackingProgressMessage.textContent =
            "This repair request has been cancelled.";

    } else {

        trackingProgressMessage.textContent =
            repairStatuses[currentIndex].description;

    }

}


/* ========================================
   14. ESTIMATE AND APPROVAL
======================================== */

function updateRepairEstimate(booking) {

    const estimateElement = document.getElementById("resultRepairEstimate");

    const approvalElement = document.getElementById("resultCustomerApproval");


    if (estimateElement) {

        const estimate = booking.estimatedCost;

        if (
            estimate === null ||
            estimate === undefined ||
            estimate === ""
        ) {

            estimateElement.textContent = "Awaiting diagnosis";

        } else if (typeof estimate === "number") {

            estimateElement.textContent =
                `₦${estimate.toLocaleString("en-NG")}`;

        } else {

            estimateElement.textContent = String(estimate);

        }

    }


    if (approvalElement) {

        approvalElement.textContent =
            booking.customerApproval || "Awaiting diagnosis";

    }

}


/* ========================================
   15. PICKUP DETAILS
======================================== */

function updatePickupDetails(booking) {

    if (!trackingPickupCard) {
        return;
    }

    const pickupSelected =
        booking.serviceMethod === "Pickup and return";


    trackingPickupCard.hidden = !pickupSelected;


    if (!pickupSelected) {
        return;
    }


    setTrackingText("resultPickupState", booking.pickupState);

    setTrackingText("resultPickupCity", booking.pickupCity);

    setTrackingText("resultPickupAddress", booking.pickupAddress);

    setTrackingText("resultPickupLandmark", booking.addressLandmark);

}


/* ========================================
   16. DISPLAY REPAIR DETAILS
======================================== */

function displayRepairBooking(booking) {

    setTrackingText("resultRepairReference", booking.repairId);

    setTrackingText("resultDeviceType", booking.deviceType);

    setTrackingText("resultDeviceBrand", booking.deviceBrand);

    setTrackingText("resultDeviceModel", booking.deviceModel);

    setTrackingText("resultFaultCategory", booking.faultCategory);

    setTrackingText("resultServiceMethod", booking.serviceMethod);

    setTrackingText(
        "resultPreferredDate",
        formatTrackingDate(booking.preferredDate)
    );

    setTrackingText(
        "resultPreferredTime",
        booking.preferredTime || "No preference"
    );

    setTrackingText(
        "resultCreatedAt",
        formatTrackingDateTime(booking.createdAt)
    );

    setTrackingText(
        "resultFaultDescription",
        booking.faultDescription
    );


    updateTrackingStatusBadge(booking.status);

    renderRepairTimeline(booking.status);

    updateRepairEstimate(booking);

    updatePickupDetails(booking);


    trackingResults.hidden = false;

    trackingEmptyState.hidden = true;

    trackingNotFound.hidden = true;


    if (trackingSearchError) {

        trackingSearchError.hidden = true;

        trackingSearchError.textContent = "";

    }

}


/* ========================================
   17. SEARCH REPAIR
======================================== */

function searchRepair(reference) {

    const cleanedReference = reference.trim();


    if (!cleanedReference) {

        trackingSearchError.textContent =
            "Enter your repair reference to continue.";

        trackingSearchError.hidden = false;

        return;

    }


    const booking = findRepairBooking(cleanedReference);


    if (!booking) {

        trackingResults.hidden = true;

        trackingEmptyState.hidden = true;

        trackingNotFound.hidden = false;

        trackingSearchError.hidden = true;

        return;

    }


    displayRepairBooking(booking);

    const url = new URL(window.location.href);

    url.searchParams.set("reference", booking.repairId);

    window.history.replaceState({}, "", url);

}


/* ========================================
   18. SEARCH FORM SUBMISSION
======================================== */

if (trackingSearchForm) {

    trackingSearchForm.addEventListener("submit", event => {

        event.preventDefault();

        const reference = repairReferenceInput.value;

        searchRepair(reference);

    });

}


/* ========================================
   19. TRY AGAIN
======================================== */

function resetTrackingSearch() {

    trackingResults.hidden = true;

    trackingNotFound.hidden = true;

    trackingEmptyState.hidden = false;

    trackingSearchError.hidden = true;

    trackingSearchError.textContent = "";

    repairReferenceInput.value = "";

    repairReferenceInput.focus();


    const url = new URL(window.location.href);

    url.searchParams.delete("reference");

    window.history.replaceState({}, "", url);

}


if (tryAgainButton) {

    tryAgainButton.addEventListener("click", resetTrackingSearch);

}


if (trackAnotherButton) {

    trackAnotherButton.addEventListener("click", resetTrackingSearch);

}


/* ========================================
   20. COPY REFERENCE
======================================== */

if (copyTrackingReferenceButton) {

    copyTrackingReferenceButton.addEventListener("click", async () => {

        const reference = resultRepairReference.textContent.trim();


        try {

            await navigator.clipboard.writeText(reference);

            copyTrackingReferenceButton.textContent = "Copied!";

        } catch (error) {

            const temporaryInput = document.createElement("textarea");

            temporaryInput.value = reference;

            temporaryInput.style.position = "fixed";

            temporaryInput.style.opacity = "0";

            document.body.appendChild(temporaryInput);

            temporaryInput.select();

            document.execCommand("copy");

            temporaryInput.remove();

            copyTrackingReferenceButton.textContent = "Copied!";

        }


        setTimeout(() => {

            copyTrackingReferenceButton.textContent = "Copy reference";

        }, 2000);

    });

}


/* ========================================
   21. LOAD REPAIR FROM URL
======================================== */

function loadRepairFromURL() {

    const urlParameters = new URLSearchParams(window.location.search);

    const reference = urlParameters.get("reference");


    if (!reference) {
        return;
    }


    repairReferenceInput.value = reference;

    searchRepair(reference);

}


loadRepairFromURL();
