

// Function to create a promise with a random delay
function randomPromise(name) {
  const delay = Math.floor(Math.random() * 2000) + 1000; // 1000–3000 ms

  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`${name} resolved after ${delay} ms`);
      resolve(delay);
    }, delay);
  });
}

// Three functions
function first() {
  return randomPromise("First");
}

function second() {
  return randomPromise("Second");
}

function third() {
  return randomPromise("Third");
}

// Measure total execution timeS
console.time("Total Execution Time");

first()
  .then(() => second())
  .then(() => third())
  .then(() => {
    console.timeEnd("Total Execution Time");
    console.log("All promises completed!");
  })
  .catch((err) => {
    console.error("Error:", err);
  });S