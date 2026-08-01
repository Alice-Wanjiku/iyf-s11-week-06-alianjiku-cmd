
// ==========================================
// LESSON 12 - FETCH API
// Week 6: Asynchronous JavaScript
// Student: Alice Wanjiku
// Repository: iyf-s11-week-06
// ==========================================

console.log("🌍 Welcome to my Fetch API exercise!");
console.log("Student: Alice Wanjiku");
console.log("---------------------------------------");

// Public API (No API key required)
const apiUrl = "https://jsonplaceholder.typicode.com/users";

// Fetch users using async/await
async function fetchUsers() {

    console.log("📡 Connecting to the server...");

    try {

        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error("Unable to connect to the server.");
        }

        const users = await response.json();

        console.log("✅ Data fetched successfully!");
        console.log(`📊 Total users received: ${users.length}\n`);

        users.forEach((user, index) => {

            console.log(`========== User ${index + 1} ==========`);

            console.log(`👤 Name      : ${user.name}`);
            console.log(`🆔 Username  : ${user.username}`);
            console.log(`📧 Email     : ${user.email}`);
            console.log(`📱 Phone     : ${user.phone}`);
            console.log(`🌐 Website   : ${user.website}`);
            console.log(`🏙️ City      : ${user.address.city}`);
            console.log(`🏢 Company   : ${user.company.name}`);

            console.log("---------------------------------------");

        });

        console.log("🎉 Fetch API exercise completed successfully!");

    } catch (error) {

        console.error("❌ Error:", error.message);

    }

}

// Run the function
fetchUsers();