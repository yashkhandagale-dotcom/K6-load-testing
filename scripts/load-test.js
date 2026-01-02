import http from 'k6/http';
import { check } from 'k6';

export let options = {
  vus: 10,         // 10 virtual users
  duration: '1m',  // 1 minute test
};

export default function () {
  const url = 'http://localhost:5000/api/auth/login';
  
  // Each VU has its own client key to simulate different users
  const clientId = `client-${__VU}`;

  const payload = JSON.stringify({
    username: 'sakshi@gmail.com',
    password: 'Admin@123'
  });

  const headers = {
    'Content-Type': 'application/json',
    'X-API-Key': clientId
  };

  const res = http.post(url, payload, { headers });

  check(res, {
    'login status 200 or 429': (r) => r.status === 200 || r.status === 429
  });

  if (res.status === 429) {
    console.log(`Rate limit reached for ${clientId}`);
  }
}
