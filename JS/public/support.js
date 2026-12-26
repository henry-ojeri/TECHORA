
/* ========================================
   TECHORA - CONTACT & SUPPORT JAVASCRIPT
======================================== */


/* ========================================
   1. STORAGE CONFIGURATION
======================================== */

const SUPPORT_STORAGE_KEY = "techora-support-tickets";

const CART_STORAGE_KEY = "techora-cart";


/* ========================================
   2. DOM ELEMENTS
======================================== */

const supportForm = document.getElementById("supportForm");

const supportSuccess = document.getElementById("supportSuccess");

const supportFormError = document.getElementById("supportFormError");

const supportSubmitButton = document.getElementById("supportSubmitButton");

const supportReference = document.getElementById("supportReference");

const copySupportReference = document.getElementById("copySupportReference");

const newSupportRequest = document.getElementById("newSupportRequest");

const ticketLookupForm = document.getElementById("ticketLookupForm");

const ticketLookupResult = document.getElementById("ticketLookupResult");

const ticketReferenceInput = document.getElementById("ticketReference");

const supportMessage = document.getElementById("supportMessage");

const messageCount = document.getElementById("messageCount");

const cartCount = document.getElementById("cartCount");

const currentYear = document.getElementById("currentYear");

const themeToggle = document.getElementById("themeToggle");

const menuToggle = document.getElementById("menuToggle");

const mainNav = document.getElementById("mainNav");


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
   4. SUPPORT TICKET STORAGE
======================================== */

function getSupportTickets() {

    try {

        const savedTickets = localStorage.getItem(
            SUPPORT_STORAGE_KEY
        );

        if (!savedTickets) return [];


        const parsedTickets = JSON.parse(savedTickets);

        return Array.isArray(parsedTickets)
            ? parsedTickets
            : [];

    } catch (error) {

        console.error(
            "Unable to read support tickets:",
            error
        );

        return [];

    }

}


function saveSupportTickets(tickets) {

    try {

        localStorage.setItem(
            SUPPORT_STORAGE_KEY,
            JSON.stringify(tickets)
        );

        return true;

    } catch (error) {

        console.error(
            "Unable to save support tickets:",
            error
        );

        return false;

    }

}


/* ========================================
   5. GENERATE SUPPORT REFERENCE
======================================== */

function generateSupportReference() {

    const date = new Date();

    const year = date.getFullYear();

    const month = String(
        date.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        date.getDate()
    ).padStart(2, "0");


    const randomNumber = Math.floor(
        100000 + Math.random() * 900000
    );


    return `TECH-SUP-${year}${month}${day}-${randomNumber}`;

}


/* ========================================
   6. DISPLAY FORM ERROR
======================================== */

function showFormError(message) {

    if (!supportFormError) return;


    supportFormError.textContent = message;

    supportFormError.hidden = false;

}


function clearFormError() {

    if (!supportFormError) return;


    supportFormError.textContent = "";

    supportFormError.hidden = true;

}


/* ========================================
   7. FORM VALIDATION
======================================== */

function validateSupportForm() {

    if (!supportForm) return false;


    clearFormError();


    if (!supportForm.checkValidity()) {

        supportForm.reportValidity();

        return false;

    }


    const customerName = document
        .getElementById("customerName")
        .value.trim();

    const customerEmail = document
        .getElementById("customerEmail")
        .value.trim();

    const supportSubject = document
        .getElementById("supportSubject")
        .value.trim();

    const message = supportMessage.value.trim();


    if (customerName.length < 2) {

        showFormError(
            "Please enter your full name."
        );

        return false;

    }


    if (!customerEmail) {

        showFormError(
            "Please enter your email address."
        );

        return false;

    }


    if (supportSubject.length < 3) {

        showFormError(
            "Please enter a more descriptive subject."
        );

        return false;

    }


    if (message.length < 10) {

        showFormError(
            "Please provide at least 10 characters describing your issue."
        );

        return false;

    }


    return true;

}


/* ========================================
   8. COLLECT FORM INFORMATION
======================================== */

