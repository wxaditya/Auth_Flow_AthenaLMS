// API Configuration
const API_BASE_URL = 'https://e-commerce-mega-kart.vercel.app/api/users';

// DOM Elements
const registerPage = document.getElementById('registerPage');
const loginPage = document.getElementById('loginPage');
const profilePage = document.getElementById('profilePage');

const registerForm = document.getElementById('registerForm');
const loginForm = document.getElementById('loginForm');
const logoutBtn = document.getElementById('logoutBtn');

const goToLoginBtn = document.getElementById('goToLogin');
const goToRegisterBtn = document.getElementById('goToRegister');

// ==================== Page Navigation ====================
function showPage(page) {
    [registerPage, loginPage, profilePage].forEach(p => p.classList.remove('active'));
    page.classList.add('active');
}

goToLoginBtn.addEventListener('click', () => showPage(loginPage));
goToRegisterBtn.addEventListener('click', () => showPage(registerPage));

// ==================== Form Validation ====================
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePassword(password) {
    return password.length >= 6;
}

function validateName(name) {
    return name.trim().length > 0;
}

// Clear error message
function clearError(inputId) {
    const input = document.getElementById(inputId);
    const errorId = inputId.replace('Input', '') + 'Error';
    const errorElement = document.getElementById(errorId);
    
    if (input && errorElement) {
        input.classList.remove('error');
        errorElement.textContent = '';
    }
}

// Show error message
function showError(inputId, message) {
    const input = document.getElementById(inputId);
    const errorId = inputId.replace('Input', '') + 'Error';
    const errorElement = document.getElementById(errorId);
    
    if (input && errorElement) {
        input.classList.add('error');
        errorElement.textContent = message;
    }
}

// Show form alert
function showFormAlert(formType, message, isError = true) {
    const alertId = formType + 'Error';
    const alertElement = document.getElementById(alertId);
    
    if (alertElement) {
        alertElement.textContent = message;
        alertElement.classList.add('show');
        
        if (!isError) {
            alertElement.classList.remove('error-alert');
            alertElement.classList.add('success-alert');
        } else {
            alertElement.classList.remove('success-alert');
            alertElement.classList.add('error-alert');
        }
    }
}

// Clear form alert
function clearFormAlert(formType) {
    const alertId = formType + 'Error';
    const alertElement = document.getElementById(alertId);
    
    if (alertElement) {
        alertElement.textContent = '';
        alertElement.classList.remove('show', 'error-alert', 'success-alert');
    }
}

// ==================== Register Functionality ====================
function validateRegisterForm() {
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    let isValid = true;

    // Clear previous errors
    clearError('registerName');
    clearError('registerEmail');
    clearError('registerPassword');
    clearError('confirmPassword');

    // Validate Name
    if (!validateName(name)) {
        showError('registerName', 'Name is required');
        isValid = false;
    }

    // Validate Email
    if (!email) {
        showError('registerEmail', 'Email is required');
        isValid = false;
    } else if (!validateEmail(email)) {
        showError('registerEmail', 'Please enter a valid email');
        isValid = false;
    }

    // Validate Password
    if (!password) {
        showError('registerPassword', 'Password is required');
        isValid = false;
    } else if (!validatePassword(password)) {
        showError('registerPassword', 'Password must be at least 6 characters');
        isValid = false;
    }

    // Validate Confirm Password
    if (!confirmPassword) {
        showError('confirmPassword', 'Please confirm your password');
        isValid = false;
    } else if (password !== confirmPassword) {
        showError('confirmPassword', 'Passwords do not match');
        isValid = false;
    }

    return isValid;
}

async function handleRegister(e) {
    e.preventDefault();

    if (!validateRegisterForm()) {
        return;
    }

    clearFormAlert('register');

    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;

    const registerBtn = registerForm.querySelector('button[type="submit"]');
    const registerBtnText = document.getElementById('registerBtnText');
    const registerLoader = document.getElementById('registerLoader');

    registerBtn.disabled = true;
    registerBtnText.style.display = 'none';
    registerLoader.classList.remove('hidden');

    try {
        const response = await fetch(`${API_BASE_URL}/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name,
                email,
                password,
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Registration failed');
        }

        // Store token
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));

        // Show success message and redirect
        showFormAlert('register', 'Registration successful! Redirecting to profile...', false);
        setTimeout(() => {
            registerForm.reset();
            showPage(profilePage);
            loadProfile();
        }, 1500);

    } catch (error) {
        showFormAlert('register', error.message || 'Registration failed. Please try again.');
    } finally {
        registerBtn.disabled = false;
        registerBtnText.style.display = 'inline';
        registerLoader.classList.add('hidden');
    }
}

registerForm.addEventListener('submit', handleRegister);

// ==================== Login Functionality ====================
function validateLoginForm() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    let isValid = true;

    clearError('loginEmail');
    clearError('loginPassword');

    if (!email) {
        showError('loginEmail', 'Email is required');
        isValid = false;
    } else if (!validateEmail(email)) {
        showError('loginEmail', 'Please enter a valid email');
        isValid = false;
    }

    if (!password) {
        showError('loginPassword', 'Password is required');
        isValid = false;
    }

    return isValid;
}

async function handleLogin(e) {
    e.preventDefault();

    if (!validateLoginForm()) {
        return;
    }

    clearFormAlert('login');

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    const loginBtn = loginForm.querySelector('button[type="submit"]');
    const loginBtnText = document.getElementById('loginBtnText');
    const loginLoader = document.getElementById('loginLoader');

    loginBtn.disabled = true;
    loginBtnText.style.display = 'none';
    loginLoader.classList.remove('hidden');

    try {
        const response = await fetch(`${API_BASE_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email,
                password,
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Login failed');
        }

        // Store token
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));

        // Show success message and redirect
        showFormAlert('login', 'Login successful! Redirecting to profile...', false);
        setTimeout(() => {
            loginForm.reset();
            showPage(profilePage);
            loadProfile();
        }, 1500);

    } catch (error) {
        showFormAlert('login', error.message || 'Login failed. Please try again.');
    } finally {
        loginBtn.disabled = false;
        loginBtnText.style.display = 'inline';
        loginLoader.classList.add('hidden');
    }
}

