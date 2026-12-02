'use strict';
import { apiRequest } from './api.js';

const messageBox = document.getElementById('auth-message');

const showMessage = (text, type = "error") => {
  if (!messageBox) return;
  messageBox.textContent = text;
  messageBox.className = "auth-message " + type;
};

const clearMessage = () => {
  if (!messageBox) return;
  messageBox.textContent = '';
  messageBox.className = 'auth-message';
};

// ---------- LOGIN ----------
const loginForm = document.getElementById("login-form");
if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearMessage();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    if (!email || !password) return showMessage("Please fill in all fields.");

    try {
      showMessage("Logging in...", "success");
      
      const response = await apiRequest('/auth/login', 'POST', { email, password });
      
      localStorage.setItem('token', response.token);
      localStorage.setItem('user', JSON.stringify({ email }));

      showMessage("Login successful! Redirecting...", "success");
      setTimeout(() => { window.location.href = "index.html"; }, 800);
    } catch (err) {
      showMessage(err.message || "Login failed.");
    }
  });
}

// ---------- SIGNUP ----------
const signupForm = document.getElementById("signup-form");
if (signupForm) {
  signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearMessage();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirm-password").value;
    const terms = document.getElementById("terms").checked;

    if (!name || !email || !password || !confirmPassword) return showMessage("Please fill in all fields.");
    if (password.length < 8) return showMessage("Password must be at least 8 characters.");
    if (password !== confirmPassword) return showMessage("Passwords do not match.");
    if (!terms) return showMessage("You must agree to the Terms.");

    try {
      showMessage("Creating account...", "success");
      
      await apiRequest('/auth/signup', 'POST', { name, email, password });
      
      showMessage("Account created! Redirecting to login...", "success");
      setTimeout(() => { window.location.href = "login.html"; }, 1200);
    } catch (err) {
      showMessage(err.message || "Signup failed.");
    }
  });
}