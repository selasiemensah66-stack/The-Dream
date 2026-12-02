import { apiRequest } from './api.js';

const messageBox = document.getElementById('auth-message');
const form = document.getElementById('post-form');

const showMessage = (text, type = 'error') => {
  messageBox.textContent = text;
  messageBox.className = `auth-message ${type}`;
};

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const file = document.getElementById('image').files[0];
  if (!file) return showMessage('Please upload an image.');

  try {
    // NOTE: For now, we send a placeholder string.
    // In the S3 phase, we will upload the file and send the real S3 key here.
    const payload = {
      title: document.getElementById('title').value,
      price: Number(document.getElementById('price').value),
      location: document.getElementById('location').value,
      beds: Number(document.getElementById('beds').value),
      baths: Number(document.getElementById('baths').value),
      sqft: Number(document.getElementById('sqft').value),
      imageKey: 'placeholder-to-be-replaced-by-s3.jpg' 
    };

    await apiRequest('/properties', 'POST', payload);
    showMessage('Property published!', 'success');
    setTimeout(() => window.location.href = 'index.html', 1500);
  } catch (err) {
    showMessage(err.message || 'Failed to publish.');
  }
});