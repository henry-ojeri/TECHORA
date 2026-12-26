/* ========================================
   TECHORA - AUTHENTICATION JAVASCRIPT
======================================== */


/* ========================================
   1. STORAGE CONFIGURATION
======================================== */

const AUTH_ACCOUNTS_KEY = "techora-demo-accounts";
const AUTH_SESSION_KEY = "techora-current-user";
const AUTH_THEME_KEY = "techora-theme";


/* ========================================
   2. DOM ELEMENTS
======================================== */

const authPage = document.body.dataset.authPage;

const themeToggle = document.getElementById("themeToggle");
const currentYear = document.getElementById("currentYear");


/* ========================================
   3. GENERAL HELPERS
======================================== */

function getStoredAccounts() {

    try {

        const accounts = JSON.parse(
            localStorage.getItem(AUTH_ACCOUNTS_KEY)
        );

        return Array.isArray(accounts) ? accounts : [];

    } catch (error) {

        console.error("Unable to read saved accounts:", error);

        return [];

    }

}


function saveAccounts(accounts) {

    localStorage.setItem(
        AUTH_ACCOUNTS_KEY,
        JSON.stringify(accounts)
    );

}


function showMessage(element, message, type = "error") {

    if (!element) return;

    element.textContent = message;
    element.className = `auth-message show ${type}`;

}


function clearMessage(element) {

    if (!element) return;

    element.textContent = "";
    element.className = "auth-message";

}


function normaliseEmail(email) {

    return email.trim().toLowerCase();

}


function createSession(account) {

    const session = {
        id: account.id,
        name: account.name,
        email: account.email,
        phone: account.phone || "",
        signedInAt: new Date().toISOString()
    };

    localStorage.setItem(
        AUTH_SESSION_KEY,
        JSON.stringify(session)
    );

}


function redirectToDashboard() {

    window.location.href = "dashboard.html";

}


/* ========================================
   4. PASSWORD HASHING
======================================== */

async function hashPassword(password) {

    if (!window.crypto || !window.crypto.subtle) {

        throw new Error(
            "Secure password processing is unavailable. Open TECHORA through localhost or a secure HTTPS connection."
        );

    }

    const encodedPassword = new TextEncoder().encode(password);

    const hashBuffer = await crypto.subtle.digest(
        "SHA-256",
        encodedPassword
    );

    const hashArray = Array.from(new Uint8Array(hashBuffer));

    return hashArray
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");

}


/* ========================================
   5. THEME MANAGEMENT
======================================== */

function getCurrentTheme() {

    return document.documentElement.getAttribute("data-theme") || "light";

}


function applyTheme(theme) {

    document.documentElement.setAttribute("data-theme", theme);

    localStorage.setItem(AUTH_THEME_KEY, theme);

    if (themeToggle) {

        themeToggle.setAttribute(
            "aria-label",
            theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
        );

    }

}


function initialiseTheme() {

    const savedTheme = localStorage.getItem(AUTH_THEME_KEY);

    const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";

    applyTheme(savedTheme || preferredTheme);

    if (themeToggle) {

        themeToggle.addEventListener("click", () => {

            const nextTheme = getCurrentTheme() === "dark"
                ? "light"
                : "dark";

            applyTheme(nextTheme);

        });

    }

}


/* ========================================
   6. PASSWORD VISIBILITY
======================================== */

function initialisePasswordToggles() {

    const toggleButtons = document.querySelectorAll(
        "[data-password-toggle]"
    );

    toggleButtons.forEach(button => {

        button.addEventListener("click", () => {

            const inputId = button.dataset.passwordToggle;
            const passwordInput = document.getElementById(inputId);

            if (!passwordInput) return;

            const isPassword = passwordInput.type === "password";

            passwordInput.type = isPassword ? "text" : "password";

            button.textContent = isPassword ? "Hide" : "Show";

            button.setAttribute(
                "aria-label",
                isPassword ? "Hide password" : "Show password"
            );

        });

    });

}


/* ========================================
   7. REGISTER ACCOUNT
======================================== */

