async function getTodo() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching todo:", error);
  }
}

async function getUser() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching user:", error);
  }
}

async function runRequests() {
  try {
    const allResult = await Promise.all([getTodo(), getUser()]);
    console.log("Promise.all result:", allResult);

    const raceResult = await Promise.race([getTodo(), getUser()]);
    console.log("Promise.race result:", raceResult);
  } catch (error) {
    console.error("Error:", error);
  }
}

runRequests();