'use strict';

const addEventOnElement = function(element, type, listener){
    if(element.length > 1){
        for(let i = 0; i < element.length; i++){            
        element[i].addEventListener(type, listener);
        }
    }
    else{
        element.addEventListener(type, listener)
    }
}

//============ NAVBAR ===============//
const navbar = document.querySelector("[data-navbar]");
const navLinks = document.querySelectorAll("[data-nav-link]");
const navToggler = document.querySelector("[data-nav-toggler]");

const toggleNav = function(){
    navbar.classList.toggle("active");
    this.classList.toggle("active");
}

addEventOnElement(navToggler, "click", toggleNav);

const closeNav = function(){
    navbar.classList.remove("active");
    navToggler.classList.remove("active")
}

addEventOnElement(navLinks, "click", closeNav);

// Adding the active class to the header
const header = document.querySelector("[data-header]");
const backTopBtn = document.querySelector("[data-back-top-btn]");

window.addEventListener("scroll", function(){
    if(this.window.scrollY >= 50){
        header.classList.add("active");
        backTopBtn.classList.add("active");
    }else{
        header.classList.remove("active");
        backTopBtn.classList.remove("active")
    }
});

// Tab Button
const tabBtns = document.querySelectorAll("[data-tab-btn]");
let lastClickedTabBtn = tabBtns[0];

const changeTab = function(){
    lastClickedTabBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedTabBtn = this;
}
addEventOnElement(tabBtns, "click", changeTab);

// ==========================================
// RENDER PROPERTIES FROM API
// ==========================================
import { apiRequest } from './api.js';

const propertyListEl = document.getElementById('property-list');

const renderCard = (p) => {
  // Handle both Base64 (data:image...) and local filenames
  // Will be updated in S3 phase to pull from the S3 bucket URL
  const imgUrl = p.imageKey ? `images/${p.imageKey}` : 'images/img2.jpg';
  
  return `
    <li>
      <div class="property-card">
        <figure class="card-banner img-holder" style="--width: 800; --height: 533;">
          <img src="${imgUrl}" width="800" height="533" loading="lazy" alt="${p.title}" class="img-cover">
        </figure>
        <button class="card-action-btn" aria-label="add to favourite" data-property-id="${p.id}">
          <ion-icon name="heart-outline"></ion-icon>
        </button>
        <div class="card-content">
          <h3 class="h3"><a href="#" class="card-title">${p.title}</a></h3>
          <ul class="card-list">
            <li class="card-item"><div class="item-icon"><ion-icon name="cube-outline"></ion-icon></div><span class="item-text">${p.sqft || 0}sqf</span></li>
            <li class="card-item"><div class="item-icon"><ion-icon name="bed-outline"></ion-icon></div><span class="item-text">${p.beds || 0} Beds</span></li>
            <li class="card-item"><div class="item-icon"><ion-icon name="man-outline"></ion-icon></div><span class="item-text">${p.baths || 0} Baths</span></li>
          </ul>
          <div class="card-meta">
            <div><span class="meta-title">Price</span><span class="meta-text">$${Number(p.price).toLocaleString()}</span></div>
            <div><span class="meta-title">Rating</span><span class="meta-text"><div class="rating-wrapper"><ion-icon name="star"></ion-icon><ion-icon name="star"></ion-icon><ion-icon name="star"></ion-icon><ion-icon name="star"></ion-icon><ion-icon name="star"></ion-icon></div><span>5.0(24)</span></span></div>
          </div>
        </div>
      </div>
    </li>`;
};

const loadProperties = async () => {
  if (!propertyListEl) return;
  
  propertyListEl.innerHTML = '<li style="text-align:center;padding:20px;color:#5e7da0;">Loading properties...</li>';
  
  try {
    const properties = await apiRequest('/properties');
    
    if (!properties || properties.length === 0) {
      propertyListEl.innerHTML = '<li style="text-align:center;padding:40px;width:100%;grid-column:1/-1;"><h3 style="color:#5e7da0;font-size:2rem;">No properties listed yet.</h3><p>Click "Post Home" to add the first one!</p></li>';
      return;
    }
    
    propertyListEl.innerHTML = properties.map(renderCard).join('');
  } catch (err) {
    propertyListEl.innerHTML = `<li style="text-align:center;padding:20px;color:red;grid-column:1/-1;">Failed to load properties: ${err.message}</li>`;
  }
};

loadProperties();
// ==========================================
// LOGOUT
// ==========================================
const logoutBtn = document.querySelector('[data-logout]');
if (logoutBtn) {
  logoutBtn.addEventListener('click', (e) => {
    e.preventDefault();
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = 'login.html';
  });
}