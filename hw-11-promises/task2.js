function getTodo() {
  return fetch("https://jsonplaceholder.typicode.com/todos/1")
    .then(response => response.json())
    .catch(error => {
      console.error("Error fetching todo:", error);
    });
}

function getUser() {
  return fetch("https://jsonplaceholder.typicode.com/users/1")
    .then(response => response.json())
    .catch(error => {
      console.error("Error fetching user:", error);
    });
}

const allPromises = Promise.all([getTodo(), getUser()]);

allPromises
  .then(result => {
    console.log("Promise.all result:", result);
  })
  .catch(error => {
    console.error("Error in Promise.all:", error);
  });

const racePromises = Promise.race([getTodo(), getUser()]);

racePromises
  .then(result => {
    console.log("Promise.race result:", result);
  })
  .catch(error => {
    console.error("Error in Promise.race:", error);
  });