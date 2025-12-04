// Authentication Functions

// Toggle password visibility
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    if (input.type === 'password') {
        input.type = 'text';
    } else {
        input.type = 'password';
    }
}

// Password strength checker
document.addEventListener('DOMContentLoaded', function() {
    const signupPassword = document.getElementById('signupPassword');
    if (signupPassword) {
        signupPassword.addEventListener('input', function() {
            const password = this.value;
            const strengthIndicator = document.getElementById('passwordStrength');
            
            if (strengthIndicator) {
                let strength = 'weak';
                let score = 0;
                
                // Check password criteria
                if (password.length >= 8) score++;
                if (password.length >= 12) score++;
                if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
                if (/[0-9]/.test(password)) score++;
                if (/[^a-zA-Z0-9]/.test(password)) score++;
                
                if (score <= 2) {
                    strength = 'weak';
                } else if (score <= 4) {
                    strength = 'medium';
                } else {
                    strength = 'strong';
                }
                
                strengthIndicator.className = 'password-strength ' + strength;
            }
        });
    }
    
    // Login Form Handler
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const identifier = document.getElementById('loginIdentifier').value;
            const password = document.getElementById('loginPassword').value;
            
            // Basic validation
            if (!identifier || !password) {
                alert('Please fill in all fields');
                return;
            }
            
            // Simulate login (in real app, this would be an API call)
            console.log('Login attempt:', { identifier, password: '***' });
            
            // Show loading
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Logging in...';
            submitBtn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                // Store user session (in real app, use secure tokens)
                localStorage.setItem('user', JSON.stringify({
                    identifier: identifier,
                    loggedIn: true,
                    loginTime: new Date().toISOString()
                }));
                
                // Redirect to dashboard
                window.location.href = 'dashboard.html';
            }, 1500);
        });
    }
    
    // Signup Form Handler
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const firstName = document.getElementById('firstName').value;
            const lastName = document.getElementById('lastName').value;
            const email = document.getElementById('signupEmail').value;
            const phone = document.getElementById('signupPhone').value;
            const password = document.getElementById('signupPassword').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            const role = document.querySelector('input[name="role"]:checked').value;
            const termsAccepted = document.querySelector('input[name="terms"]').checked;
            
            // Validation
            if (!firstName || !lastName || !email || !phone || !password) {
                alert('Please fill in all required fields');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address');
                return;
            }
            
            // Phone validation (basic)
            const phoneRegex = /^[\d\s\+\-\(\)]+$/;
            if (!phoneRegex.test(phone)) {
                alert('Please enter a valid phone number');
                return;
            }
            
            // Password validation
            if (password.length < 8) {
                alert('Password must be at least 8 characters long');
                return;
            }
            
            if (password !== confirmPassword) {
                alert('Passwords do not match');
                return;
            }
            
            if (!termsAccepted) {
                alert('Please accept the Terms & Conditions');
                return;
            }
            
            // Simulate signup
            console.log('Signup attempt:', { firstName, lastName, email, phone, role, password: '***' });
            
            // Show loading
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Creating Account...';
            submitBtn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                // Store user session
                localStorage.setItem('user', JSON.stringify({
                    firstName: firstName,
                    lastName: lastName,
                    email: email,
                    phone: phone,
                    role: role,
                    loggedIn: true,
                    signupTime: new Date().toISOString()
                }));
                
                alert('Account created successfully!');
                // Redirect to dashboard
                window.location.href = 'dashboard.html';
            }, 1500);
        });
    }
    
    // Forgot Password Form Handler
    const forgotPasswordForm = document.getElementById('forgotPasswordForm');
    if (forgotPasswordForm) {
        forgotPasswordForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('resetEmail').value;
            
            if (!email) {
                alert('Please enter your email address');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address');
                return;
            }
            
            // Show loading
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                alert('Password reset link has been sent to your email!');
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                
                // Redirect to login
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 1000);
            }, 1500);
        });
    }
});

// OAuth Login Functions
function loginWithGoogle() {
    console.log('Google OAuth login initiated');
    alert('Google OAuth integration would be implemented here.\n\nIn production, this would:\n1. Redirect to Google OAuth\n2. Handle authentication\n3. Create/update user account\n4. Redirect to dashboard');
    
    // Simulate successful OAuth login
    setTimeout(() => {
        localStorage.setItem('user', JSON.stringify({
            provider: 'google',
            loggedIn: true,
            loginTime: new Date().toISOString()
        }));
        window.location.href = 'dashboard.html';
    }, 1000);
}

function loginWithFacebook() {
    console.log('Facebook OAuth login initiated');
    alert('Facebook OAuth integration would be implemented here.\n\nIn production, this would:\n1. Redirect to Facebook OAuth\n2. Handle authentication\n3. Create/update user account\n4. Redirect to dashboard');
    
    // Simulate successful OAuth login
    setTimeout(() => {
        localStorage.setItem('user', JSON.stringify({
            provider: 'facebook',
            loggedIn: true,
            loginTime: new Date().toISOString()
        }));
        window.location.href = 'dashboard.html';
    }, 1000);
}

function signupWithGoogle() {
    loginWithGoogle();
}

function signupWithFacebook() {
    loginWithFacebook();
}

// Check authentication status
function checkAuth() {
    const user = localStorage.getItem('user');
    if (!user && window.location.pathname.includes('dashboard')) {
        window.location.href = 'login.html';
    }
}

// Logout function
function logout() {
    localStorage.removeItem('user');
    window.location.href = 'index.html';
}