async function handleRegistration(event) {

    event.preventDefault();

    const form = event.currentTarget;

    const nameInput = document.getElementById("registerName");
    const emailInput = document.getElementById("registerEmail");
    const phoneInput = document.getElementById("registerPhone");
    const passwordInput = document.getElementById("registerPassword");
    const confirmPasswordInput = document.getElementById("confirmPassword");
    const termsInput = document.getElementById("acceptTerms");

    const message = document.getElementById("registerMessage");
    const submitButton = document.getElementById("registerSubmit");

    clearMessage(message);

    const name = nameInput.value.trim();
    const email = normaliseEmail(emailInput.value);
    const phone = phoneInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    if (name.length < 2) {

        showMessage(
            message,
            "Please enter your full name."
        );

        nameInput.focus();
        return;

    }

    if (!emailInput.validity.valid || !email) {

        showMessage(
            message,
            "Please enter a valid email address."
        );

        emailInput.focus();
        return;

    }

    if (password.length < 8) {

        showMessage(
            message,
            "Your password must contain at least 8 characters."
        );

        passwordInput.focus();
        return;

    }

    if (password !== confirmPassword) {

        showMessage(
            message,
            "Your passwords do not match."
        );

        confirmPasswordInput.focus();
        return;

    }

    if (!termsInput.checked) {

        showMessage(
            message,
            "Please confirm that you understand the demo account terms."
        );

        termsInput.focus();
        return;

    }

    const accounts = getStoredAccounts();

    const accountExists = accounts.some(
        account => account.email === email
    );

    if (accountExists) {

        showMessage(
            message,
            "An account with this email already exists. Please sign in instead."
        );

        emailInput.focus();
        return;

    }

    submitButton.disabled = true;
    submitButton.textContent = "Creating account...";

    try {

        const passwordHash = await hashPassword(password);

        const newAccount = {
            id: `techora-${Date.now()}`,
            name,
            email,
            phone,
            passwordHash,
            createdAt: new Date().toISOString()
        };

        accounts.push(newAccount);

        saveAccounts(accounts);

        createSession(newAccount);

        showMessage(
            message,
            "Your demo account has been created. Opening your dashboard...",
            "success"
        );

        form.reset();

        setTimeout(() => {
            redirectToDashboard();
        }, 900);

    } catch (error) {

        console.error("Registration error:", error);

        showMessage(
            message,
            error.message || "Something went wrong. Please try again."
        );

        submitButton.disabled = false;
        submitButton.textContent = "Create Account";

    }

}


/* ========================================
   8. LOGIN ACCOUNT
======================================== */

async function handleLogin(event) {

    event.preventDefault();

    const form = event.currentTarget;

    const emailInput = document.getElementById("loginEmail");
    const passwordInput = document.getElementById("loginPassword");

    const message = document.getElementById("loginMessage");
    const submitButton = document.getElementById("loginSubmit");

    clearMessage(message);

    const email = normaliseEmail(emailInput.value);
    const password = passwordInput.value;

    if (!emailInput.validity.valid || !email) {

        showMessage(
            message,
            "Please enter a valid email address."
        );

        emailInput.focus();
        return;

    }

    if (!password) {

        showMessage(
            message,
            "Please enter your password."
        );

        passwordInput.focus();
        return;

    }

    const accounts = getStoredAccounts();

    const account = accounts.find(
        savedAccount => savedAccount.email === email
    );

    if (!account) {

        showMessage(
            message,
            "No account was found with that email address. Please create an account first."
        );

        emailInput.focus();
        return;

    }

    submitButton.disabled = true;
    submitButton.textContent = "Signing in...";

    try {

        const passwordHash = await hashPassword(password);

        if (passwordHash !== account.passwordHash) {

            showMessage(
                message,
                "The password you entered is incorrect."
            );

            passwordInput.focus();

            submitButton.disabled = false;
            submitButton.textContent = "Sign In";

            return;

        }

        createSession(account);

        showMessage(
            message,
            "Sign in successful. Opening your dashboard...",
            "success"
        );

        form.reset();

        setTimeout(() => {
            redirectToDashboard();
        }, 900);

    } catch (error) {

        console.error("Login error:", error);

        showMessage(
            message,
            error.message || "Something went wrong. Please try again."
        );

        submitButton.disabled = false;
        submitButton.textContent = "Sign In";

    }

}


/* ========================================
   9. FORM INITIALISATION
======================================== */

function initialiseAuthenticationForms() {

    if (authPage === "register") {

        const registerForm = document.getElementById("registerForm");

        if (registerForm) {

            registerForm.addEventListener(
                "submit",
                handleRegistration
            );

        }

    }

    if (authPage === "login") {

        const loginForm = document.getElementById("loginForm");

        if (loginForm) {

            loginForm.addEventListener(
                "submit",
                handleLogin
            );

        }

    }

}


/* ========================================
   10. FOOTER YEAR
======================================== */

function initialiseFooterYear() {

    if (currentYear) {

        currentYear.textContent = new Date().getFullYear();

    }

}


/* ========================================
   11. PAGE INITIALISATION
======================================== */

document.addEventListener("DOMContentLoaded", () => {

    initialiseTheme();

    initialisePasswordToggles();

    initialiseAuthenticationForms();

    initialiseFooterYear();

});