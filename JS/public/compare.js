
/* ========================================
   TECHORA - PRODUCT COMPARISON JAVASCRIPT
======================================== */


/* ========================================
   1. PRODUCT CATALOGUE
======================================== */

const compareProducts = window.TECHORA_PRODUCTS || [];

const COMPARE_STORAGE_KEY = "techora-compare";

const MAX_COMPARE_PRODUCTS = 3;


const compareSelectors = document.getElementById("compareSelectors");

const comparisonEmpty = document.getElementById("comparisonEmpty");

const comparisonTableWrapper = document.getElementById(
    "comparisonTableWrapper"
);

const comparisonTableHead = document.getElementById(
    "comparisonTableHead"
);

const comparisonTableBody = document.getElementById(
    "comparisonTableBody"
);

const comparisonMessage = document.getElementById(
    "comparisonMessage"
);

const clearComparisonButton = document.getElementById(
    "clearComparison"
);


/* ========================================
   2. SAFE HTML OUTPUT
======================================== */

function escapeCompareHTML(value) {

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
   3. PRICE FORMATTING
======================================== */

function formatComparePrice(amount) {

    if (typeof window.formatTechoraPrice === "function") {

        return window.formatTechoraPrice(amount);

    }

    return `₦${Number(amount).toLocaleString("en-NG")}`;

}


/* ========================================
   4. COMPARISON STORAGE
======================================== */

function getComparedProducts() {

    try {

        const storedProducts = localStorage.getItem(
            COMPARE_STORAGE_KEY
        );

        if (!storedProducts) return [];

        const parsedProducts = JSON.parse(storedProducts);

        if (!Array.isArray(parsedProducts)) return [];


        return parsedProducts
            .map(id => String(id))
            .filter((id, index, array) => {

                return (
                    array.indexOf(id) === index &&
                    compareProducts.some(product => product.id === id)
                );

            })
            .slice(0, MAX_COMPARE_PRODUCTS);

    } catch (error) {

        console.error(
            "Unable to read comparison storage:",
            error
        );

        return [];

    }

}


function saveComparedProducts(productIds) {

    try {

        localStorage.setItem(
            COMPARE_STORAGE_KEY,
            JSON.stringify(productIds)
        );

        return true;

    } catch (error) {

        console.error(
            "Unable to save comparison:",
            error
        );

        alert(
            "We couldn't save your comparison. Please check your browser storage."
        );

        return false;

    }

}


/* ========================================
   5. GET SELECTED PRODUCTS
======================================== */

function getSelectedProducts() {

    const selectedIds = getComparedProducts();

    return selectedIds.map(id => {

        return compareProducts.find(product => {
            return product.id === id;
        });

    }).filter(Boolean);

}


/* ========================================
   6. PRODUCT SELECTORS
======================================== */

function renderProductSelectors() {

    if (!compareSelectors) return;


    const selectedIds = getComparedProducts();


    compareSelectors.innerHTML = Array.from(
        { length: MAX_COMPARE_PRODUCTS },
        (_, index) => {

            const selectedId = selectedIds[index] || "";


            const availableProducts = compareProducts.filter(product => {

                return (
                    !selectedIds.includes(product.id) ||
                    product.id === selectedId
                );

            });


            const productOptions = availableProducts.map(product => {

                const selected = product.id === selectedId
                    ? "selected"
                    : "";


                return `
                    <option
                        value="${escapeCompareHTML(product.id)}"
                        ${selected}
                    >
                        ${escapeCompareHTML(product.name)}
                    </option>
                `;

            }).join("");


            return `

                <div class="compare-slot">

                    <span class="compare-slot-number">
                        ${index + 1}
                    </span>


                    <label for="compareProduct${index + 1}">
                        Product ${index + 1}
                    </label>


                    <select
                        id="compareProduct${index + 1}"
                        class="compare-product-select"
                        data-slot="${index}"
                    >

                        <option value="">
                            Select a product
                        </option>

                        ${productOptions}

                    </select>


                    <p class="compare-slot-hint">
                        ${selectedId
                            ? "Product selected"
                            : "Choose a product to compare"}
                    </p>

                </div>

            `;

        }
    ).join("");


    compareSelectors
        .querySelectorAll(".compare-product-select")
        .forEach(select => {

            select.addEventListener("change", handleProductSelection);

        });

}


/* ========================================
   7. HANDLE PRODUCT SELECTION
======================================== */

function handleProductSelection(event) {

    const selectedSlot = Number(event.target.dataset.slot);

    const selectedProductId = event.target.value;


    const selectedIds = getComparedProducts();


    /*
        Make sure the selected product does
        not already occupy another slot.
    */

    if (
        selectedProductId &&
        selectedIds.some((id, index) => {

            return id === selectedProductId && index !== selectedSlot;

        })
    ) {

        alert("You have already selected this product.");

        renderProductSelectors();

        return;

    }


    const updatedIds = [...selectedIds];

    updatedIds[selectedSlot] = selectedProductId;


    /*
        Remove empty slots from the array.
    */

    const cleanedIds = updatedIds.filter(Boolean);


    if (saveComparedProducts(cleanedIds)) {

        renderProductSelectors();

        renderComparison();

    }

}


/* ========================================
   8. NORMALISE SPECIFICATIONS
======================================== */

function getProductSpecifications(product) {

    const specifications = product.specifications || {};

    const result = {};


    if (Array.isArray(specifications)) {

        specifications.forEach((item, index) => {

            if (typeof item === "string") {

                result[`Specification ${index + 1}`] = item;

            } else if (item && typeof item === "object") {

                const name =
                    item.name ||
                    item.label ||
                    item.title ||
                    `Specification ${index + 1}`;

                const value =
                    item.value ??
                    item.description ??
                    item.detail ??
                    "";

                result[name] = value;

            }

        });

        return result;

    }


    if (specifications && typeof specifications === "object") {

        Object.entries(specifications).forEach(([name, value]) => {

            if (
                value === null ||
                value === undefined ||
                value === ""
            ) {
                return;
            }


            if (typeof value === "object") {

                result[name] = JSON.stringify(value);

            } else {

                result[name] = value;

            }

        });

    }


    return result;

}


/* ========================================
   9. GET PRODUCT OPTIONS
======================================== */

function getProductOptions(product) {

    const options = product.options || [];

    const result = {};


    options.forEach(option => {

        if (!option || !option.name) return;


        if (Array.isArray(option.choices)) {

            result[option.name] = option.choices
                .map(choice => {

                    return typeof choice === "object"
                        ? choice.value
                        : choice;

                })
                .filter(Boolean)
                .join(", ");

        }

    });


    return result;

}


/* ========================================
   10. BUILD COMPARISON ROWS
======================================== */

function getComparisonRows(selectedProducts) {

    const rows = [

        {
            label: "Category",
            getValue: product => {
                return product.categoryLabel || product.category || "";
            }
        },

        {
            label: "Price",
            getValue: product => {
                return formatComparePrice(product.price);
            }
        },

        {
            label: "Description",
            getValue: product => {
                return product.description || "";
            }
        }

    ];


    /*
        Collect all specification names from
        the selected products.
    */

    const allSpecificationNames = new Set();


    selectedProducts.forEach(product => {

        const specifications = getProductSpecifications(product);

        Object.keys(specifications).forEach(name => {

            allSpecificationNames.add(name);

        });

    });


    allSpecificationNames.forEach(name => {

        rows.push({

            label: name,

            getValue: product => {

                const specifications =
                    getProductSpecifications(product);

                return specifications[name] ?? "";

            }

        });

    });


    /*
        Collect available product options.
    */

    const allOptionNames = new Set();


    selectedProducts.forEach(product => {

        const options = getProductOptions(product);

        Object.keys(options).forEach(name => {

            allOptionNames.add(name);

        });

    });


    allOptionNames.forEach(name => {

        rows.push({

            label: name,

            getValue: product => {

                const options = getProductOptions(product);

                return options[name] ?? "";

            }

        });

    });


    return rows;

}


/* ========================================
   11. RENDER COMPARISON HEADER
======================================== */

function renderComparisonHeader(selectedProducts) {

    if (!comparisonTableHead) return;


    const productHeaders = selectedProducts.map(product => {

        const productUrl =
            `product.html?id=${encodeURIComponent(product.id)}`;


        return `

            <th scope="col">

                <div class="comparison-product">

                    <div class="comparison-product-image">

                        <img
                            src="${escapeCompareHTML(product.image)}"
                            alt="${escapeCompareHTML(
                                product.imageAlt || product.name
                            )}"
                        >

                    </div>


                    <p class="comparison-product-category">
                        ${escapeCompareHTML(
                            product.categoryLabel || product.category
                        )}
                    </p>


                    <h3 class="comparison-product-name">
                        ${escapeCompareHTML(product.name)}
                    </h3>


                    <p class="comparison-product-price">
                        ${formatComparePrice(product.price)}
                    </p>


                    <a
                        href="${productUrl}"
                        class="comparison-product-link"
                    >
                        View Details
                    </a>

                </div>

            </th>

        `;

    }).join("");


    comparisonTableHead.innerHTML = `

        <tr>

            <th scope="col">
                Features
            </th>

            ${productHeaders}

        </tr>

    `;

}


/* ========================================
   12. RENDER COMPARISON BODY
======================================== */

function renderComparisonBody(selectedProducts) {

    if (!comparisonTableBody) return;


    const rows = getComparisonRows(selectedProducts);


    comparisonTableBody.innerHTML = rows.map(row => {

        const values = selectedProducts.map(product => {

            const value = row.getValue(product);

            const displayValue = value === null ||
                value === undefined ||
                value === ""
                    ? "Not specified"
                    : value;


            const unavailableClass =
                displayValue === "Not specified"
                    ? "is-unavailable"
                    : "";


            return `

                <td>

                    <span class="comparison-value ${unavailableClass}">
                        ${escapeCompareHTML(displayValue)}
                    </span>

                </td>

            `;

        }).join("");


        return `

            <tr>

                <th scope="row">
                    ${escapeCompareHTML(row.label)}
                </th>

                ${values}

            </tr>

        `;

    }).join("");

}


/* ========================================
   13. RENDER COMPARISON
======================================== */

function renderComparison() {

    if (
        !comparisonEmpty ||
        !comparisonTableWrapper ||
        !comparisonMessage
    ) {
        return;
    }


    const selectedProducts = getSelectedProducts();

    const hasEnoughProducts = selectedProducts.length >= 2;


    comparisonEmpty.hidden = hasEnoughProducts;

    comparisonTableWrapper.hidden = !hasEnoughProducts;


    if (!hasEnoughProducts) {

        comparisonMessage.textContent =
            selectedProducts.length === 1
                ? "Select one more product to start comparing."
                : "Select products to see their differences.";

        return;

    }


    comparisonMessage.textContent =
        `Comparing ${selectedProducts.length} products.`;


    renderComparisonHeader(selectedProducts);

    renderComparisonBody(selectedProducts);

}


/* ========================================
   14. CLEAR COMPARISON
======================================== */

if (clearComparisonButton) {

    clearComparisonButton.addEventListener("click", () => {

        if (getComparedProducts().length === 0) return;


        const confirmed = confirm(
            "Are you sure you want to clear your product comparison?"
        );


        if (!confirmed) return;


        if (saveComparedProducts([])) {

            renderProductSelectors();

            renderComparison();

        }

    });

}


/* ========================================
   15. CART COUNT
======================================== */

const cartCount = document.getElementById("cartCount");


function updateCartCount() {

    if (!cartCount) return;


    try {

        const storedCart = localStorage.getItem("techora-cart");

        const cart = storedCart
            ? JSON.parse(storedCart)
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

        console.error("Unable to update cart count:", error);

    }

}


/* ========================================
   16. THEME TOGGLE
======================================== */

const themeToggle = document.getElementById("themeToggle");


function applyCompareTheme(theme, savePreference = false) {

    document.documentElement.setAttribute("data-theme", theme);


    if (savePreference) {

        localStorage.setItem("techora-theme", theme);

    }


    const themeMeta = document.querySelector(
        'meta[name="theme-color"]'
    );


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

        applyCompareTheme(newTheme, true);

    });

}


