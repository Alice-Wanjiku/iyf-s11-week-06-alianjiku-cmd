// ==========================================
// LESSON 12 - LOADING STATE
// Week 6: Asynchronous JavaScript
// Student: Alice Wanjiku
// ==========================================

console.log("========== LOADING STATE EXERCISE ==========");

const apiURL = "https://jsonplaceholder.typicode.com/users";

// Fetch users with loading state
async function loadUsers() {

    console.log("⏳ Please wait...");
    console.log("Fetching user information from the server...\n");

    try {

        const response = await fetch(apiURL);

        if (!response.ok) {
            throw new Error("Unable to load user data.");
        }

        const users = await response.json();

        console.clear();

        console.log("✅ Data loaded successfully!\n");
        console.log(`Total Users: ${users.length}\n`);

        users.forEach((user, index) => {

            console.log(`========== User ${index + 1} ==========`);

            console.log(`👤 Name      : ${user.name}`);
            console.log(`📧 Email     : ${user.email}`);
            console.log(`📱 Phone     : ${user.phone}`);
            console.log(`🏙️ City      : ${user.address.city}`);
            console.log(`🌐 Website   : ${user.website}`);

            console.log("--------------------------------");

        });

        console.log("🎉 Loading State Exercise Completed!");

    } catch (error) {

        console.error("❌ Error:", error.message);

    }

}

// Run the function
loadUsers();
