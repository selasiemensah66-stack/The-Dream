
'use strict';

import { apiRequest } from './api.js';

// ==========================================
// EVENT HANDLER
// ==========================================

const addEventOnElement = (elements, type, listener) => {
  if (!elements) return;

  if (typeof elements.addEventListener === 'function') {
    elements.addEventListener(type, listener);
    return;
  }

  elements.forEach((element) => {
    element.addEventListener(type, listener);
  });
};

// ==========================================
// NAVBAR
// ==========================================

const navbar = document.querySelector('[data-navbar]');
const navLinks = document.querySelectorAll('[data-nav-link]');
const navToggler = document.querySelector('[data-nav-toggler]');

const toggleNav = function () {
  if (!navbar) return;

  navbar.classList.toggle('active');
  this.classList.toggle('active');
};

addEventOnElement(navToggler, 'click', toggleNav);

const closeNav = () => {
  navbar?.classList.remove('active');
  navToggler?.classList.remove('active');
};

addEventOnElement(navLinks, 'click', closeNav);

// ==========================================
// HEADER SCROLL
// ==========================================

const header = document.querySelector('[data-header]');
const backTopBtn = document.querySelector('[data-back-top-btn]');

window.addEventListener('scroll', () => {
  if (!header || !backTopBtn) return;

  const isScrolled = window.scrollY >= 50;

  header.classList.toggle('active', isScrolled);
  backTopBtn.classList.toggle('active', isScrolled);
});

// ==========================================
// TAB BUTTONS
// ==========================================

const tabBtns = document.querySelectorAll('[data-tab-btn]');

let lastClickedTabBtn = tabBtns[0] || null;

const changeTab = function () {
  lastClickedTabBtn?.classList.remove('active');

  this.classList.add('active');
  lastClickedTabBtn = this;
};

addEventOnElement(tabBtns, 'click', changeTab);

// ==========================================
// HTML ESCAPING
// ==========================================

const escapeHTML = (value) => {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  })[char]);
};

// ==========================================
// PROPERTY CARD
// ==========================================

const renderCard = (property) => {
  // Backend generates a temporary signed S3 URL.
  const imageUrl = property.imageUrl || 'images/img2.jpg';

  return `
    <li>
      <div class="property-card">

        <figure class="card-banner img-holder"
          style="--width: 800; --height: 533;">

          <img
            src="${escapeHTML(imageUrl)}"
            width="800"
            height="533"
            loading="lazy"
            alt="${escapeHTML(property.title)}"
            class="img-cover"
            onerror="this.onerror=null;this.src='images/img2.jpg';"
          >

        </figure>

        <button
          class="card-action-btn"
          aria-label="add to favourite"
          data-property-id="${escapeHTML(property.id)}"
        >
          <ion-icon name="heart-outline"></ion-icon>
        </button>

        <div class="card-content">

          <h3 class="h3">
            <a href="#" class="card-title">
              ${escapeHTML(property.title)}
            </a>
          </h3>

          <ul class="card-list">

            <li class="card-item">
              <div class="item-icon">
                <ion-icon name="cube-outline"></ion-icon>
              </div>
              <span class="item-text">
                ${escapeHTML(property.sqft || 0)}sqf
              </span>
            </li>

            <li class="card-item">
              <div class="item-icon">
                <ion-icon name="bed-outline"></ion-icon>
              </div>
              <span class="item-text">
                ${escapeHTML(property.beds || 0)} Beds
              </span>
            </li>

            <li class="card-item">
              <div class="item-icon">
                <ion-icon name="man-outline"></ion-icon>
              </div>
              <span class="item-text">
                ${escapeHTML(property.baths || 0)} Baths
              </span>
            </li>

          </ul>

          <div class="card-meta">

            <div>
              <span class="meta-title">Price</span>
              <span class="meta-text">
                $${Number(property.price).toLocaleString()}
              </span>
            </div>

            <div>
              <span class="meta-title">Rating</span>
              <span class="meta-text">
                <div class="rating-wrapper">
                  <ion-icon name="star"></ion-icon>
                  <ion-icon name="star"></ion-icon>
                  <ion-icon name="star"></ion-icon>
                  <ion-icon name="star"></ion-icon>
                  <ion-icon name="star"></ion-icon>
                </div>
                <span>5.0(24)</span>
              </span>
            </div>

          </div>

        </div>
      </div>
    </li>
  `;
};

// ==========================================
// LOAD PROPERTIES
// ==========================================

const propertyListEl = document.getElementById('property-list');

const loadProperties = async () => {
  if (!propertyListEl) return;

  propertyListEl.innerHTML = `
    <li style="text-align:center;padding:20px;">
      Loading properties...
    </li>
  `;

  try {
    const properties = await apiRequest('/properties');

    if (!Array.isArray(properties) || properties.length === 0) {
      propertyListEl.innerHTML = `
        <li style="text-align:center;padding:40px;width:100%;grid-column:1/-1;">
          <h3 style="color:#5e7da0;font-size:2rem;">
            No properties listed yet.
          </h3>
          <p>Click "Post Home" to add the first one!</p>
        </li>
      `;

      return;
    }

    propertyListEl.innerHTML = properties.map(renderCard).join('');

  } catch (error) {
    console.error('Failed to load properties:', error);

    propertyListEl.innerHTML = `
      <li style="text-align:center;padding:20px;color:red;grid-column:1/-1;">
        Failed to load properties:
        ${escapeHTML(error.message)}
      </li>
    `;
  }
};

loadProperties();

// ==========================================
// LOGOUT
// ==========================================

const logoutBtn = document.querySelector('[data-logout]');

if (logoutBtn) {
  logoutBtn.addEventListener('click', (event) => {
    event.preventDefault();

    localStorage.removeItem('token');
    localStorage.removeItem('user');

    window.location.href = 'login.html';
  });
}
