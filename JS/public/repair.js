
/* ========================================
   TECHORA - REPAIR CENTRE JAVASCRIPT
======================================== */


/* ========================================
   1. ELEMENTS
======================================== */

const repairBookingForm = document.getElementById("repairBookingForm");

const repairBookingSuccess = document.getElementById("repairBookingSuccess");

const repairReference = document.getElementById("repairReference");

const copyRepairReferenceButton = document.getElementById("copyRepairReference");

const newRepairBookingButton = document.getElementById("newRepairBooking");

const repairSubmitButton = document.getElementById("repairSubmitButton");

const repairThemeToggle = document.getElementById("repairThemeToggle");

const repairMenuToggle = document.getElementById("repairMenuToggle");

const repairNav = document.getElementById("repairNav");

const repairCartCount = document.getElementById("repairCartCount");

const repairCurrentYear = document.getElementById("repairCurrentYear");

const serviceMethodInputs = document.querySelectorAll(
    'input[name="serviceMethod"]'
);

const pickupFields = document.getElementById("pickupFields");

const customerState = document.getElementById("customerState");

const customerCity = document.getElementById("customerCity");

const customerAddress = document.getElementById("customerAddress");

const addressLandmark = document.getElementById("addressLandmark");

const preferredDate = document.getElementById("preferredDate");

const faultDescription = document.getElementById("faultDescription");

const descriptionCount = document.getElementById("descriptionCount");

const deviceImage = document.getElementById("deviceImage");

const repairFileMessage = document.getElementById("repairFileMessage");


/* ========================================
   2. STORAGE
======================================== */

const REPAIR_STORAGE_KEY = "techora-repairs";

const CART_STORAGE_KEY = "techora-cart";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;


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


function saveRepairBookings(bookings) {

    try {

        localStorage.setItem(
            REPAIR_STORAGE_KEY,
            JSON.stringify(bookings)
        );

        return true;

    } catch (error) {

        console.error("Unable to save repair booking:", error);

        return false;

    }

}


/* ========================================
   3. THEME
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


function applyRepairTheme(theme) {

    document.documentElement.dataset.theme = theme;

    try {

        localStorage.setItem("techora-theme", theme);

    } catch (error) {

        console.error("Unable to save theme preference:", error);

    }

}


applyRepairTheme(getCurrentTheme());


if (repairThemeToggle) {

    repairThemeToggle.addEventListener("click", () => {

        const currentTheme = document.documentElement.dataset.theme;

        const newTheme = currentTheme === "dark"
            ? "light"
            : "dark";

        applyRepairTheme(newTheme);

    });

}


/* ========================================
   4. MOBILE NAVIGATION
======================================== */

if (repairMenuToggle && repairNav) {

    repairMenuToggle.addEventListener("click", () => {

        const isOpen = repairNav.classList.toggle("is-open");

        repairMenuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        repairMenuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });


    repairNav.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            repairNav.classList.remove("is-open");

            repairMenuToggle.setAttribute("aria-expanded", "false");

            repairMenuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        });

    });


    document.addEventListener("click", event => {

        const clickedInsideHeader = event.target.closest(".repair-header");

        if (!clickedInsideHeader) {

            repairNav.classList.remove("is-open");

            repairMenuToggle.setAttribute("aria-expanded", "false");

        }

    });

}


/* ========================================
   5. CART COUNT
======================================== */

function updateRepairCartCount() {

    if (!repairCartCount) {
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

        repairCartCount.textContent = totalQuantity;

    } catch (error) {

        console.error("Unable to update cart count:", error);

        repairCartCount.textContent = "0";

    }

}


updateRepairCartCount();


/* ========================================
   6. FOOTER YEAR
======================================== */

if (repairCurrentYear) {

    repairCurrentYear.textContent = new Date().getFullYear();

}


/* ========================================
   7. MINIMUM BOOKING DATE
======================================== */

function setMinimumRepairDate() {

    if (!preferredDate) {
        return;
    }

    const today = new Date();

    const year = today.getFullYear();

    const month = String(today.getMonth() + 1).padStart(2, "0");

    const day = String(today.getDate()).padStart(2, "0");

    preferredDate.min = `${year}-${month}-${day}`;

}


setMinimumRepairDate();


/* ========================================
   8. FAULT DESCRIPTION COUNTER
======================================== */

if (faultDescription && descriptionCount) {

    function updateDescriptionCount() {

        descriptionCount.textContent = faultDescription.value.length;

    }

    faultDescription.addEventListener(
        "input",
        updateDescriptionCount
    );

    updateDescriptionCount();

}


/* ========================================
   9. PICKUP / WALK-IN SELECTION
======================================== */

function updateServiceMethod() {

    if (!pickupFields) {
        return;
    }

    const selectedMethod = document.querySelector(
        'input[name="serviceMethod"]:checked'
    );

    const pickupSelected = selectedMethod &&
        selectedMethod.value === "Pickup and return";


    pickupFields.hidden = !pickupSelected;


    const pickupInputs = [
        customerState,
        customerCity,
        customerAddress,
        addressLandmark
    ];


    pickupInputs.forEach(input => {

        if (!input) {
            return;
        }

        input.disabled = !pickupSelected;

    });


    if (customerState) {
        customerState.required = pickupSelected;
    }

    if (customerCity) {
        customerCity.required = pickupSelected;
    }

    if (customerAddress) {
        customerAddress.required = pickupSelected;
    }

}


serviceMethodInputs.forEach(input => {

    input.addEventListener("change", updateServiceMethod);

});


updateServiceMethod();


/* ========================================
   10. OPTIONAL DEVICE IMAGE
======================================== */

