// ==========================================
// AUTH GUARD
// Include this on any page that requires login.
// If no token → redirect to login.html
// ==========================================
(function () {
  const token = localStorage.getItem('token');
  if (!token) {
    window.location.href = 'login.html';
  }
})();