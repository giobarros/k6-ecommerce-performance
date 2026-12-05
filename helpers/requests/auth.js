import http from 'k6/http';

const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';

export function login() {
  return http.post(
    `${BASE_URL}/auth/login`,
    JSON.stringify({
      email: __ENV.LOGIN_EMAIL || 'admin@ecommerce.local',
      password: __ENV.LOGIN_PASSWORD || '123456',
    }),
    {
      headers: {
        'Content-Type': 'application/json',
      },
    }
  );
}