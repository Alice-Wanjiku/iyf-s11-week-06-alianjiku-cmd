

// Fetch API Basics with Async/Await

// Fetch a single user
async function getUser(id) {
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);

        if (!response.ok) {
            throw new Error(`HTTP Error! Status: ${response.status}`);
        }

        const user = await response.json();
        console.log("Single User:");
        console.log(user);
    } catch (error) {
        console.error("Error fetching user:", error);
    }
}

// Fetch all users
async function getAllUsers() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!response.ok) {
            throw new Error(`HTTP Error! Status: ${response.status}`);
        }

        const users = await response.json();
        console.log("\nAll Users:");
        console.log(users);
    } catch (error) {
        console.error("Error fetching users:", error);
    }
}

// Fetch posts for User 1
async function getUserPosts() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users/1/posts");

        if (!response.ok) {
            throw new Error(`HTTP Error! Status: ${response.status}`);
        }

        const posts = await response.json();
        console.log("\nPosts for User 1:");
        console.log(posts);
    } catch (error) {
        console.error("Error fetching posts:", error);
    }
}

// Run all functions
async function main() {
    await getUser(1);
    await getAllUsers();
    await getUserPosts();
}

main();