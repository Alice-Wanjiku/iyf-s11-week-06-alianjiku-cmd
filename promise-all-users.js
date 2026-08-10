
/ Simulated function to fetch user data
function getUserData(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({
                id: id,
                name: `User ${id}`,
                email: `user${id}@example.com`
            });
        }, Math.random() * 2000); // Random delay
    });
}

// Fetch 3 users simultaneously
Promise.all([
    getUserData(1),
    getUserData(2),
    getUserData(3)
])
.then(users => {
    console.log("All Users:");
    users.forEach(user => {
        console.log(`ID: ${user.id}`);
        console.log(`Name: ${user.name}`);
        console.log(`Email: ${user.email}`);
        console.log("----------------------");
    });
})
.catch(error => {
    console.error("Error fetching users:", error);
});