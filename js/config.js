
const isProduction = window.location.hostname !== 'localhost' &&
                    window.location.hostname !== '127.0.0.1';

export const CONFIG = {
  API_BASE_URL: isProduction
    ? 'https://th-a78b73a1684c429b8fbe8678eb78102d.ecs.us-east-1.on.aws/api'
    : 'http://localhost:5000/api'
};