if (deviceImage && repairFileMessage) {

    deviceImage.addEventListener("change", () => {

        repairFileMessage.textContent = "";

        repairFileMessage.className = "repair-file-message";


        const file = deviceImage.files[0];

        if (!file) {
            return;
        }


        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];


        if (!allowedTypes.includes(file.type)) {

            repairFileMessage.textContent =
                "Please select a JPG, PNG or WebP image.";

            repairFileMessage.classList.add("error");

            deviceImage.value = "";

            return;

        }


        if (file.size > MAX_IMAGE_SIZE) {

            repairFileMessage.textContent =
                "This image is too large. Choose an image smaller than 5 MB.";

            repairFileMessage.classList.add("error");

            deviceImage.value = "";

            return;

        }


        repairFileMessage.textContent = `Selected: ${file.name}`;

        repairFileMessage.classList.add("success");

    });

}


/* ========================================
   11. REPAIR REFERENCE
======================================== */

function generateRepairReference() {

    const now = new Date();

    const year = now.getFullYear();

    const month = String(now.getMonth() + 1).padStart(2, "0");

    const day = String(now.getDate()).padStart(2, "0");

    const randomNumber = Math.floor(100000 + Math.random() * 900000);

    return `TECH-REP-${year}${month}${day}-${randomNumber}`;

}


/* ========================================
   12. FORM DATA
======================================== */

function getRepairFormData() {

    const formData = new FormData(repairBookingForm);

    const selectedMethod = document.querySelector(
        'input[name="serviceMethod"]:checked'
    );


    const selectedImage = deviceImage && deviceImage.files.length > 0
        ? deviceImage.files[0]
        : null;


    return {

        repairId: generateRepairReference(),

        customerName: formData.get("customerName").trim(),

        customerPhone: formData.get("customerPhone").trim(),

        customerEmail: formData.get("customerEmail").trim(),

        deviceType: formData.get("deviceType"),

        deviceBrand: formData.get("deviceBrand").trim(),

        deviceModel: formData.get("deviceModel").trim(),

        faultCategory: formData.get("faultCategory"),

        faultDescription: formData.get("faultDescription").trim(),

        imageName: selectedImage ? selectedImage.name : "",

        serviceMethod: selectedMethod ? selectedMethod.value : "Walk-in",

        pickupAddress: formData.get("customerAddress")
            ? formData.get("customerAddress").trim()
            : "",

        pickupCity: formData.get("customerCity")
            ? formData.get("customerCity").trim()
            : "",

        pickupState: formData.get("customerState") || "",

        addressLandmark: formData.get("addressLandmark")
            ? formData.get("addressLandmark").trim()
            : "",

        preferredDate: formData.get("preferredDate"),

        preferredTime: formData.get("preferredTime"),

        status: "Booking received",

        estimatedCost: null,

        customerApproval: "Awaiting diagnosis",

        createdAt: new Date().toISOString()

    };

}


/* ========================================
   13. SHOW BOOKING SUCCESS
======================================== */

function showRepairSuccess(booking) {

    if (!repairBookingForm || !repairBookingSuccess) {
        return;
    }

    repairReference.textContent = booking.repairId;

    repairBookingForm.hidden = true;

    repairBookingSuccess.hidden = false;

    repairBookingSuccess.focus();

    repairBookingSuccess.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


/* ========================================
   14. SUBMIT REPAIR BOOKING
======================================== */

if (repairBookingForm) {

    repairBookingForm.addEventListener("submit", event => {

        event.preventDefault();


        if (!repairBookingForm.checkValidity()) {

            repairBookingForm.reportValidity();

            return;

        }


        if (repairSubmitButton) {

            repairSubmitButton.disabled = true;

            repairSubmitButton.textContent = "Saving request...";

        }


        const booking = getRepairFormData();

        const bookings = getRepairBookings();

        bookings.unshift(booking);


        const savedSuccessfully = saveRepairBookings(bookings);


        if (!savedSuccessfully) {

            alert(
                "Your repair request could not be saved. " +
                "Please check your browser storage and try again."
            );


            if (repairSubmitButton) {

                repairSubmitButton.disabled = false;

                repairSubmitButton.innerHTML =
                    'Submit repair request <span aria-hidden="true">→</span>';

            }

            return;

        }


        showRepairSuccess(booking);

    });

}


/* ========================================
   15. COPY REPAIR REFERENCE
======================================== */

if (copyRepairReferenceButton) {

    copyRepairReferenceButton.addEventListener("click", async () => {

        const reference = repairReference.textContent.trim();


        try {

            await navigator.clipboard.writeText(reference);

            copyRepairReferenceButton.textContent = "Copied!";

        } catch (error) {

            const temporaryInput = document.createElement("textarea");

            temporaryInput.value = reference;

            document.body.appendChild(temporaryInput);

            temporaryInput.select();

            document.execCommand("copy");

            temporaryInput.remove();

            copyRepairReferenceButton.textContent = "Copied!";

        }


        setTimeout(() => {

            copyRepairReferenceButton.textContent = "Copy reference";

        }, 2000);

    });

}


/* ========================================
   16. NEW REPAIR BOOKING
======================================== */

if (newRepairBookingButton) {

    newRepairBookingButton.addEventListener("click", () => {

        repairBookingForm.reset();

        repairBookingForm.hidden = false;

        repairBookingSuccess.hidden = true;


        if (repairSubmitButton) {

            repairSubmitButton.disabled = false;

            repairSubmitButton.innerHTML =
                'Submit repair request <span aria-hidden="true">→</span>';

        }


        if (repairFileMessage) {

            repairFileMessage.textContent = "";

            repairFileMessage.className = "repair-file-message";

        }


        if (descriptionCount) {
            descriptionCount.textContent = "0";
        }


        updateServiceMethod();

        setMinimumRepairDate();

        repairBookingForm.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

}