loginForm.addEventListener('submit', handleLogin);

// ==================== Profile Functionality ====================
async function loadProfile() {
    const token = localStorage.getItem('token');

    if (!token) {
        showPage(loginPage);
        return;
    }

    const profileLoader = document.getElementById('profileLoader');
    const profileContent = document.getElementById('profileContent');
    const profileError = document.getElementById('profileError');

    profileLoader.style.display = 'block';
    profileContent.classList.add('hidden');
    profileError.classList.remove('show');

    try {
        const response = await fetch(`${API_BASE_URL}/profile`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        });

        if (response.status === 401) {
            throw new Error('Unauthorized. Please login again.');
        }

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Failed to load profile');
        }

        // Display profile data
        displayProfile(data);
        profileContent.classList.remove('hidden');

    } catch (error) {
        profileError.textContent = error.message || 'Failed to load profile. Please try again.';
        profileError.classList.add('show');
        console.error('Profile Error:', error);
    } finally {
        profileLoader.style.display = 'none';
    }
}

function displayProfile(user) {
    // Get user initials
    const nameParts = user.name.split(' ');
    const initials = nameParts.map(part => part[0]).join('').toUpperCase().slice(0, 2);

    // Format date
    const createdDate = new Date(user.createdAt);
    const formattedDate = createdDate.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    // Update DOM
    document.getElementById('avatarInitials').textContent = initials;
    document.getElementById('profileName').textContent = user.name;
    document.getElementById('profileEmail').textContent = user.email;
    document.getElementById('profileId').textContent = user._id;
    document.getElementById('profileRole').textContent = user.role;
    document.getElementById('profileCreatedAt').textContent = formattedDate;
}

// ==================== Logout Functionality ====================
function handleLogout() {
    // Clear stored data
    localStorage.removeItem('token');
    localStorage.removeItem('user');

    // Reset forms
    registerForm.reset();
    loginForm.reset();

    // Clear errors
    clearFormAlert('register');
    clearFormAlert('login');

    // Redirect to login
    showPage(loginPage);
}

logoutBtn.addEventListener('click', handleLogout);

// ==================== Check Authentication on Page Load ====================
window.addEventListener('load', () => {
    const token = localStorage.getItem('token');

    if (token) {
        // User is logged in
        showPage(profilePage);
        loadProfile();
    } else {
        // User is not logged in
        showPage(loginPage);
    }
});

// ==================== Input Real-time Validation ====================
// Register form inputs
document.getElementById('registerName').addEventListener('blur', () => {
    const name = document.getElementById('registerName').value;
    if (name && !validateName(name)) {
        showError('registerName', 'Please enter a valid name');
    } else {
        clearError('registerName');
    }
});

document.getElementById('registerEmail').addEventListener('blur', () => {
    const email = document.getElementById('registerEmail').value;
    if (email && !validateEmail(email)) {
        showError('registerEmail', 'Please enter a valid email');
    } else {
        clearError('registerEmail');
    }
});

document.getElementById('registerPassword').addEventListener('blur', () => {
    const password = document.getElementById('registerPassword').value;
    if (password && !validatePassword(password)) {
        showError('registerPassword', 'Password must be at least 6 characters');
    } else {
        clearError('registerPassword');
    }
});

document.getElementById('confirmPassword').addEventListener('blur', () => {
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    if (confirmPassword && password !== confirmPassword) {
        showError('confirmPassword', 'Passwords do not match');
    } else {
        clearError('confirmPassword');
    }
});

// Login form inputs
document.getElementById('loginEmail').addEventListener('blur', () => {
    const email = document.getElementById('loginEmail').value;
    if (email && !validateEmail(email)) {
        showError('loginEmail', 'Please enter a valid email');
    } else {
        clearError('loginEmail');
    }
});

document.getElementById('loginPassword').addEventListener('blur', () => {
    const password = document.getElementById('loginPassword').value;
    if (!password) {
        showError('loginPassword', 'Password is required');
    } else {
        clearError('loginPassword');
    }
});
