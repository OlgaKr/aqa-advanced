const axios = require('axios');

//Test 1: GET posts - status 200
test('GET posts - status 200', async () => {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts');

    console.log(response.status);
    console.log(response.data[0]);

    expect(response.status).toBe(200);
    expect(response.data[0]).toHaveProperty('id');
});

//Test 2: GET post by id
test('GET post by id', async () => {
  const response = await axios.get('https://jsonplaceholder.typicode.com/posts/1');

  console.log(response.data);

  expect(response.status).toBe(200);
  expect(response.data.id).toBe(1);
  expect(response.data).toHaveProperty('title');
});

//Test 3: POST create new post
test('POST create new post', async () => {
  const response = await axios.post(
    'https://jsonplaceholder.typicode.com/posts',
    {
      title: 'Test title',
      body: 'Test body',
      userId: 1
    }
  );

  console.log(response.data);

  expect(response.status).toBe(201);
  expect(response.data.title).toBe('Test title');
  expect(response.data).toHaveProperty('id');
});

//Test 4: GET users - status 200

test('GET users - status 200', async () => {
  const response = await axios.get('https://jsonplaceholder.typicode.com/users');

  console.log(response.data[0]);

  expect(response.status).toBe(200);
  expect(response.data.length).toBeGreaterThan(0);
  expect(response.data[0]).toHaveProperty('email');
});

//Test 5: GET comments - status 200
test('GET comments - status 200', async () => {
  const response = await axios.get('https://jsonplaceholder.typicode.com/comments');

  console.log(response.data[0]);

  expect(response.status).toBe(200);
  expect(response.data.length).toBeGreaterThan(0);
  expect(response.data[0]).toHaveProperty('postId');
  expect(response.data[0]).toHaveProperty('email');
});