/* ========================================
   17. MOBILE NAVIGATION
======================================== */

const menuToggle = document.getElementById("menuToggle");

const mainNav = document.getElementById("mainNav");


function closeCompareMenu() {

    if (!menuToggle || !mainNav) return;


    menuToggle.setAttribute("aria-expanded", "false");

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

        link.addEventListener("click", closeCompareMenu);

    });


    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeCompareMenu();
        }

    });


    window.addEventListener("resize", () => {

        if (window.innerWidth > 768) {
            closeCompareMenu();
        }

    });

}


/* ========================================
   18. CURRENT YEAR
======================================== */

const currentYear = document.getElementById("currentYear");


if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


/* ========================================
   19. SYNC STORAGE BETWEEN TABS
======================================== */

window.addEventListener("storage", event => {

    if (event.key === COMPARE_STORAGE_KEY) {

        renderProductSelectors();

        renderComparison();

    }


    if (event.key === "techora-cart") {

        updateCartCount();

    }

});


/* ========================================
   20. INITIALISE COMPARISON PAGE
======================================== */

function initialiseComparisonPage() {

    renderProductSelectors();

    renderComparison();

    updateCartCount();


    const savedTheme = localStorage.getItem("techora-theme");

    const systemPrefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
    ).matches;


    applyCompareTheme(
        savedTheme || (systemPrefersDark ? "dark" : "light")
    );

}


initialiseComparisonPage();
