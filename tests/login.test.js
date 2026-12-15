// Import the http module to make HTTP requests. From this point, you can use `http` methods to make HTTP requests.
import http from 'k6/http';
// Import the sleep function to introduce delays. From this point, you can use the `sleep` function to introduce delays in your test script.
import { check, sleep } from 'k6';

export const options ={
  vus: 10,
  duration: '30s',
  thresholds: {
    http_req_duration: ['p(90)<3000', 'max<5000'],
    http_req_failed: ['rate<0.01']
  }
};

/*export const options = {*/
  // Define the number of iterations for the test
 /* iterations: 50,
  threads: {
    http_req_duration:['p(90)<10','max<1'], // 90% of requests should complete in under 2000ms
    http_req_failed:['rate<0.01'], // Less than 1% of requests should fail
  } 
  };*/

export default function () {
  const url = 'http://localhost:3000/login';
  
  const payload = JSON.stringify({
    username: 'julio.lima',
    senha: '123456',
  });

  const params = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  
  const res = http.post(url, payload, params);
  
   check(res, {
    'Válidar que o status é 200': (r) => r.status === 200,
    'Válidar que o token é string': (r) => typeof(r.json().token) == 'string'
   }) 

  sleep(1); // Introduce a delay of 1 second between requests
}


