// JWT Authentication Script for AgriConnect

// Show message helper function
function showMessage(message, divId, isError = false) {
    const messageDiv = document.getElementById(divId);
    messageDiv.style.display = "block";
    messageDiv.innerHTML = message;
    messageDiv.style.opacity = 1;
    messageDiv.style.backgroundColor = isError ? "#ff6b6b" : "#51cf66";
    messageDiv.style.color = "white";
    messageDiv.style.padding = "10px";
    messageDiv.style.borderRadius = "5px";
    messageDiv.style.marginBottom = "10px";
    setTimeout(function () {
        messageDiv.style.opacity = 0;
    }, 5000);
}

// Toggle between Sign Up and Sign In forms
const signUpButton = document.getElementById('signUpButton');
const signInButton = document.getElementById('signInButton');
const signInForm = document.getElementById('signIn');
const signUpForm = document.getElementById('signup');

signUpButton.addEventListener('click', function () {
    signInForm.style.display = "none";
    signUpForm.style.display = "block";
});

signInButton.addEventListener('click', function () {
    signInForm.style.display = "block";
    signUpForm.style.display = "none";
});

// Sign Up Handler
const signUp = document.getElementById('submitSignUp');
signUp.addEventListener('click', async (event) => {
    event.preventDefault();

    const firstName = document.getElementById('fName').value;
    const lastName = document.getElementById('lName').value;
    const email = document.getElementById('rEmail').value;
    const password = document.getElementById('rPassword').value;

    if (!firstName || !lastName || !email || !password) {
        showMessage('Please fill all fields', 'signUpMessage', true);
        return;
    }

    if (password.length < 6) {
        showMessage('Password must be at least 6 characters', 'signUpMessage', true);
        return;
    }

    try {
        const response = await fetch('/api/auth/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                firstName,
                lastName,
                email,
                password
            })
        });

        const data = await response.json();

        if (data.success) {
            showMessage('Account Created Successfully!', 'signUpMessage');
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            setTimeout(() => {
                window.location.href = '/agriconnect/choose';
            }, 1500);
        } else {
            showMessage(data.message || 'Registration failed', 'signUpMessage', true);
        }
    } catch (error) {
        showMessage('Server error. Please try again.', 'signUpMessage', true);
        console.error('Registration error:', error);
    }
});

// Sign In Handler
const signIn = document.getElementById('submitSignIn');
signIn.addEventListener('click', async (event) => {
    event.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (!email || !password) {
        showMessage('Please enter email and password', 'signInMessage', true);
        return;
    }

    try {
        const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email,
                password
            })
        });

        const data = await response.json();

        if (data.success) {
            showMessage('Login successful!', 'signInMessage');
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            setTimeout(() => {
                window.location.href = '/agriconnect/choose';
            }, 1500);
        } else {
            showMessage(data.message || 'Invalid credentials', 'signInMessage', true);
        }
    } catch (error) {
        showMessage('Server error. Please try again.', 'signInMessage', true);
        console.error('Login error:', error);
    }
});