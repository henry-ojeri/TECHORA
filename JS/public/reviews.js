/* ========================================
   TECHORA - PRODUCT REVIEWS
======================================== */

(() => {

    "use strict";


    /* ========================================
       1. PAGE DATA
    ======================================== */

    const REVIEWS_STORAGE_KEY = "techora-product-reviews";

    const REVIEWS_THEME_KEY = "techora-theme";

    const reviewsParameters = new URLSearchParams(
        window.location.search
    );

    const reviewsProductId = reviewsParameters.get("id");

    const reviewsProducts = window.TECHORA_PRODUCTS || [];

    const currentReviewsProduct = reviewsProducts.find(product => {
        return product.id === reviewsProductId;
    });

    const isProductDetailsPage = Boolean(
        document.getElementById("productDetails")
    );

    let selectedReviewRating = 0;


    /* ========================================
       2. PAGE ELEMENTS
    ======================================== */

    const reviewsProductName = document.getElementById(
        "reviewsProductName"
    );

    const reviewsBackToProduct = document.getElementById(
        "reviewsBackToProduct"
    );

    const productReviewsSection = document.getElementById(
        "productReviewsSection"
    );

    const productRatingPreview = document.getElementById(
        "productRatingPreview"
    );

    const productRatingPreviewValue = document.getElementById(
        "productRatingPreviewValue"
    );

    const productRatingPreviewStars = document.getElementById(
        "productRatingPreviewStars"
    );

    const productRatingPreviewCount = document.getElementById(
        "productRatingPreviewCount"
    );

    const productRatingPreviewLink = document.getElementById(
        "productRatingPreviewLink"
    );

    const reviewAverageValue = document.getElementById(
        "reviewAverageValue"
    );

    const reviewAverageStars = document.getElementById(
        "reviewAverageStars"
    );

    const reviewAverageCount = document.getElementById(
        "reviewAverageCount"
    );

    const productReviewForm = document.getElementById(
        "productReviewForm"
    );

    const reviewerNameInput = document.getElementById(
        "reviewerName"
    );

    const reviewTitleInput = document.getElementById(
        "reviewTitle"
    );

    const reviewCommentInput = document.getElementById(
        "reviewComment"
    );

    const reviewRatingButtons = document.getElementById(
        "reviewRatingButtons"
    );

    const reviewRatingHint = document.getElementById(
        "reviewRatingHint"
    );

    const reviewFormMessage = document.getElementById(
        "reviewFormMessage"
    );

    const reviewsSort = document.getElementById(
        "reviewsSort"
    );

    const reviewsList = document.getElementById(
        "reviewsList"
    );

    const reviewsListHeading = document.getElementById(
        "reviewsListHeading"
    );


    /* ========================================
       3. LOCAL STORAGE
    ======================================== */

    function getAllProductReviews() {

        try {

            const savedReviews = localStorage.getItem(
                REVIEWS_STORAGE_KEY
            );

            if (!savedReviews) {
                return {};
            }

            const parsedReviews = JSON.parse(savedReviews);

            return (
                parsedReviews &&
                typeof parsedReviews === "object" &&
                !Array.isArray(parsedReviews)
            )
                ? parsedReviews
                : {};

        } catch (error) {

            console.error(
                "Unable to read product reviews:",
                error
            );

            return {};

        }

    }


    function saveAllProductReviews(reviews) {

        try {

            localStorage.setItem(
                REVIEWS_STORAGE_KEY,
                JSON.stringify(reviews)
            );

            return true;

        } catch (error) {

            console.error(
                "Unable to save product reviews:",
                error
            );

            return false;

        }

    }


    function getCurrentProductReviews() {

        if (!reviewsProductId) {
            return [];
        }

        const allReviews = getAllProductReviews();

        const productReviews = allReviews[reviewsProductId];

        if (!Array.isArray(productReviews)) {
            return [];
        }

        return productReviews.filter(review => {

            return (
                review &&
                typeof review === "object" &&
                Number(review.rating) >= 1 &&
                Number(review.rating) <= 5
            );

        });

    }


    /* ========================================
       4. PRODUCT INFORMATION
    ======================================== */

    function initializeReviewsProduct() {

        if (!currentReviewsProduct) {

            document.title = "Product Not Found | TECHORA";


            if (reviewsProductName) {

                reviewsProductName.textContent =
                    "Product not found";

            }


            if (reviewsBackToProduct) {

                reviewsBackToProduct.href = "shop.html";

                reviewsBackToProduct.textContent =
                    "Browse all products";

            }


            if (productReviewForm) {
                productReviewForm.hidden = true;
            }


            if (productReviewsSection) {
                productReviewsSection.hidden = true;
            }


            if (productRatingPreview) {
                productRatingPreview.hidden = true;
            }


            if (reviewsList) {

                reviewsList.innerHTML = `
                    <div class="review-empty">
                        <h4>Product not found</h4>
                        <p>
                            We couldn't find the product associated with
                            this review page. Please return to the shop
                            and select a product.
                        </p>
                        <a href="shop.html" class="button button-primary">
                            Browse Products
                        </a>
                    </div>
                `;

            }


            updateReviewSummary([]);

            updateProductRatingPreview([]);

            if (reviewsListHeading) {

                reviewsListHeading.textContent =
                    "Customer Reviews (0)";

            }

            return false;

        }


        if (reviewsProductName) {

            reviewsProductName.textContent =
                currentReviewsProduct.name;

        }


        if (reviewsBackToProduct) {

            if (isProductDetailsPage) {

                reviewsBackToProduct.href = "#productDetails";

                reviewsBackToProduct.textContent =
                    "Back to product";

            } else {

                reviewsBackToProduct.href =
                    `product.html?id=${encodeURIComponent(currentReviewsProduct.id)}`;

                reviewsBackToProduct.textContent =
                    "Back to product";

            }

        }


        if (productRatingPreviewLink) {

            productRatingPreviewLink.href =
                "#productReviewsSection";

        }


        document.title =
            `${currentReviewsProduct.name} | TECHORA`;

        return true;

    }


    /* ========================================
       5. STAR DISPLAY
    ======================================== */

    function generateReviewStars(rating) {

        const safeRating = Math.min(
            5,
            Math.max(0, Math.round(Number(rating) || 0))
        );

        return "★".repeat(safeRating) +
            "☆".repeat(5 - safeRating);

    }


    /* ========================================
       6. UPDATE PRODUCT RATING PREVIEW
    ======================================== */

    function updateProductRatingPreview(reviews) {

        if (!productRatingPreview) {
            return;
        }

        const totalReviews = reviews.length;


        if (!totalReviews) {

            if (productRatingPreviewValue) {

                productRatingPreviewValue.textContent =
                    "0.0";

            }

            if (productRatingPreviewStars) {

                productRatingPreviewStars.textContent =
                    "☆☆☆☆☆";

                productRatingPreviewStars.setAttribute(
                    "aria-label",
                    "No ratings yet"
                );

            }

            if (productRatingPreviewCount) {

                productRatingPreviewCount.textContent =
                    "No reviews yet";

            }

            if (productRatingPreviewLink) {

                productRatingPreviewLink.textContent =
                    "Write a review";

            }

            return;

        }


        const totalRating = reviews.reduce((total, review) => {

            return total + Number(review.rating || 0);

        }, 0);


        const averageRating = totalRating / totalReviews;


        if (productRatingPreviewValue) {

            productRatingPreviewValue.textContent =
                averageRating.toFixed(1);

        }


        if (productRatingPreviewStars) {

            productRatingPreviewStars.textContent =
                generateReviewStars(averageRating);

            productRatingPreviewStars.setAttribute(
                "aria-label",
                `Average rating: ${averageRating.toFixed(1)} out of 5`
            );

        }


        if (productRatingPreviewCount) {

            productRatingPreviewCount.textContent =
                `${totalReviews} ${totalReviews === 1 ? "review" : "reviews"}`;

        }


        if (productRatingPreviewLink) {

            productRatingPreviewLink.textContent =
                "Read reviews";

        }

    }


    /* ========================================
       7. STAR RATING SELECTION
    ======================================== */

    function initializeRatingSelection() {

        if (!reviewRatingButtons) {
            return;
        }

        const starButtons = reviewRatingButtons.querySelectorAll(
            "button[data-rating]"
        );

        starButtons.forEach(button => {

            button.addEventListener("click", () => {

                selectedReviewRating = Number(
                    button.dataset.rating
                );

                updateSelectedRating();

            });

        });

    }


    function updateSelectedRating() {

        if (!reviewRatingButtons) {
            return;
        }

        const starButtons = reviewRatingButtons.querySelectorAll(
            "button[data-rating]"
        );

        starButtons.forEach(button => {

            const buttonRating = Number(
                button.dataset.rating
            );

            const isSelected =
                buttonRating <= selectedReviewRating;

            button.classList.toggle(
                "active",
                isSelected
            );

            button.setAttribute(
                "aria-pressed",
                String(buttonRating === selectedReviewRating)
            );

        });


        const ratingLabels = {
            1: "Poor",
            2: "Fair",
            3: "Good",
            4: "Very Good",
            5: "Excellent"
        };


        if (reviewRatingHint) {

            reviewRatingHint.textContent = selectedReviewRating
                ? `${selectedReviewRating} out of 5 - ${ratingLabels[selectedReviewRating]}`
                : "Select a star rating.";

        }

    }


    /* ========================================
       8. FORM MESSAGE
    ======================================== */

    function showReviewMessage(message, type) {

        if (!reviewFormMessage) {
            return;
        }

        reviewFormMessage.textContent = message;

        reviewFormMessage.className =
            `review-message ${type}`;

    }


    function clearReviewMessage() {

        if (!reviewFormMessage) {
            return;
        }

        reviewFormMessage.textContent = "";

        reviewFormMessage.className =
            "review-message";

    }


    /* ========================================
       9. REVIEW FORM SUBMISSION
    ======================================== */

    function initializeReviewForm() {

        if (!productReviewForm) {
            return;
        }

        productReviewForm.addEventListener("submit", event => {

            event.preventDefault();

            clearReviewMessage();


            if (!currentReviewsProduct) {

                showReviewMessage(
                    "This product could not be found.",
                    "error"
                );

                return;

            }


            const reviewerName = reviewerNameInput.value.trim();

            const reviewTitle = reviewTitleInput.value.trim();

            const reviewComment = reviewCommentInput.value.trim();


            if (reviewerName.length < 2) {

                showReviewMessage(
                    "Please enter a name containing at least 2 characters.",
                    "error"
                );

                reviewerNameInput.focus();

                return;

            }


            if (!selectedReviewRating) {

                showReviewMessage(
                    "Please select a star rating before submitting.",
                    "error"
                );

                return;

            }


            if (reviewTitle.length < 3) {

                showReviewMessage(
                    "Your review title must contain at least 3 characters.",
                    "error"
                );

                reviewTitleInput.focus();

                return;

            }


            if (reviewComment.length < 10) {

                showReviewMessage(
                    "Your review must contain at least 10 characters.",
                    "error"
                );

                reviewCommentInput.focus();

                return;

            }


            const allReviews = getAllProductReviews();


            if (!Array.isArray(allReviews[reviewsProductId])) {

                allReviews[reviewsProductId] = [];

            }


            const newReview = {

                id: `review-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,

                productId: reviewsProductId,

                name: reviewerName,

                rating: selectedReviewRating,

                title: reviewTitle,

                comment: reviewComment,

                date: new Date().toISOString()

            };


            allReviews[reviewsProductId].unshift(
                newReview
            );


            const savedSuccessfully = saveAllProductReviews(
                allReviews
            );


            if (!savedSuccessfully) {

                showReviewMessage(
                    "Your review could not be saved. Please check your browser storage and try again.",
                    "error"
                );

                return;

            }


            productReviewForm.reset();

            selectedReviewRating = 0;

            updateSelectedRating();

            showReviewMessage(
                "Your review has been submitted successfully.",
                "success"
            );


            renderProductReviews();

        });

    }


    /* ========================================
       10. FORMAT REVIEW DATE
    ======================================== */

    function formatReviewDate(dateValue) {

        const reviewDate = new Date(dateValue);

        if (Number.isNaN(reviewDate.getTime())) {
            return "Date unavailable";
        }

        return reviewDate.toLocaleDateString("en-NG", {

            day: "numeric",

            month: "long",

            year: "numeric"

        });

    }


    /* ========================================
       11. UPDATE REVIEW SUMMARY
    ======================================== */

    function updateReviewSummary(reviews) {

        const totalReviews = reviews.length;


        if (!totalReviews) {

            if (reviewAverageValue) {
                reviewAverageValue.textContent = "0.0";
            }

            if (reviewAverageStars) {

                reviewAverageStars.textContent =
                    "☆☆☆☆☆";

                reviewAverageStars.setAttribute(
                    "aria-label",
                    "No ratings yet"
                );

            }

            if (reviewAverageCount) {

                reviewAverageCount.textContent =
                    "No reviews yet";

            }

            return;

        }


        const totalRating = reviews.reduce((total, review) => {

            return total + Number(review.rating || 0);

        }, 0);


        const averageRating = totalRating / totalReviews;


        if (reviewAverageValue) {

            reviewAverageValue.textContent =
                averageRating.toFixed(1);

        }


        if (reviewAverageStars) {

            reviewAverageStars.textContent =
                generateReviewStars(averageRating);

            reviewAverageStars.setAttribute(
                "aria-label",
                `Average rating: ${averageRating.toFixed(1)} out of 5`
            );

        }


        if (reviewAverageCount) {

            reviewAverageCount.textContent =
                `${totalReviews} ${totalReviews === 1 ? "review" : "reviews"}`;

        }

    }


    /* ========================================
       12. SORT REVIEWS
    ======================================== */

    function sortProductReviews(reviews) {

        const sortedReviews = [...reviews];

        const sortValue = reviewsSort
            ? reviewsSort.value
            : "newest";


        switch (sortValue) {

            case "oldest":

                sortedReviews.sort((a, b) => {

                    return new Date(a.date) - new Date(b.date);

                });

                break;


            case "highest":

                sortedReviews.sort((a, b) => {

                    return Number(b.rating) - Number(a.rating) ||
                        new Date(b.date) - new Date(a.date);

                });

                break;


            case "lowest":

                sortedReviews.sort((a, b) => {

                    return Number(a.rating) - Number(b.rating) ||
                        new Date(b.date) - new Date(a.date);

                });

                break;


            case "newest":

            default:

                sortedReviews.sort((a, b) => {

                    return new Date(b.date) - new Date(a.date);

                });

                break;

        }


        return sortedReviews;

    }


    /* ========================================
       13. DISPLAY EMPTY STATE
    ======================================== */

    function renderEmptyReviews() {

        if (!reviewsList) {
            return;
        }

        reviewsList.innerHTML = `
            <div class="review-empty">
                <h4>No reviews yet</h4>
                <p>
                    Be the first to share your experience
                    with this product.
                </p>
            </div>
        `;

    }


    /* ========================================
       14. CREATE REVIEW ELEMENT
    ======================================== */

    function createReviewElement(review) {

        const article = document.createElement("article");

        article.className = "review-item";


        const header = document.createElement("div");

        header.className = "review-item-header";


        const author = document.createElement("div");

        author.className = "review-author";


        const avatar = document.createElement("div");

        avatar.className = "review-avatar";

        avatar.setAttribute("aria-hidden", "true");

        avatar.textContent = review.name
            ? review.name.trim().charAt(0).toUpperCase()
            : "?";


        const authorDetails = document.createElement("div");

        authorDetails.className = "review-author-details";


        const name = document.createElement("h4");

        name.textContent = review.name || "Customer";


        const date = document.createElement("span");

        date.textContent = formatReviewDate(review.date);


        authorDetails.append(name, date);

        author.append(avatar, authorDetails);


        const rating = document.createElement("div");

        rating.className = "review-item-rating";

        rating.textContent = generateReviewStars(review.rating);

        rating.setAttribute(
            "aria-label",
            `${review.rating} out of 5 stars`
        );


        header.append(author, rating);


        const title = document.createElement("h5");

        title.textContent = review.title || "Customer review";


        const comment = document.createElement("p");

        comment.className = "review-item-comment";

        comment.textContent = review.comment || "";


        article.append(header, title, comment);

        return article;

    }


    /* ========================================
       15. RENDER PRODUCT REVIEWS
    ======================================== */

    function renderProductReviews() {

        if (!currentReviewsProduct) {
            return;
        }


        const productReviews = getCurrentProductReviews();


        // Update the full review summary.
        updateReviewSummary(productReviews);


        // Update the compact rating beneath the product name.
        updateProductRatingPreview(productReviews);


        if (reviewsListHeading) {

            reviewsListHeading.textContent =
                `Customer Reviews (${productReviews.length})`;

        }


        if (!reviewsList) {
            return;
        }


        if (!productReviews.length) {

            renderEmptyReviews();

            return;

        }


        const sortedReviews = sortProductReviews(
            productReviews
        );


        reviewsList.replaceChildren();


        sortedReviews.forEach(review => {

            reviewsList.appendChild(
                createReviewElement(review)
            );

        });

    }


    /* ========================================
       16. REVIEW SORT CONTROL
    ======================================== */

    function initializeReviewSorting() {

        if (!reviewsSort) {
            return;
        }

        reviewsSort.addEventListener("change", () => {

            renderProductReviews();

        });

    }


    /* ========================================
       17. THEME CONTROL
    ======================================== */

    function applyReviewsTheme(theme) {

        const selectedTheme =
            theme === "dark" ? "dark" : "light";

        document.documentElement.setAttribute(
            "data-theme",
            selectedTheme
        );

        document.body.setAttribute(
            "data-theme",
            selectedTheme
        );

    }


    function initializeReviewsTheme() {

        const themeToggle = document.getElementById(
            "themeToggle"
        );


        let savedTheme = "light";

        try {

            savedTheme = localStorage.getItem(
                REVIEWS_THEME_KEY
            ) || "light";

        } catch (error) {

            console.warn(
                "Unable to read saved theme preference."
            );

        }


        applyReviewsTheme(savedTheme);


        if (!themeToggle) {
            return;
        }


        themeToggle.addEventListener("click", () => {

            const currentTheme =
                document.documentElement.getAttribute("data-theme") || "light";

            const newTheme =
                currentTheme === "dark" ? "light" : "dark";


            applyReviewsTheme(newTheme);


            try {

                localStorage.setItem(
                    REVIEWS_THEME_KEY,
                    newTheme
                );

            } catch (error) {

                console.warn(
                    "Unable to save theme preference."
                );

            }

        });

    }


    /* ========================================
       18. MOBILE NAVIGATION
    ======================================== */

    function initializeReviewsNavigation() {

        const menuToggle = document.getElementById(
            "menuToggle"
        );

        const mainNav = document.getElementById(
            "mainNav"
        );


        if (!menuToggle || !mainNav) {
            return;
        }


        menuToggle.addEventListener("click", () => {

            const isOpen = mainNav.classList.toggle("active");

            menuToggle.classList.toggle("active", isOpen);

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.setAttribute(
                "aria-label",
                isOpen
                    ? "Close navigation menu"
                    : "Open navigation menu"
            );

        });


        mainNav.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                mainNav.classList.remove("active");

                menuToggle.classList.remove("active");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );

            });

        });

    }


    /* ========================================
       19. CART COUNT
    ======================================== */

    function updateReviewsCartCount() {

        const cartCount = document.getElementById(
            "cartCount"
        );

        if (!cartCount) {
            return;
        }


        try {

            const savedCart = localStorage.getItem(
                "techora-cart"
            );

            const cartItems = savedCart
                ? JSON.parse(savedCart)
                : [];


            const totalQuantity = Array.isArray(cartItems)
                ? cartItems.reduce((total, item) => {

                    return total + Math.max(
                        0,
                        Number(item.quantity) || 0
                    );

                }, 0)
                : 0;


            cartCount.textContent = totalQuantity;

        } catch (error) {

            cartCount.textContent = "0";

        }

    }


    /* ========================================
       20. FOOTER YEAR
    ======================================== */

    function updateReviewsFooterYear() {

        const currentYear = document.getElementById(
            "currentYear"
        );

        if (currentYear) {

            currentYear.textContent =
                new Date().getFullYear();

        }

    }


    /* ========================================
       21. INITIALIZE REVIEWS
    ======================================== */

    function initializeReviewsPage() {

        /*
            Product Details already has its own
            theme, navigation, cart and footer logic
            inside product.js.

            The standalone reviews page needs
            these controls initialized here.
        */

        if (!isProductDetailsPage) {

            initializeReviewsTheme();

            initializeReviewsNavigation();

            updateReviewsCartCount();

            updateReviewsFooterYear();

        }


        const productExists = initializeReviewsProduct();

        if (!productExists) {
            return;
        }


        initializeRatingSelection();

        initializeReviewForm();

        initializeReviewSorting();

        renderProductReviews();

    }


    document.addEventListener(
        "DOMContentLoaded",
        initializeReviewsPage
    );

})();