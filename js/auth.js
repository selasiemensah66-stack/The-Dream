
'use strict';

import { apiRequest } from './api.js';

const messageBox = document.getElementById('auth-message');

const showMessage = (text, type = 'error') => {
  if (!messageBox) return;
  messageBox.textContent = text;
  messageBox.className = 'auth-message ' + type;
};

const clearMessage = () => {
  if (!messageBox) return;
  messageBox.textContent = '';
  messageBox.className = 'auth-message';
};

// VERIFICATION MODAL
const verificationModal = document.getElementById('verification-modal');
const verificationForm = document.getElementById('verification-form');
const verificationEmail = document.getElementById('verification-email');
const verificationCode = document.getElementById('verification-code');
const verificationMessage = document.getElementById('verification-message');
const resendCodeButton = document.getElementById('resend-code');

let pendingEmail = '';

const showVerificationModal = (email) => {
  pendingEmail = email;
  verificationEmail.textContent = email;
  verificationCode.value = '';
  verificationMessage.textContent = '';
  verificationModal.classList.add('active');
  verificationModal.setAttribute('aria-hidden', 'false');
  verificationCode.focus();
};

const showVerificationMessage = (message, type = 'error') => {
  verificationMessage.textContent = message;
  verificationMessage.className = 'verification-message ' + type;
};

// LOGIN
const loginForm = document.getElementById('login-form');

if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearMessage();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    if (!email || !password) {
      return showMessage('Please fill in all fields.');
    }

    try {
      showMessage('Logging in...', 'success');

      const response = await apiRequest(
        '/auth/login',
        'POST',
        { email, password }
      );

      localStorage.setItem('token', response.token);
      localStorage.setItem('user', JSON.stringify({ email }));

      showMessage('Login successful! Redirecting...', 'success');

      setTimeout(() => {
        window.location.href = 'index.html';
      }, 800);

    } catch (err) {
      showMessage(err.message || 'Login failed.');
    }
  });
}

// SIGNUP
const signupForm = document.getElementById('signup-form');

if (signupForm) {
  signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearMessage();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    const terms = document.getElementById('terms').checked;

    if (!name || !email || !password || !confirmPassword) {
      return showMessage('Please fill in all fields.');
    }

    if (password.length < 8) {
      return showMessage('Password must be at least 8 characters.');
    }

    if (password !== confirmPassword) {
      return showMessage('Passwords do not match.');
    }

    if (!terms) {
      return showMessage('You must agree to the Terms.');
    }

    try {
      showMessage('Creating account...', 'success');

      await apiRequest('/auth/signup', 'POST', {
        name,
        email,
        password
      });

      showMessage('Account created. Check your email for the code.', 'success');
      showVerificationModal(email);

    } catch (err) {
      // An existing unconfirmed account can still verify its email.
      if (
        err.message &&
        err.message.toLowerCase().includes('usernameexists')
      ) {
        showMessage('Account already exists. You can verify it using the code sent to your email.', 'success');
        showVerificationModal(email);
      } else {
        showMessage(err.message || 'Signup failed.');
      }
    }
  });
}

// VERIFY CODE
if (verificationForm) {
  verificationForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const code = verificationCode.value.trim();

    if (!code) {
      return showVerificationMessage('Please enter your verification code.');
    }

    try {
      showVerificationMessage('Verifying your email...', 'success');

      await apiRequest('/auth/confirm', 'POST', {
        email: pendingEmail,
        code
      });

      showVerificationMessage('Email verified successfully!', 'success');

      setTimeout(() => {
        window.location.href = 'login.html';
      }, 1500);

    } catch (err) {
      showVerificationMessage(
        err.message || 'Verification failed. Check your code and try again.'
      );
    }
  });
}

// RESEND CODE
if (resendCodeButton) {
  resendCodeButton.addEventListener('click', async () => {
    try {
      resendCodeButton.disabled = true;
      showVerificationMessage('Sending a new code...', 'success');

      await apiRequest('/auth/resend-code', 'POST', {
        email: pendingEmail
      });

      showVerificationMessage('A new verification code has been sent.', 'success');

    } catch (err) {
      showVerificationMessage(err.message || 'Could not resend the code.');
    } finally {
      resendCodeButton.disabled = false;
    }
  });
}