function getSupportFormData() {

    return {

        customerName: document
            .getElementById("customerName")
            .value.trim(),

        customerEmail: document
            .getElementById("customerEmail")
            .value.trim(),

        customerPhone: document
            .getElementById("customerPhone")
            .value.trim(),

        category: document
            .getElementById("supportCategory")
            .value,

        referenceNumber: document
            .getElementById("referenceNumber")
            .value.trim(),

        subject: document
            .getElementById("supportSubject")
            .value.trim(),

        message: supportMessage.value.trim()

    };

}


/* ========================================
   9. SUBMIT SUPPORT REQUEST
======================================== */

function submitSupportRequest(event) {

    event.preventDefault();


    if (!validateSupportForm()) {
        return;
    }


    const formData = getSupportFormData();

    const tickets = getSupportTickets();


    const ticket = {

        ticketId: generateSupportReference(),

        customerName: formData.customerName,

        customerEmail: formData.customerEmail,

        customerPhone: formData.customerPhone,

        category: formData.category,

        referenceNumber: formData.referenceNumber,

        subject: formData.subject,

        message: formData.message,

        status: "Received",

        createdAt: new Date().toISOString()

    };


    tickets.unshift(ticket);


    if (!saveSupportTickets(tickets)) {

        showFormError(
            "Your request could not be saved. Please check your browser storage and try again."
        );

        return;

    }


    displaySupportSuccess(ticket.ticketId);

}


/* ========================================
   10. DISPLAY SUBMISSION SUCCESS
======================================== */

function displaySupportSuccess(reference) {

    if (!supportForm || !supportSuccess) return;


    supportForm.hidden = true;

    supportSuccess.hidden = false;


    supportReference.textContent = reference;


    clearFormError();


    supportSuccess.scrollIntoView({

        behavior: "smooth",

        block: "center"

    });

}


/* ========================================
   11. COPY SUPPORT REFERENCE
======================================== */

async function copyReference() {

    if (!supportReference) return;


    const reference = supportReference.textContent.trim();


    try {

        await navigator.clipboard.writeText(reference);

        copySupportReference.textContent = "Copied!";

    } catch (error) {

        const temporaryInput = document.createElement("textarea");

        temporaryInput.value = reference;

        temporaryInput.style.position = "fixed";

        temporaryInput.style.opacity = "0";

        document.body.appendChild(temporaryInput);

        temporaryInput.select();


        try {

            document.execCommand("copy");

            copySupportReference.textContent = "Copied!";

        } catch (copyError) {

            alert(
                "Unable to copy automatically. Please copy your reference manually."
            );

        }


        temporaryInput.remove();

    }


    setTimeout(() => {

        copySupportReference.textContent = "Copy reference";

    }, 2000);

}


/* ========================================
   12. START ANOTHER SUPPORT REQUEST
======================================== */

function startNewSupportRequest() {

    if (!supportForm || !supportSuccess) return;


    supportForm.reset();

    supportForm.hidden = false;

    supportSuccess.hidden = true;


    clearFormError();

    updateMessageCount();


    supportForm.scrollIntoView({

        behavior: "smooth",

        block: "start"

    });

}


/* ========================================
   13. LOOK UP SUPPORT REQUEST
======================================== */

function findSupportTicket(event) {

    event.preventDefault();


    if (!ticketReferenceInput || !ticketLookupResult) {
        return;
    }


    const searchReference = ticketReferenceInput
        .value
        .trim()
        .toUpperCase();


    ticketLookupResult.hidden = false;


    if (!searchReference) {

        ticketLookupResult.innerHTML = `
            <strong>Enter a reference number.</strong>
            <p>Please provide the support reference you received.</p>
        `;

        return;

    }


    const tickets = getSupportTickets();


    const ticket = tickets.find(item => {

        return String(item.ticketId).toUpperCase() === searchReference;

    });


    if (!ticket) {

        ticketLookupResult.innerHTML = `

            <strong>Request not found.</strong>

            <p>
                We couldn't find a matching request in this browser.
                Check the reference number and try again.
            </p>

        `;

        return;

    }


    const formattedDate = new Date(
        ticket.createdAt
    ).toLocaleString("en-NG", {

        dateStyle: "medium",

        timeStyle: "short"

    });


    ticketLookupResult.innerHTML = `

        <strong>
            ${escapeHTML(ticket.ticketId)}
        </strong>

        <p>
            ${escapeHTML(ticket.subject)}
        </p>

        <p>
            Category: ${escapeHTML(ticket.category)}
        </p>

        <p>
            Submitted: ${escapeHTML(formattedDate)}
        </p>

        <span class="ticket-status">
            ${escapeHTML(ticket.status)}
        </span>

        <p>
            This request is stored locally as a portfolio demonstration.
        </p>

    `;

}


