// ============================================
// Login Page Logic
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ login.js loaded successfully!');
    
    // ===== LOGIN FORM =====
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('loginEmail').value.trim();
            const password = document.getElementById('loginPassword').value.trim();
            const messageEl = document.getElementById('loginMessage');
            
            if (!email || !password) {
                showMessage(messageEl, 'Please fill in all fields.', 'error');
                return;
            }
            
            const btn = this.querySelector('.btn-submit');
            btn.textContent = 'Logging in...';
            btn.disabled = true;
            
            const result = loginUser(email, password);
            
            btn.textContent = 'Login';
            btn.disabled = false;
            
            if (result.success) {
                showMessage(messageEl, result.message + ' Redirecting...', 'success');
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1500);
            } else {
                showMessage(messageEl, result.message, 'error');
            }
        });
    }
    
    // ===== SIGNUP FORM =====
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('signupName').value.trim();
            const email = document.getElementById('signupEmail').value.trim();
            const password = document.getElementById('signupPassword').value.trim();
            const confirm = document.getElementById('signupConfirm').value.trim();
            const messageEl = document.getElementById('signupMessage');
            
            if (!name || !email || !password || !confirm) {
                showMessage(messageEl, 'Please fill in all fields.', 'error');
                return;
            }
            
            if (password !== confirm) {
                showMessage(messageEl, 'Passwords do not match!', 'error');
                return;
            }
            
            if (password.length < 6) {
                showMessage(messageEl, 'Password must be at least 6 characters.', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showMessage(messageEl, 'Please enter a valid email address.', 'error');
                return;
            }
            
            const btn = this.querySelector('.btn-submit');
            btn.textContent = 'Creating account...';
            btn.disabled = true;
            
            const result = registerUser({ name, email, password });
            
            btn.textContent = 'Create Account';
            btn.disabled = false;
            
            if (result.success) {
                showMessage(messageEl, result.message + ' Redirecting...', 'success');
                if (result.user) {
                    saveToStorage('currentUser', result.user);
                }
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 2000);
            } else {
                showMessage(messageEl, result.message, 'error');
            }
        });
    }
});

// ===== HELPER FUNCTIONS =====
function showMessage(element, message, type) {
    if (!element) return;
    
    element.textContent = message;
    element.className = 'message';
    element.classList.add(type);
    element.style.display = 'block';
    
    clearTimeout(element._timeout);
    element._timeout = setTimeout(() => {
        element.style.display = 'none';
    }, 5000);
}

function switchTab(tab) {
    const loginTab = document.querySelector('.login-tab');
    const signupTab = document.querySelector('.signup-tab');
    const loginBtn = document.querySelector('.tab-login-btn');
    const signupBtn = document.querySelector('.tab-signup-btn');
    
    if (tab === 'login') {
        if (loginTab) loginTab.style.display = 'block';
        if (signupTab) signupTab.style.display = 'none';
        if (loginBtn) loginBtn.classList.add('active');
        if (signupBtn) signupBtn.classList.remove('active');
    } else {
        if (loginTab) loginTab.style.display = 'none';
        if (signupTab) signupTab.style.display = 'block';
        if (loginBtn) loginBtn.classList.remove('active');
        if (signupBtn) signupBtn.classList.add('active');
    }
}