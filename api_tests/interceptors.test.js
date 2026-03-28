const axios = require('axios');

axios.interceptors.request.use(
  (request) => {
    console.log('Request URL:', request.url);
    console.log('Request method:', request.method);
    return request;
  },
  (error) => {
    return Promise.reject(error);
  }
);

axios.interceptors.response.use(
  (response) => {
    console.log('Response status:', response.status);
    console.log('Response data:', response.data);
    return response;
  },
  (error) => {
    return Promise.reject(error);
  }
);

test('GET todos with interceptors', async () => {
  const response = await axios.get('https://jsonplaceholder.typicode.com/todos/1');

  expect(response.status).toBe(200);
  expect(response.data.id).toBe(1);
  expect(response.data).toHaveProperty('title');
});