/* ========================================
   14. MESSAGE CHARACTER COUNT
======================================== */

function updateMessageCount() {

    if (!supportMessage || !messageCount) return;


    const currentLength = supportMessage.value.length;


    messageCount.textContent =
        `${currentLength} / 1000`;

}


/* ========================================
   15. CART COUNT
======================================== */

function updateCartCount() {

    if (!cartCount) return;


    try {

        const savedCart = localStorage.getItem(
            CART_STORAGE_KEY
        );

        const cart = savedCart
            ? JSON.parse(savedCart)
            : [];


        const totalQuantity = Array.isArray(cart)
            ? cart.reduce((total, item) => {

                return total + Math.max(
                    0,
                    Number(item.quantity) || 0
                );

            }, 0)
            : 0;


        cartCount.textContent = totalQuantity;

        cartCount.setAttribute(
            "aria-label",
            `${totalQuantity} items in cart`
        );

    } catch (error) {

        console.error(
            "Unable to update cart count:",
            error
        );

        cartCount.textContent = "0";

    }

}


/* ========================================
   16. THEME MANAGEMENT
======================================== */

function applyTheme(theme, savePreference = false) {

    document.documentElement.setAttribute(
        "data-theme",
        theme
    );


    if (savePreference) {

        localStorage.setItem(
            "techora-theme",
            theme
        );

    }


    const themeMeta = document.querySelector(
        'meta[name="theme-color"]'
    );


    if (themeMeta) {

        themeMeta.setAttribute(
            "content",
            theme === "dark"
                ? "#191D23"
                : "#F5F5F0"
        );

    }


    if (themeToggle) {

        const label = theme === "dark"
            ? "Switch to light mode"
            : "Switch to dark mode";


        themeToggle.setAttribute(
            "aria-label",
            label
        );

        themeToggle.setAttribute(
            "title",
            label
        );

    }

}


function initializeTheme() {

    const savedTheme = localStorage.getItem(
        "techora-theme"
    );


    if (savedTheme === "dark" || savedTheme === "light") {

        applyTheme(savedTheme);

        return;

    }


    applyTheme("light");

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


/* ========================================
   17. MOBILE NAVIGATION
======================================== */

function closeMobileMenu() {

    if (!menuToggle || !mainNav) return;


    menuToggle.setAttribute(
        "aria-expanded",
        "false"
    );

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

        link.addEventListener(
            "click",
            closeMobileMenu
        );

    });


    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeMobileMenu();
        }

    });


    window.addEventListener("resize", () => {

        if (window.innerWidth > 768) {
            closeMobileMenu();
        }

    });

}


/* ========================================
   18. STORAGE SYNCHRONISATION
======================================== */

window.addEventListener("storage", event => {

    if (event.key === CART_STORAGE_KEY) {

        updateCartCount();

    }

});


/* ========================================
   19. CURRENT YEAR
======================================== */

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


/* ========================================
   20. EVENT LISTENERS
======================================== */

if (supportForm) {

    supportForm.addEventListener(
        "submit",
        submitSupportRequest
    );

}


if (copySupportReference) {

    copySupportReference.addEventListener(
        "click",
        copyReference
    );

}


if (newSupportRequest) {

    newSupportRequest.addEventListener(
        "click",
        startNewSupportRequest
    );

}


if (ticketLookupForm) {

    ticketLookupForm.addEventListener(
        "submit",
        findSupportTicket
    );

}


if (supportMessage) {

    supportMessage.addEventListener(
        "input",
        updateMessageCount
    );

}


/* ========================================
   21. INITIALISE SUPPORT PAGE
======================================== */

initializeTheme();

updateCartCount();

updateMessageCount();
