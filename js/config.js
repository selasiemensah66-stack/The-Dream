
const isProduction = window.location.hostname !== 'localhost' &&
                    window.location.hostname !== '127.0.0.1';

export const CONFIG = {
  API_BASE_URL: isProduction
    ? 'https://th-c8700ea1952849d09813f8011a8cb98f.ecs.us-east-1.on.aws/api'
    : 'http://localhost:5000/api'
}; 
