
const urls = [
  "https://jsonplaceholder.typicode.com/users/1",
  "https://jsonplaceholder.typicode.com/posts/1",
  "https://jsonplaceholder.typicode.com/todos/1",
];

// Fetch a single endpoint and display its result immediately
function fetchData(url) {
  return fetch(url)
    .then((response) => response.json())
    .then((data) => {
      console.log(`✅ Completed: ${url}`);
      console.log(data);
      return data;
    });
}

async function fetchAll() {
  console.time("Total Time");

  const promises = urls.map(fetchData);

  const results = await Promise.allSettled(promises);

  console.timeEnd("Total Time");

  console.log("\nFinal Results:");

  results.forEach((result, index) => {
    if (result.status === "fulfilled") {
      console.log(`✔ Request ${index + 1} succeeded`);
    } else {
      console.log(`✖ Request ${index + 1} failed:`, result.reason);
    }
  });
}

fetchAll();