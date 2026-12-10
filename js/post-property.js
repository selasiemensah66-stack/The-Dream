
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

  if (!file) {
    return showMessage('Please upload an image.');
  }

  try {
    // Upload image to backend
    showMessage('Uploading image...', 'success');

    const formData = new FormData();
    formData.append('image', file);

    const uploadResult = await apiRequest(
      '/properties/image',
      'POST',
      formData
    );

    if (!uploadResult.imageKey) {
      throw new Error('Image upload did not return an image key.');
    }

    // Create property with the actual S3 image key
    showMessage('Image uploaded. Publishing property...', 'success');

    const payload = {
      title: document.getElementById('title').value,
      price: Number(document.getElementById('price').value),
      location: document.getElementById('location').value,
      beds: Number(document.getElementById('beds').value),
      baths: Number(document.getElementById('baths').value),
      sqft: Number(document.getElementById('sqft').value),
      imageKey: uploadResult.imageKey
    };

    await apiRequest('/properties', 'POST', payload);

    showMessage('Property published successfully!', 'success');

    setTimeout(() => {
      window.location.href = 'index.html';
    }, 1500);

  } catch (err) {
    console.error('Property publishing error:', err);
    showMessage(err.message || 'Failed to publish property.');
  }
});
