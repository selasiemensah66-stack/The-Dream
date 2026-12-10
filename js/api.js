
import { CONFIG } from './config.js';

export const apiRequest = async (
  endpoint,
  method = 'GET',
  data = null,
  customHeaders = {}
) => {
  const headers = { ...customHeaders };

  const token = localStorage.getItem('token');

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const isFormData = data instanceof FormData;

  if (data && !isFormData) {
    headers['Content-Type'] = 'application/json';
  }

  const config = { method, headers };

  if (data) {
    config.body = isFormData ? data : JSON.stringify(data);
  }

  const response = await fetch(
    `${CONFIG.API_BASE_URL}${endpoint}`,
    config
  );

  const contentType = response.headers.get('content-type');

  if (!contentType || !contentType.includes('application/json')) {
    const text = await response.text();
    throw new Error(
      `Expected JSON but got ${contentType}. First 100 chars: ${text.slice(0, 100)}`
    );
  }

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Request failed');
  }

  return result;
};
